let locale = "zh-CN";
try { locale = localStorage.getItem("lunanexa.locale") || locale; } catch { /* storage unavailable */ }
const english = locale.startsWith("en");
const choose = (zh, en) => english ? en : zh;
const labels = {
  portal: choose("算力门户", "Compute portal"),
  title: choose("我的服务", "My services"),
  new: choose("新建网站", "New website"),
  name: choose("网站名称", "Website name"),
  zip: choose("网站 ZIP", "Website ZIP"),
  zipHelp: choose("上限 12 MB，ZIP 根目录需包含 index.html。", "Up to 12 MB. Include an index.html at the root."),
  cancel: choose("取消", "Cancel"),
  upload: choose("上传", "Upload"),
  update: choose("上传新版", "Upload new version"),
  preview: choose("预览", "Preview"),
  published: choose("线上版本", "Live"),
  openSite: choose("打开公网网站", "Open public site"),
  copyLink: choose("复制公网链接", "Copy public link"),
  copied: choose("已复制公网链接。", "Public link copied."),
  publish: choose("发布", "Publish"),
  rollback: choose("回滚", "Roll back"),
  versions: choose("历史版本", "Version history"),
  loading: choose("正在加载…", "Loading…"),
  uploading: choose("正在上传并检查 ZIP…", "Uploading and checking ZIP…"),
  empty: choose("还没有网站。", "No websites yet."),
  signIn: choose("登录后管理你的网站。", "Sign in to manage your websites."),
  openSignIn: choose("登录", "Sign in"),
  retry: choose("重试", "Retry"),
  refreshed: choose("已更新网站列表。", "Website list updated."),
  saved: choose("版本已上传，可以预览。", "Version uploaded and ready to preview."),
  live: choose("网站已发布。", "Website published."),
  restored: choose("已回滚。", "Version restored."),
  sites: choose("网站", "Websites"),
};
const errors = {
  invalid_zip: choose("无法读取这个 ZIP。请重新压缩网站文件。", "This ZIP could not be read. Recreate the archive."),
  invalid_zip_path: choose("ZIP 内有重复或不支持的文件路径。", "The ZIP has duplicate or unsupported file paths."),
  missing_index: choose("ZIP 根目录缺少 index.html。请压缩网站文件本身。", "Add index.html at the ZIP root and try again."),
  invalid_body_size: choose("请选择不超过 12 MB 的 ZIP。", "Choose a ZIP up to 12 MB."),
  invalid_name: choose("请输入 1–64 字的网站名称。", "Enter a website name of 1–64 characters."),
  version_changed: choose("线上版本已变更。请刷新后再发布。", "The live version changed. Refresh before publishing."),
  site_name_exists: choose("已有同名网站。请在该网站上传新版。", "A website already uses this name. Upload a new version there."),
  not_found: choose("找不到这个版本。请刷新网站列表。", "This version is unavailable. Refresh the website list."),
  site_limit: choose("网站数已达上限（8 个）。", "You have reached the 8-website limit."),
  version_limit: choose("此网站已达到 10 个版本的上限。", "This website has reached its 10-version limit."),
  storage_limit: choose("公共网站存储已满。", "Website storage is full."),
  busy: choose("发布服务正忙，请稍后重试。", "The publisher is busy. Try again shortly."),
  unavailable: choose("发布服务暂时不可用，请重试。", "The publisher is temporarily unavailable. Try again."),
};
const select = id => document.getElementById(id);
const status = select("status");
const error = select("error");
const recovery = select("recovery");
const sitesPanel = select("sites");
const form = select("upload");
const newButton = select("new");
const dialog = select("confirmation");
let sites = [];
let updating = "";
let busy = false;
let ready = false;

document.documentElement.lang = english ? "en" : "zh-CN";
document.title = labels.title;
sitesPanel.setAttribute("aria-label", labels.sites);
for (const element of document.querySelectorAll("[data-label]")) {
  element.textContent = labels[element.dataset.label];
}

function message(text) {
  status.textContent = text;
  status.hidden = !text;
}

function clearError() {
  error.hidden = true;
  recovery.hidden = true;
  recovery.replaceChildren();
}

function showError(code) {
  if (code === "sign_in") {
    ready = false;
    sites = [];
    render();
    form.hidden = true;
    message(labels.signIn);
    const link = document.createElement("a");
    link.href = "/user/";
    link.textContent = labels.openSignIn;
    recovery.replaceChildren(link);
  } else {
    error.textContent = errors[code] || errors.unavailable;
    error.hidden = false;
    if (!ready || code === "version_changed" || code === "not_found") {
      recovery.replaceChildren(button(labels.retry, () => refresh(labels.refreshed)));
    }
  }
  recovery.hidden = !recovery.hasChildNodes();
}

async function api(path, options) {
  const response = await fetch("./api/sites" + path, { cache: "no-store", ...options });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data;
}

function setBusy(value) {
  busy = value;
  for (const control of document.querySelectorAll("main button, main input")) control.disabled = value;
}

async function work(action) {
  if (busy) return;
  clearError();
  setBusy(true);
  try {
    await action();
  } catch (failure) {
    message("");
    showError(failure.message);
  } finally {
    setBusy(false);
  }
}

function refresh(done = "") {
  return work(async () => {
    message(labels.loading);
    const data = await api("");
    sites = data.sites;
    ready = true;
    render();
    message(sites.length ? done : labels.empty);
  });
}

function button(text, callback, primary = false) {
  const element = document.createElement("button");
  element.type = "button";
  element.textContent = text;
  if (primary) element.className = "primary";
  element.addEventListener("click", callback);
  return element;
}

function openUpload(id) {
  updating = id;
  form.reset();
  const named = form.elements.siteName;
  named.disabled = Boolean(id);
  named.required = !id;
  select("name-field").hidden = Boolean(id);
  form.hidden = false;
  form.scrollIntoView({ block: "nearest" });
  (id ? form.elements.siteZip : named).focus();
}

function preview(site, revision) {
  return work(async () => {
    const grant = await api("/" + site.id + "/preview", { method: "POST", body: revision.id });
    const handoff = document.createElement("form");
    handoff.method = "POST";
    handoff.action = grant.action;
    handoff.hidden = true;
    const ticket = document.createElement("input");
    ticket.name = "ticket";
    ticket.value = grant.ticket;
    handoff.append(ticket);
    document.body.append(handoff);
    handoff.submit();
  });
}

function confirmPublish(site, revision, rollback) {
  const action = rollback ? labels.rollback : labels.publish;
  select("confirm-title").textContent = action;
  select("confirm-button").textContent = action;
  select("confirm-message").textContent = rollback
    ? choose("公网链接将切回这个版本。", "The public URL will serve this earlier version.")
    : choose("发布后，知道网址的人都能打开这个版本。", "Anyone with the public URL can open this version.");
  dialog.returnValue = "";
  dialog.addEventListener("close", () => {
    if (dialog.returnValue !== "confirm") return;
    void work(async () => {
      const saved = await api("/" + site.id + "/publish", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ revision: revision.id, expected: site.published }),
      });
      upsert(saved);
      message(rollback ? labels.restored : labels.live);
      document.getElementById("site-" + saved.id)?.focus();
    });
  }, { once: true });
  dialog.showModal();
}

function upsert(site) {
  const index = sites.findIndex(record => record.id === site.id);
  if (index < 0) sites.unshift(site);
  else sites[index] = site;
  render();
}

function release(site, revision, number, latest) {
  const item = document.createElement("li");
  item.className = "release";
  const metadata = document.createElement("span");
  metadata.className = "release-label";
  metadata.textContent = "v" + number;
  const isLive = site.published === revision.id;
  if (isLive) {
    const badge = document.createElement("small");
    badge.className = "current";
    badge.textContent = labels.published;
    metadata.append(badge);
  }
  const actions = document.createElement("div");
  actions.className = "actions";
  actions.append(button(labels.preview, () => preview(site, revision)));
  if (!isLive) {
    const rollback = site.revisions.findIndex(item => item.id === site.published) >= number;
    actions.append(button(rollback ? labels.rollback : labels.publish,
      () => confirmPublish(site, revision, rollback), latest));
  }
  item.append(metadata, actions);
  return item;
}

function listing(site) {
  const article = document.createElement("article");
  article.className = "site";
  const head = document.createElement("div");
  head.className = "site-head";
  const identity = document.createElement("div");
  const name = document.createElement("h2");
  name.id = "site-" + site.id;
  name.tabIndex = -1;
  name.textContent = site.name;
  identity.append(name);
  if (site.url) {
    const live = document.createElement("div");
    live.className = "site-public";
    const version = document.createElement("span");
    version.className = "current";
    version.textContent = labels.published + " v" + (site.revisions.findIndex(item => item.id === site.published) + 1);
    const link = document.createElement("a");
    link.className = "site-link";
    link.href = site.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = labels.openSite;
    const copy = button(labels.copyLink, () => {
      void work(async () => {
        await navigator.clipboard.writeText(site.url);
        message(labels.copied);
      });
    });
    copy.className = "copy-link";
    copy.title = labels.copyLink;
    copy.setAttribute("aria-label", labels.copyLink);
    copy.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>';
    live.append(version, link, copy);
    identity.append(live);
  }
  head.append(identity, button(labels.update, () => openUpload(site.id)));
  const latest = document.createElement("ol");
  latest.className = "releases";
  const count = site.revisions.length;
  latest.append(release(site, site.revisions[count - 1], count, true));
  article.append(head, latest);
  if (count > 1) {
    const details = document.createElement("details");
    const label = document.createElement("summary");
    label.textContent = labels.versions;
    const history = document.createElement("ol");
    history.className = "releases";
    for (let index = count - 2; index >= 0; index--) {
      history.append(release(site, site.revisions[index], index + 1, false));
    }
    details.append(label, history);
    article.append(details);
  }
  return article;
}

function render() {
  newButton.hidden = !ready;
  sitesPanel.hidden = !sites.length;
  sitesPanel.replaceChildren(...sites.map(listing));
}

newButton.addEventListener("click", () => openUpload(""));
select("cancel").addEventListener("click", () => {
  form.hidden = true;
  newButton.focus();
});
form.addEventListener("submit", event => {
  event.preventDefault();
  const file = form.elements.siteZip.files[0];
  const headers = { "Content-Type": "application/zip" };
  if (!updating) headers["X-Site-Name"] = encodeURIComponent(form.elements.siteName.value.trim());
  const target = updating ? "/" + updating + "/upload" : "";
  void work(async () => {
    if (!file?.size || file.size > 12 * 1024 * 1024) throw new Error("invalid_body_size");
    message(labels.uploading);
    const site = await api(target, { method: "POST", headers, body: file });
    form.hidden = true;
    upsert(site);
    message(labels.saved);
    document.getElementById("site-" + site.id)?.focus();
  });
});
window.addEventListener("pageshow", event => {
  if (event.persisted) void refresh();
});
void refresh();
