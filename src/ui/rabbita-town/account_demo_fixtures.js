// Generated from src/ui/town-web/account_demo_fixtures_js/module.mbt by scripts/build-web.mbtx
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value4null = () => null;
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
var _M0FP36vectie14moontown_2dweb6bridge11null__value = _p;
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi(self, key, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js6Object3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
}
function _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE() {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value4null();
}
function _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(target, name, args);
}
function _M0FP36vectie14moontown_2dweb6bridge6global(name) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, name);
}
function _M0FP36vectie14moontown_2dweb6bridge6object(items) {
  const obj = _M0MP319moonbit_2dcommunity7rabbita2js6Object3new();
  const _bind = items.len;
  const _bind$2 = items.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const _foreach_element = _bind$2[_];
      const _k = _foreach_element._0;
      const _v = _foreach_element._1;
      _M0MP319moonbit_2dcommunity7rabbita2js6Object3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(obj, _k, _v);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return obj;
}
function _M0FP36vectie14moontown_2dweb6bridge4list(items) {
  return items;
}
function _M0FP36vectie14moontown_2dweb27account__demo__fixtures__js10initialize(_bindings) {
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
  const _p$2 = "moontown.account-context.v1";
  const _tmp$2 = { _0: "contract_id", _1: _p$2 };
  const _p$3 = "visitor-preview";
  const _tmp$3 = { _0: "user_id", _1: _p$3 };
  const _p$4 = "Visitor";
  const _tmp$4 = { _0: "display_name", _1: _p$4 };
  const _p$5 = "visitor";
  const _tmp$5 = { _0: "account_kind", _1: _p$5 };
  const _p$6 = "visitor";
  const _tmp$6 = { _0: "plan", _1: _p$6 };
  const _p$7 = "member";
  const _tmp$7 = { _0: "roles", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$7]) };
  const _p$8 = "town.public.explore";
  const _p$9 = "town.public.discover";
  const _tmp$8 = { _0: "entitlements", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$8, _p$9]) };
  const _tmp$9 = { _0: "active_tenant_id", _1: _M0FP36vectie14moontown_2dweb6bridge11null__value };
  const _tmp$10 = { _0: "active_tenant_name", _1: _M0FP36vectie14moontown_2dweb6bridge11null__value };
  const _tmp$11 = { _0: "tenant_choices", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) };
  const _p$10 = "public-town";
  const _tmp$12 = { _0: "visitor", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, { _0: "home_surface", _1: _p$10 }, { _0: "visitor", _1: true }], 12)) };
  const _p$11 = "moontown.account-context.v1";
  const _tmp$13 = { _0: "contract_id", _1: _p$11 };
  const _p$12 = "paid-preview";
  const _tmp$14 = { _0: "user_id", _1: _p$12 };
  const _p$13 = "MoonTown Member";
  const _tmp$15 = { _0: "display_name", _1: _p$13 };
  const _p$14 = "paid-user";
  const _tmp$16 = { _0: "account_kind", _1: _p$14 };
  const _p$15 = "paid";
  const _tmp$17 = { _0: "plan", _1: _p$15 };
  const _p$16 = "member";
  const _tmp$18 = { _0: "roles", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$16]) };
  const _p$17 = "town.public.explore";
  const _p$18 = "town.public.discover";
  const _p$19 = "agent.personal.use";
  const _p$20 = "workspace.personal.manage";
  const _p$21 = "marketplace.action.use";
  const _p$22 = "billing.personal.manage";
  const _tmp$19 = { _0: "entitlements", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$17, _p$18, _p$19, _p$20, _p$21, _p$22]) };
  const _tmp$20 = { _0: "active_tenant_id", _1: _M0FP36vectie14moontown_2dweb6bridge11null__value };
  const _tmp$21 = { _0: "active_tenant_name", _1: _M0FP36vectie14moontown_2dweb6bridge11null__value };
  const _tmp$22 = { _0: "tenant_choices", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) };
  const _p$23 = "personal-town";
  const _tmp$23 = { _0: "paid", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, _tmp$14, _tmp$15, _tmp$16, _tmp$17, _tmp$18, _tmp$19, _tmp$20, _tmp$21, _tmp$22, { _0: "home_surface", _1: _p$23 }, { _0: "visitor", _1: false }], 12)) };
  const _p$24 = "moontown.account-context.v1";
  const _tmp$24 = { _0: "contract_id", _1: _p$24 };
  const _p$25 = "enterprise-preview";
  const _tmp$25 = { _0: "user_id", _1: _p$25 };
  const _p$26 = "Enterprise Member";
  const _tmp$26 = { _0: "display_name", _1: _p$26 };
  const _p$27 = "enterprise";
  const _tmp$27 = { _0: "account_kind", _1: _p$27 };
  const _p$28 = "enterprise";
  const _tmp$28 = { _0: "plan", _1: _p$28 };
  const _p$29 = "member";
  const _p$30 = "organization-admin";
  const _tmp$29 = { _0: "roles", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$29, _p$30]) };
  const _p$31 = "town.public.explore";
  const _p$32 = "town.public.discover";
  const _p$33 = "agent.personal.use";
  const _p$34 = "workspace.personal.manage";
  const _p$35 = "marketplace.action.use";
  const _p$36 = "billing.personal.manage";
  const _p$37 = "workspace.team.use";
  const _p$38 = "agent.shared.use";
  const _p$39 = "organization.members.view";
  const _p$40 = "organization.usage.view";
  const _p$41 = "organization.compliance.view";
  const _p$42 = "town.content.publish";
  const _p$43 = "organization.manage";
  const _p$44 = "organization.members.manage";
  const _p$45 = "organization.billing.manage";
  const _tmp$30 = { _0: "entitlements", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$31, _p$32, _p$33, _p$34, _p$35, _p$36, _p$37, _p$38, _p$39, _p$40, _p$41, _p$42, _p$43, _p$44, _p$45]) };
  const _p$46 = "energy-labs";
  const _tmp$31 = { _0: "active_tenant_id", _1: _p$46 };
  const _p$47 = "Energy Labs";
  const _tmp$32 = { _0: "active_tenant_name", _1: _p$47 };
  const _p$48 = "energy-labs";
  const _tmp$33 = { _0: "tenant_id", _1: _p$48 };
  const _p$49 = "Energy Labs";
  const _tmp$34 = { _0: "tenant_name", _1: _p$49 };
  const _p$50 = "enterprise";
  const _tmp$35 = { _0: "plan", _1: _p$50 };
  const _p$51 = "member";
  const _p$52 = "organization-admin";
  const _tmp$36 = { _0: "tenant_choices", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$33, _tmp$34, _tmp$35, { _0: "roles", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$51, _p$52]) }], 4))]) };
  const _p$53 = "enterprise-town";
  const _tmp$37 = { _0: "enterprise", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$24, _tmp$25, _tmp$26, _tmp$27, _tmp$28, _tmp$29, _tmp$30, _tmp$31, _tmp$32, _tmp$36, { _0: "home_surface", _1: _p$53 }, { _0: "visitor", _1: false }], 12)) };
  const _p$54 = "moontown.account-context.v1";
  const _tmp$38 = { _0: "contract_id", _1: _p$54 };
  const _p$55 = "admin-preview";
  const _tmp$39 = { _0: "user_id", _1: _p$55 };
  const _p$56 = "District Operator";
  const _tmp$40 = { _0: "display_name", _1: _p$56 };
  const _p$57 = "admin";
  const _tmp$41 = { _0: "account_kind", _1: _p$57 };
  const _p$58 = "paid";
  const _tmp$42 = { _0: "plan", _1: _p$58 };
  const _p$59 = "member";
  const _p$60 = "platform-admin";
  const _tmp$43 = { _0: "roles", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$59, _p$60]) };
  const _p$61 = "town.public.explore";
  const _p$62 = "town.public.discover";
  const _p$63 = "agent.personal.use";
  const _p$64 = "workspace.personal.manage";
  const _p$65 = "marketplace.action.use";
  const _p$66 = "billing.personal.manage";
  const _p$67 = "town.content.publish";
  const _p$68 = "organization.manage";
  const _p$69 = "organization.members.manage";
  const _p$70 = "organization.billing.manage";
  const _p$71 = "platform.admin.access";
  const _p$72 = "platform.users.manage";
  const _p$73 = "platform.tenants.manage";
  const _p$74 = "platform.content.moderate";
  const _p$75 = "platform.analytics.view";
  const _p$76 = "platform.audit.view";
  const _p$77 = "platform.health.manage";
  const _tmp$44 = { _0: "entitlements", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$61, _p$62, _p$63, _p$64, _p$65, _p$66, _p$67, _p$68, _p$69, _p$70, _p$71, _p$72, _p$73, _p$74, _p$75, _p$76, _p$77]) };
  const _tmp$45 = { _0: "active_tenant_id", _1: _M0FP36vectie14moontown_2dweb6bridge11null__value };
  const _tmp$46 = { _0: "active_tenant_name", _1: _M0FP36vectie14moontown_2dweb6bridge11null__value };
  const _tmp$47 = { _0: "tenant_choices", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) };
  const _p$78 = "admin-console";
  const v__a_c_c_o_u_n_t__d_e_m_o__f_i_x_t_u_r_e_s = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "freeze", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, _tmp$23, _tmp$37, { _0: "admin", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$38, _tmp$39, _tmp$40, _tmp$41, _tmp$42, _tmp$43, _tmp$44, _tmp$45, _tmp$46, _tmp$47, { _0: "home_surface", _1: _p$78 }, { _0: "visitor", _1: false }], 12)) }], 4))]);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "ACCOUNT_DEMO_FIXTURES", _1: v__a_c_c_o_u_n_t__d_e_m_o__f_i_x_t_u_r_e_s }], 1));
}

const townModule = _M0FP36vectie14moontown_2dweb27account__demo__fixtures__js10initialize({});
export const ACCOUNT_DEMO_FIXTURES = townModule["ACCOUNT_DEMO_FIXTURES"];
