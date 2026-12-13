// Generated from src/ui/town-web/runtime_snapshot_manifest_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./runtime_snapshot_parser.js"
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value4null = () => null;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
var _M0FP36vectie14moontown_2dweb6bridge11null__value = _p;
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moontown_2dweb6bridge7missing = _M0FP36vectie14moontown_2dweb6bridge6global("undefined");
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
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
function _M0FP36vectie14moontown_2dweb6bridge7present(item) {
  return !_M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) && !_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null(item);
}
function _M0FP36vectie14moontown_2dweb6bridge3get(target, key) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(target) ? _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(target, key) : _M0FP36vectie14moontown_2dweb6bridge7missing;
}
function _M0FP36vectie14moontown_2dweb6bridge6invoke(target, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(target, args);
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
function _M0FP36vectie14moontown_2dweb31runtime__snapshot__manifest__js10initialize(bindings) {
  const _p$2 = "./system-settings.json";
  const _tmp = { _0: "url", _1: _p$2 };
  const _p$3 = "__moontownSystemSettingsJson";
  const _tmp$2 = { _0: "jsonGlobal", _1: _p$3 };
  const _p$4 = "__moontownSystemSettingsVersion";
  const _tmp$3 = { _0: "versionGlobal", _1: _p$4 };
  const _p$5 = "{\"schema\":\"moontown.system-settings.v1\",\"revision\":1,\"settings\":{}}";
  const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, _tmp$3, { _0: "fallback", _1: _p$5 }], 4));
  const _p$6 = "./energy-valley-runtime.json";
  const _tmp$5 = { _0: "url", _1: _p$6 };
  const _p$7 = "__moontownEnergyValleyRuntimeJson";
  const _tmp$6 = { _0: "jsonGlobal", _1: _p$7 };
  const _p$8 = "__moontownEnergyValleyRuntimeVersion";
  const _tmp$7 = { _0: "versionGlobal", _1: _p$8 };
  const _p$9 = "{\"schema\":\"moontown.energy-valley.runtime.v1\",\"mode\":\"error\",\"observedAt\":\"\",\"tasks\":[],\"agents\":[],\"message\":\"Unable to read the MoonTown runtime.\"}";
  const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, _tmp$7, { _0: "fallback", _1: _p$9 }], 4));
  const _p$10 = "./secret-compute-room.json";
  const _tmp$9 = { _0: "url", _1: _p$10 };
  const _p$11 = "__moontownSecretComputeRoomJson";
  const _tmp$10 = { _0: "jsonGlobal", _1: _p$11 };
  const _p$12 = "__moontownSecretComputeRoomVersion";
  const _tmp$11 = { _0: "versionGlobal", _1: _p$12 };
  const _p$13 = "{\"schema\":\"moontown.secret-compute-room.v1\",\"mode\":\"unavailable\",\"observed_at\":\"\",\"authority\":{\"agent_boundary\":\"MoonGate\",\"local_control_plane\":\"LunaNexa\",\"claim\":\"account-scoped data unavailable\"},\"gateway\":{\"state\":\"not-observed\",\"active_targets\":[],\"model_count\":0},\"local_cluster\":{\"configured\":false,\"state\":\"unavailable\",\"machines\":[]},\"remote_routes\":[],\"scope\":{\"state\":\"unavailable\",\"organizations\":[]}}";
  const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$9, _tmp$10, _tmp$11, { _0: "fallback", _1: _p$13 }], 4));
  const _p$14 = "./town.json";
  const _tmp$13 = { _0: "url", _1: _p$14 };
  const _p$15 = "__moontownTownSnapshotJson";
  const _tmp$14 = { _0: "jsonGlobal", _1: _p$15 };
  const _p$16 = "__moontownTownSnapshotVersion";
  const _tmp$15 = { _0: "versionGlobal", _1: _p$16 };
  const _p$17 = "";
  const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, _tmp$14, _tmp$15, { _0: "fallback", _1: _p$17 }], 4));
  const _p$18 = "./visual-projection.json";
  const _tmp$17 = { _0: "url", _1: _p$18 };
  const _p$19 = "__moontownVisualProjectionJson";
  const _tmp$18 = { _0: "jsonGlobal", _1: _p$19 };
  const _p$20 = "__moontownVisualProjectionVersion";
  const _tmp$19 = { _0: "versionGlobal", _1: _p$20 };
  const _p$21 = "";
  const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$17, _tmp$18, _tmp$19, { _0: "fallback", _1: _p$21 }], 4));
  const _p$22 = "./module-projections.json";
  const _tmp$21 = { _0: "url", _1: _p$22 };
  const _p$23 = "__moontownModuleProjectionsJson";
  const _tmp$22 = { _0: "jsonGlobal", _1: _p$23 };
  const _p$24 = "__moontownModuleProjectionsVersion";
  const _tmp$23 = { _0: "versionGlobal", _1: _p$24 };
  const _p$25 = "{\"projections\":[]}";
  const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$21, _tmp$22, _tmp$23, { _0: "fallback", _1: _p$25 }], 4));
  const _p$26 = "./moondesk-bridge.json";
  const _tmp$25 = { _0: "url", _1: _p$26 };
  const _p$27 = "__moontownMoondeskBridgeJson";
  const _tmp$26 = { _0: "jsonGlobal", _1: _p$27 };
  const _p$28 = "__moontownMoondeskBridgeVersion";
  const _tmp$27 = { _0: "versionGlobal", _1: _p$28 };
  const _p$29 = "{\"records\":[]}";
  const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$25, _tmp$26, _tmp$27, { _0: "fallback", _1: _p$29 }], 4));
  const _p$30 = "./civic-status.json";
  const _tmp$29 = { _0: "url", _1: _p$30 };
  const _p$31 = "__moontownCivicStatusJson";
  const _tmp$30 = { _0: "jsonGlobal", _1: _p$31 };
  const _p$32 = "__moontownCivicStatusVersion";
  const _tmp$31 = { _0: "versionGlobal", _1: _p$32 };
  const _p$33 = "{\"services\":[]}";
  const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$29, _tmp$30, _tmp$31, { _0: "fallback", _1: _p$33 }], 4));
  const _p$34 = "./tilemap/modules/moondesk-handoff.json";
  const _tmp$33 = { _0: "url", _1: _p$34 };
  const _p$35 = "__moontownMoondeskHandoffJson";
  const _tmp$34 = { _0: "jsonGlobal", _1: _p$35 };
  const _p$36 = "__moontownMoondeskHandoffVersion";
  const _tmp$35 = { _0: "versionGlobal", _1: _p$36 };
  const _p$37 = "{\"artifacts\":[]}";
  const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$33, _tmp$34, _tmp$35, { _0: "fallback", _1: _p$37 }], 4));
  const _p$38 = "./daemon.json";
  const _tmp$37 = { _0: "url", _1: _p$38 };
  const _p$39 = "__moontownDaemonSnapshotJson";
  const _tmp$38 = { _0: "jsonGlobal", _1: _p$39 };
  const _p$40 = "__moontownDaemonSnapshotVersion";
  const _tmp$39 = { _0: "versionGlobal", _1: _p$40 };
  const _p$41 = "";
  const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$37, _tmp$38, _tmp$39, { _0: "fallback", _1: _p$41 }], 4));
  const _p$42 = "./live-autonomy.json";
  const _tmp$41 = { _0: "url", _1: _p$42 };
  const _p$43 = "__moontownLiveAutonomyJson";
  const _tmp$42 = { _0: "jsonGlobal", _1: _p$43 };
  const _p$44 = "__moontownLiveAutonomyVersion";
  const _tmp$43 = { _0: "versionGlobal", _1: _p$44 };
  const _p$45 = "";
  const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$41, _tmp$42, _tmp$43, { _0: "fallback", _1: _p$45 }], 4));
  const _p$46 = "./editor-pipeline.json";
  const _tmp$45 = { _0: "url", _1: _p$46 };
  const _p$47 = "__moontownEditorPipelineJson";
  const _tmp$46 = { _0: "jsonGlobal", _1: _p$47 };
  const _p$48 = "__moontownEditorPipelineVersion";
  const _tmp$47 = { _0: "versionGlobal", _1: _p$48 };
  const _p$49 = "";
  const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$45, _tmp$46, _tmp$47, { _0: "fallback", _1: _p$49 }], 4));
  const _p$50 = "./standing-goals.json";
  const _tmp$49 = { _0: "url", _1: _p$50 };
  const _p$51 = "__moontownStandingGoalsJson";
  const _tmp$50 = { _0: "jsonGlobal", _1: _p$51 };
  const _p$52 = "__moontownStandingGoalsVersion";
  const _tmp$51 = { _0: "versionGlobal", _1: _p$52 };
  const _p$53 = "[]";
  const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$49, _tmp$50, _tmp$51, { _0: "fallback", _1: _p$53 }], 4));
  const _p$54 = "./watchers/index.json";
  const _tmp$53 = { _0: "url", _1: _p$54 };
  const _p$55 = "__moontownWatcherRecordsJson";
  const _tmp$54 = { _0: "jsonGlobal", _1: _p$55 };
  const _p$56 = "__moontownWatcherRecordsVersion";
  const _tmp$55 = { _0: "versionGlobal", _1: _p$56 };
  const _p$57 = "[]";
  const _tmp$56 = { _0: "fallback", _1: _p$57 };
  const _p$58 = (v_text) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "parseWatcherRecords"), [v_text])]);
  const _tmp$57 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$53, _tmp$54, _tmp$55, _tmp$56, { _0: "transform", _1: _p$58 }], 5));
  const _p$59 = "./operator-requests.json";
  const _tmp$58 = { _0: "url", _1: _p$59 };
  const _p$60 = "__moontownOperatorRequestsJson";
  const _tmp$59 = { _0: "jsonGlobal", _1: _p$60 };
  const _p$61 = "__moontownOperatorRequestsVersion";
  const _tmp$60 = { _0: "versionGlobal", _1: _p$61 };
  const _p$62 = "[]";
  const _tmp$61 = { _0: "fallback", _1: _p$62 };
  const _p$63 = (v_text) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "parseOperatorRequests"), [v_text])]);
  const _tmp$62 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$58, _tmp$59, _tmp$60, _tmp$61, { _0: "transform", _1: _p$63 }], 5));
  const _p$64 = "./book-template-requests.json";
  const _tmp$63 = { _0: "url", _1: _p$64 };
  const _p$65 = "__moontownBookTemplateRequestsJson";
  const _tmp$64 = { _0: "jsonGlobal", _1: _p$65 };
  const _p$66 = "__moontownBookTemplateRequestsVersion";
  const _tmp$65 = { _0: "versionGlobal", _1: _p$66 };
  const _p$67 = "{\"requests\":[]}";
  const v__r_u_n_t_i_m_e__t_e_x_t__s_n_a_p_s_h_o_t_s = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$4, _tmp$8, _tmp$12, _tmp$16, _tmp$20, _tmp$24, _tmp$28, _tmp$32, _tmp$36, _tmp$40, _tmp$44, _tmp$48, _tmp$52, _tmp$57, _tmp$62, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$63, _tmp$64, _tmp$65, { _0: "fallback", _1: _p$67 }], 4))]);
  const _p$68 = "./tilemap/wenyu_reference_labels.json";
  const _tmp$66 = { _0: "url", _1: _p$68 };
  const _p$69 = "__wenyuReferenceLabels";
  const v__w_e_n_y_u__r_e_f_e_r_e_n_c_e__l_a_b_e_l_s__s_n_a_p_s_h_o_t = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$66, { _0: "jsonGlobal", _1: _p$69 }, { _0: "fallback", _1: _M0FP36vectie14moontown_2dweb6bridge11null__value }], 3));
  const _p$70 = "./tilemap/wenyu_reference_buildings.json";
  const _tmp$67 = { _0: "url", _1: _p$70 };
  const _p$71 = "__wenyuReferenceBuildings";
  const v__w_e_n_y_u__r_e_f_e_r_e_n_c_e__b_u_i_l_d_i_n_g_s__s_n_a_p_s_h_o_t = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$67, { _0: "jsonGlobal", _1: _p$71 }, { _0: "fallback", _1: _M0FP36vectie14moontown_2dweb6bridge11null__value }], 3));
  const _p$72 = "./tilemap/wenyu_reference_roads.json";
  const _tmp$68 = { _0: "url", _1: _p$72 };
  const _p$73 = "__wenyuReferenceRoadGraph";
  const v__w_e_n_y_u__r_e_f_e_r_e_n_c_e__r_o_a_d_s__s_n_a_p_s_h_o_t = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$68, { _0: "jsonGlobal", _1: _p$73 }, { _0: "fallback", _1: _M0FP36vectie14moontown_2dweb6bridge11null__value }], 3));
  const _p$74 = "./tilemap/wenyu_reference_intersections.json";
  const _tmp$69 = { _0: "url", _1: _p$74 };
  const _p$75 = "__wenyuReferenceIntersections";
  const v__w_e_n_y_u__r_e_f_e_r_e_n_c_e__i_n_t_e_r_s_e_c_t_i_o_n_s__s_n_a_p_s_h_o_t = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$69, { _0: "jsonGlobal", _1: _p$75 }, { _0: "fallback", _1: _M0FP36vectie14moontown_2dweb6bridge11null__value }], 3));
  const _p$76 = "./tilemap/energy-valley-osm-block-graph-v1.json";
  const _tmp$70 = { _0: "url", _1: _p$76 };
  const _p$77 = "__moontownEnergyValleyOsmBlockGraph";
  const v__e_n_e_r_g_y__v_a_l_l_e_y__o_s_m__b_l_o_c_k__g_r_a_p_h__s_n_a_p_s_h_o_t = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$70, { _0: "jsonGlobal", _1: _p$77 }, { _0: "fallback", _1: _M0FP36vectie14moontown_2dweb6bridge11null__value }], 3));
  const _p$78 = "./tilemap/energy-valley-transport-v1.json";
  const _tmp$71 = { _0: "url", _1: _p$78 };
  const _p$79 = "__moontownEnergyValleyTransport";
  const v__e_n_e_r_g_y__v_a_l_l_e_y__t_r_a_n_s_p_o_r_t__s_n_a_p_s_h_o_t = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$71, { _0: "jsonGlobal", _1: _p$79 }, { _0: "fallback", _1: _M0FP36vectie14moontown_2dweb6bridge11null__value }, { _0: "authoringOnly", _1: true }], 4));
  const _p$80 = "./tilemap/modules/wenyu-town-modules.json";
  const _tmp$72 = { _0: "url", _1: _p$80 };
  const _p$81 = "__wenyuTownModulesJson";
  const _tmp$73 = { _0: "jsonGlobal", _1: _p$81 };
  const _p$82 = "__wenyuTownModulesVersion";
  const _tmp$74 = { _0: "versionGlobal", _1: _p$82 };
  const _p$83 = "{\"modules\":[]}";
  const v__w_e_n_y_u__t_o_w_n__m_o_d_u_l_e_s__s_n_a_p_s_h_o_t = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$72, _tmp$73, _tmp$74, { _0: "fallback", _1: _p$83 }], 4));
  const _p$84 = "./knowledge-domain-catalog.json";
  const _tmp$75 = { _0: "url", _1: _p$84 };
  const _p$85 = "__moontownKnowledgeDomainCatalogJson";
  const _tmp$76 = { _0: "jsonGlobal", _1: _p$85 };
  const _p$86 = "__moontownKnowledgeDomainCatalogVersion";
  const _tmp$77 = { _0: "versionGlobal", _1: _p$86 };
  const _p$87 = "";
  const v__k_n_o_w_l_e_d_g_e__d_o_m_a_i_n__c_a_t_a_l_o_g__s_n_a_p_s_h_o_t = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$75, _tmp$76, _tmp$77, { _0: "fallback", _1: _p$87 }], 4));
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "RUNTIME_TEXT_SNAPSHOTS", _1: v__r_u_n_t_i_m_e__t_e_x_t__s_n_a_p_s_h_o_t_s }, { _0: "WENYU_REFERENCE_LABELS_SNAPSHOT", _1: v__w_e_n_y_u__r_e_f_e_r_e_n_c_e__l_a_b_e_l_s__s_n_a_p_s_h_o_t }, { _0: "WENYU_REFERENCE_BUILDINGS_SNAPSHOT", _1: v__w_e_n_y_u__r_e_f_e_r_e_n_c_e__b_u_i_l_d_i_n_g_s__s_n_a_p_s_h_o_t }, { _0: "WENYU_REFERENCE_ROADS_SNAPSHOT", _1: v__w_e_n_y_u__r_e_f_e_r_e_n_c_e__r_o_a_d_s__s_n_a_p_s_h_o_t }, { _0: "WENYU_REFERENCE_INTERSECTIONS_SNAPSHOT", _1: v__w_e_n_y_u__r_e_f_e_r_e_n_c_e__i_n_t_e_r_s_e_c_t_i_o_n_s__s_n_a_p_s_h_o_t }, { _0: "ENERGY_VALLEY_OSM_BLOCK_GRAPH_SNAPSHOT", _1: v__e_n_e_r_g_y__v_a_l_l_e_y__o_s_m__b_l_o_c_k__g_r_a_p_h__s_n_a_p_s_h_o_t }, { _0: "ENERGY_VALLEY_TRANSPORT_SNAPSHOT", _1: v__e_n_e_r_g_y__v_a_l_l_e_y__t_r_a_n_s_p_o_r_t__s_n_a_p_s_h_o_t }, { _0: "WENYU_TOWN_MODULES_SNAPSHOT", _1: v__w_e_n_y_u__t_o_w_n__m_o_d_u_l_e_s__s_n_a_p_s_h_o_t }, { _0: "KNOWLEDGE_DOMAIN_CATALOG_SNAPSHOT", _1: v__k_n_o_w_l_e_d_g_e__d_o_m_a_i_n__c_a_t_a_l_o_g__s_n_a_p_s_h_o_t }], 9));
}

const townModule = _M0FP36vectie14moontown_2dweb31runtime__snapshot__manifest__js10initialize({"parseOperatorRequests": townImport0["parseOperatorRequests"], "parseWatcherRecords": townImport0["parseWatcherRecords"]});
export const RUNTIME_TEXT_SNAPSHOTS = townModule["RUNTIME_TEXT_SNAPSHOTS"];
export const WENYU_REFERENCE_LABELS_SNAPSHOT = townModule["WENYU_REFERENCE_LABELS_SNAPSHOT"];
export const WENYU_REFERENCE_BUILDINGS_SNAPSHOT = townModule["WENYU_REFERENCE_BUILDINGS_SNAPSHOT"];
export const WENYU_REFERENCE_ROADS_SNAPSHOT = townModule["WENYU_REFERENCE_ROADS_SNAPSHOT"];
export const WENYU_REFERENCE_INTERSECTIONS_SNAPSHOT = townModule["WENYU_REFERENCE_INTERSECTIONS_SNAPSHOT"];
export const ENERGY_VALLEY_OSM_BLOCK_GRAPH_SNAPSHOT = townModule["ENERGY_VALLEY_OSM_BLOCK_GRAPH_SNAPSHOT"];
export const ENERGY_VALLEY_TRANSPORT_SNAPSHOT = townModule["ENERGY_VALLEY_TRANSPORT_SNAPSHOT"];
export const WENYU_TOWN_MODULES_SNAPSHOT = townModule["WENYU_TOWN_MODULES_SNAPSHOT"];
export const KNOWLEDGE_DOMAIN_CATALOG_SNAPSHOT = townModule["KNOWLEDGE_DOMAIN_CATALOG_SNAPSHOT"];
