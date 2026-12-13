import { Matrix4, Vector3 } from 'three';

const units = '模型单位';
const origin = part => part.getWorldPosition(new Vector3());
const face = (part,y) => part.localToWorld(new Vector3(0,y,0));
const offset = (a,b) => Math.hypot(a.x-b.x,a.z-b.z);
const heightError = (a,b) => Math.abs(a.y-b.y);
const namedPoints = (find,name) => Array.from({length:5},(_,index)=>find(`${name} ${index+1}`));
const thickness = part => face(part,.5).distanceTo(face(part,-.5));

function valveSeatGap(find,{phase=.88}={}) {
  const membrane = find('Flexible valve diaphragm');
  const seat = find('Diaphragm weir seat');
  const vertices = membrane.geometry.getAttribute('position');
  // The center is the middle vertex of the even-segment diaphragm mesh.
  const center = new Vector3().fromBufferAttribute(vertices,(vertices.count-1)/2);
  seat.geometry.computeBoundingBox();
  const open=phase>.37&&phase<.67;
  const stream=find('Valve liquid marker').parent.children.filter(node=>node.name==='Valve liquid marker');
  if (stream.some(node=>node.visible&&node.position.x>0)!==open) return Infinity;
  return Math.abs(heightError(membrane.localToWorld(center),face(seat,seat.geometry.boundingBox.max.y))-(open?.137:0));
}

function outletPathError(find,outletName,markerName) {
  const outlet = find(outletName);
  const stream = find(markerName).parent.children.filter(node=>node.name===markerName&&node.visible);
  const end = stream.map(node=>outlet.worldToLocal(origin(node))).filter(point=>Math.abs(point.y)<.36);
  return end.length ? Math.max(...end.map(point=>Math.hypot(point.x,point.z))) : Infinity;
}

function wetEnvelopeError(find,{phase=.566}={}) {
  const film=find('Cleaner rotating wet film');
  if (!film.visible) return Infinity;
  const radius=film.scale.x/2;
  const [min,max]=phase<.30?[.05,.14]:phase<.50?[.345,.56]:[.748,.76];
  return Math.max(0,min-radius,radius-max);
}

function spindleRunoutError(find) {
  const gauge=find('Cleaner spindle runout gauge');
  const probe=gauge.worldToLocal(origin(find('Cleaner runout probe tip')));
  const wafer=find('Cleaner wafer face');
  const center=gauge.worldToLocal(origin(wafer));
  const radius=wafer.scale.x*.5;
  if (Math.abs(center.z)>=radius) return Infinity;
  return Math.abs(probe.x-(center.x-Math.sqrt(radius**2-center.z**2)));
}

function cleanerHandoffError(find,{phase=.82}={}) {
  const wafer=find('Cleaner edge-held wafer');
  const fork=find('Cleaner wafer delivery fork');
  const contacts=[1,2].map(index=>face(find(`Cleaner transfer fork contact ${index}`),.5));
  const sample=face(find('Cleaner wafer face'),-.5);
  if (phase<.61) {
    if (wafer.parent!==fork||contacts.some(contact=>offset(sample,contact)>.76)) return Infinity;
    return Math.max(...contacts.map(contact=>heightError(sample,contact)));
  }
  if (wafer.parent!==find('Cleaner spin chuck')) return Infinity;
  const clearance=Math.max(0,...contacts.map(contact=>contact.y+.06-sample.y));
  return Math.max(clearance,origin(wafer).distanceTo(origin(find('Cleaner chuck handoff datum'))));
}

function separatedExhaustError(find,{phase=.89}={}) {
  const exhaust=outletPathError(find,'Cleaner exhaust outlet flange','Cleaner exhaust tracer');
  if (phase>=.82) {
    const pipe=find('Cleaner waste outlet tracer').parent;
    return pipe.children.some(node=>node.name==='Cleaner waste outlet tracer'&&node.visible) ? Infinity : exhaust;
  }
  return Math.max(exhaust,outletPathError(find,'Cleaner liquid outlet flange','Cleaner waste outlet tracer'));
}

function liftPinError(find) {
  const wafer = face(find('Tracked bake wafer'),-.016);
  const tips = [1,2,3].map(index=>face(find('Hotplate lift pin seat '+index),.5));
  const center = new Vector3();
  for (const tip of tips) center.addScaledVector(tip,1/3);
  return Math.max(offset(center,wafer),...tips.map(tip=>heightError(tip,wafer)));
}

function transferError(find,target) {
  const wafer = find('Track wafer through all stations');
  return wafer.visible ? origin(wafer).distanceTo(origin(find(target))) : Infinity;
}

function thermalUniformity(find) {
  if (!find('Hotplate survey wafer').visible) return Infinity;
  const sensors=namedPoints(find,'Hotplate survey point');
  return Math.max(...sensors.map(point=>Math.abs(1-point.userData.response)));
}

function resistUniformity(find) {
  const witnesses=namedPoints(find,'Track resist profile point');
  if (witnesses.some(point=>!point.visible)) return Infinity;
  return Math.max(...witnesses.map(point=>Math.abs(thickness(point)-.008)));
}

function padHeight(find) {
  const pad = find('CMP pad contact surface');
  pad.geometry.computeBoundingBox();
  return face(pad,pad.geometry.boundingBox.max.y);
}

function threeAzimuthPlanarity(find) {
  const pad=find('CMP pad contact surface');
  const wafer=find('CMP face-down wafer');
  const wear=find('CMP removable polymer ring');
  pad.geometry.computeBoundingBox();
  const planeY=pad.geometry.boundingBox.max.y;
  const samples=[];
  for (let i=0;i<3;i++) {
    const angle=(i+.14)*Math.PI*2/3;
    const x=Math.cos(angle),z=Math.sin(angle);
    samples.push(wafer.localToWorld(new Vector3(.37*x,-.5,.37*z)),
      wear.localToWorld(new Vector3(.57*x,0,.57*z)));
  }
  return Math.max(...samples.map(point=>Math.abs(pad.worldToLocal(point).y-planeY)));
}

const beforeCMP = '抛光前五点轮廓标定';
function cmpProfileError(find,{prior}={},polished=false) {
  if (polished&&prior&&!prior.get(beforeCMP)?.passed) return Infinity;
  const measured=namedPoints(find,'CMP process film zone').map(thickness);
  const reference=namedPoints(find,'CMP before profile reference').map(part=>thickness(part)/32);
  if (!polished) return Math.max(...measured.map((value,index)=>Math.abs(value-reference[index])));
  const variation=Math.max(...measured)-Math.min(...measured);
  const target=.0022;
  const endpoint=Math.max(...measured.map((value,index)=>{
    const removal=reference[index]-value;
    return Math.max(Math.abs(value-target),Math.max(0,.003-removal));
  }));
  return Math.max(variation,endpoint);
}

function brushGap(find) {
  const wafer = find('CMP face-down wafer');
  if (wafer.parent.name!=='Post-polish wafer') return Infinity;
  const matrix = new Matrix4();
  const top = find('Upper PVA brush');
  const bottom = find('Lower PVA brush');
  if (top.rotation.x*bottom.rotation.x>=0) return Infinity;
  const errors = [top,bottom].map((roller,index)=>{
    if (!find(roller.name+' water supply witness').visible) return Infinity;
    const nodules = find(roller.name+' nodules');
    nodules.getMatrixAt(0,matrix);
    const element = matrix.elements;
    const radius = Math.hypot(element[13],element[14])+Math.max(element[5],element[10])/2;
    const sign = index ? -1 : 1;
    return Math.abs(origin(nodules).y-sign*radius-face(wafer,sign*.5).y);
  });
  const drives=find('Brush bay edge drive assembly').getObjectsByProperty('name','Brush bay edge drive');
  const center=origin(wafer);
  for (const wheel of drives) {
    const rim=wheel.children.find(child=>child.isMesh);
    const idealRadius=wafer.scale.x*.5+rim.scale.x*.5;
    errors.push(Math.abs(offset(center,origin(wheel))-idealRadius));
  }
  return Math.max(...errors);
}

// Public equipment and mechanism references inform the station sequence.
// Limits are scene-space demonstration limits for the visible model witnesses.
export const wetManufacturing = {
  'WC-07': {
    references:[
      ['TEL · CELLESTA 实机与双流体清洗','https://www.tel.com/product/cellesta.html'],
      ['TEL · 图 1–2，三点托持与内混喷头','https://patents.google.com/patent/EP1724820A1/en'],
      ['TEL · 喷嘴高度调整与清洗腔剖面','https://patents.google.com/patent/JP5031542B2/en'],
      ['TEL · 图 1、3–4，集液杯与排雾分路','https://patents.google.com/patent/US20240085813A1/en'],
      ['TEL · 从中心到外缘的供液轨迹','https://patents.google.com/patent/JP2007067080A/en'],
      ['TEL · 单片室外送片至旋转卡盘','https://patents.google.com/patent/JP2012018980A/en'],
    ],
    steps:[
      {kind:'assembly',name:'装旋转卡盘与集液杯',detail:'主轴组件对准腔底定位面。集液杯从上方装入，保持外杯与卡盘同轴。',chapter:0,mode:'assemble',to:1,focus:[-.42,1.13,.14],installs:['Spin cup and seal','Spindle and motor cartridge']},
      {kind:'assembly',name:'装摆臂与双流体喷嘴',detail:'将摆臂装上旋转座，再装内混喷嘴。液体和气体分别进到混合腔。',chapter:1,mode:'assemble',to:1,focus:[-.43,1.61,.14],installs:['Swinging spray head','Backside and bevel nozzle']},
      {kind:'assembly',name:'装隔膜阀供液支路',detail:'阀体定位后装回气动阀帽。弹簧卸压时把隔膜压回阀座。',chapter:2,mode:'assemble',to:1,focus:[-2.44,1.67,.23],installs:['Sectioned pneumatic diaphragm valve','Sectioned actuator bonnet']},
      {kind:'assembly',name:'装送料导轨与双指托叉',detail:'托叉沿导轨对入清洗腔，支撑点从下方接触试片。',chapter:4,mode:'assemble',to:1,focus:[-.42,1.43,1.81],installs:['Cleaner wafer loader guide','Cleaner wafer delivery fork']},
      {kind:'calibration',name:'旋转主轴跳动检查',detail:'用固定探头对比晶圆实际外缘，转动试片并在四个相位取最大读数。',chapter:0,mode:'run',from:.30,to:.76,samples:[.37,.49,.62,.76],fixture:'contact',toolTarget:'Cleaner runout probe tip',focus:[-.49,1.27,.17],metric:'四相位外缘最大偏差',unit:units,limit:.010,
        measure:spindleRunoutError,fault:find=>{find('Cleaner wafer face').position.x+=.065;}},
      {kind:'calibration',name:'喷口干跑对心与间距',detail:'关闭供液。比较喷口轴线与片心，再用量规检查喷口距片面的高度。',chapter:1,mode:'run',to:.129,fixture:'optical',toolTarget:'Cleaner nozzle height gauge',focus:[-.42,1.60,.14],metric:'喷口对心或高度最大偏差',unit:units,limit:.010,
        measure:find=>{const nozzle=face(find('Atomizer outlet bore'),-.298);return Math.max(offset(nozzle,origin(find('Cleaner edge-held wafer'))),heightError(nozzle,origin(find('Cleaner nozzle height gauge'))));},
        fault:find=>{find('Cleaner nozzle height gauge').position.y+=.08;}},
      {kind:'test',name:'送料叉与卡盘同片交接',detail:'检查搬运与落片前的两个接触面。接片后确认同一片晶圆位于卡盘中心，托叉已降下。',chapter:4,mode:'run',from:.08,to:.82,samples:[.27,.605,.82],fixture:'contact',toolTarget:'Cleaner transfer fork contact 1',focus:[-.42,1.52,.57],metric:'送料与落片最大偏差',unit:units,limit:.008,
        measure:cleanerHandoffError,fault:find=>{find('Cleaner transfer fork contact 2').position.y+=.05;}},
      {kind:'test',name:'隔膜阀开关三态',detail:'检查静闭、起流与卸压回座三个时刻。开阀才允许液迹越过阀座。',chapter:2,mode:'run',from:.06,to:.88,samples:[.08,.48,.88],fixture:'fluid',toolTarget:'Sectioned pneumatic diaphragm valve',focus:[-2.44,1.61,.20],metric:'三态阀座行程最大偏差',unit:units,limit:.006,
        measure:valveSeatGap,fault:find=>{find('Flexible valve diaphragm').position.y+=.05;}},
      {kind:'test',name:'旋转湿润三段扫掠',detail:'按片心、中圈和外缘三段核对喷雾落点的径向包络。蓝色膜显示模型覆盖半径。',chapter:1,mode:'run',from:.24,to:.566,samples:[.265,.41,.566],fixture:'fluid',toolTarget:'Cleaner edge-held wafer',focus:[-.42,1.46,.16],metric:'湿润包络距目标最大偏差',unit:units,limit:.013,
        measure:wetEnvelopeError,fault:find=>{find('Swinging spray head').userData.sweepError=-.24;}},
      {kind:'test',name:'清水湿试与独立排雾',detail:'在排液和干燥阶段分别核对排放口。清水停止后，液迹应消失，排雾仍持续。',chapter:3,mode:'run',from:.23,to:.89,samples:[.31,.46,.66,.89],fixture:'fluid',toolTarget:'Cleaner exhaust outlet flange',focus:[.63,.98,.70],metric:'排放口径向最大偏差',unit:units,limit:.028,
        measure:separatedExhaustError,
        fault:find=>{find('Cleaner exhaust outlet flange').position.z+=.13;}},
    ],
  },
  'CT-08': {
    references:[
      ['TEL · CLEAN TRACK LITHIUS 模块与外观','https://www.tel.com/product/lithius.html'],
      ['TEL · 图 4、8，坐标检测与热板交接','https://patents.google.com/patent/JP2003218186A/en'],
      ['TEL · 顶针交接与搬运坐标示教','https://patents.google.com/patent/US20260084304A1/en'],
      ['TEL · 多点测温片与热板','https://patents.google.com/patent/US12154798B2/en'],
      ['SCREEN · 显影和反向出液冲洗剖面','https://patents.google.com/patent/US6752544B2/en'],
    ],
    steps:[
      {kind:'assembly',name:'装横轨、升降车和托叉',detail:'先锁轨道，再把载台放上横轨。托叉沿升降轴装入并对准第一个片位。',chapter:0,mode:'assemble',to:1,focus:[-1.92,1.08,.75],installs:['Transfer guideway','Horizontal transfer carriage']},
      {kind:'assembly',name:'装旋涂集液环与排气分路',detail:'旋涂杯模块落座后接回废液与腔体排气，排放走各自的管路。',chapter:1,mode:'assemble',to:1,focus:[-.96,1.17,-.37],installs:['Spin coater','Upper coat chamber']},
      {kind:'assembly',name:'装热板、升降顶针与盖',detail:'三枚顶针分别穿过热板的孔。上盖与托叉留出各自的动作空间。',chapter:2,mode:'assemble',to:1,focus:[.81,1.43,-.37],installs:['Lower track hotplate module','Upper track hotplate module']},
      {kind:'assembly',name:'装显影杯、双狭缝和回液',detail:'两支狭缝沿各自滑轨定位在显影台上方。装入集液杯并接回显影废液。',chapter:3,mode:'assemble',to:1,focus:[2.49,1.36,-.48],installs:['Developer and rinse bowl','Upper develop module','Separate developer drain']},
      {kind:'calibration',name:'热板三点接片示教',detail:'托叉将试片送到热板。顶针上升接片时，同时核对三处接触和片心。',chapter:2,mode:'run',from:.06,to:.23,fixture:'contact',toolTarget:'Hotplate lift pin seat 2',focus:[.81,1.42,-.50],metric:'接片最大偏差',unit:units,limit:.008,
        measure:liftPinError,fault:find=>{find('Hotplate lift pin seat 2').position.y+=.06;}},
      {kind:'calibration',name:'热板五点响应校准',detail:'装有五个测点的参考片保温。比较三个时刻各点相对模型目标的最大偏差。',chapter:2,mode:'run',from:.41,to:.645,samples:[.55,.60,.645],fixture:'thermal',toolTarget:'Hotplate survey point 1',focus:[.81,1.31,-.50],metric:'五点归一化响应最大偏差',unit:'模型比例',limit:.035,
        measure:thermalUniformity,fault:find=>{find('Hotplate survey point 3').userData.offset=-.15;}},
      {kind:'calibration',name:'旋涂喷嘴片心对位',detail:'计量喷嘴摆到接片台上方。在供液前核对喷口与卡盘轴线。',chapter:1,mode:'run',from:.03,to:.22,fixture:'optical',toolTarget:'Coater nozzle outlet datum',focus:[-.96,1.34,-.52],metric:'计量喷口对心偏差',unit:units,limit:.008,
        measure:find=>offset(origin(find('Coater nozzle outlet datum')),origin(find('Spin coater').getObjectByName('Track process wafer'))),
        fault:find=>{find('Metered nozzle assembly').position.x+=.07;}},
      {kind:'test',name:'试片五点旋涂膜厚',detail:'读取量规片中心和四个外侧点。读数来自示意膜层的几何厚度。',chapter:0,mode:'run',from:.11,to:.142,samples:[.138,.14,.142],fixture:'optical',toolTarget:'Track resist profile point 1',focus:[-.96,1.29,-.52],metric:'试片膜厚最大偏差',unit:units,limit:.0011,
        measure:resistUniformity,fault:find=>{find('Track resist profile point 4').userData.filmBias=.025;}},
      {kind:'test',name:'曝光交接口接片与返回',detail:'保持同一片量规晶圆。两端载台对接后，接片叉带片进站，再把它送回交接位置。',chapter:0,mode:'run',from:.142,to:.56,samples:[.535,.55,.56],fixture:'optical',toolTarget:'Exposure interface wafer datum',focus:[2.65,1.57,.44],metric:'交接与行程最大偏差',unit:units,limit:.012,
        measure:(find,{phase=.56}={})=>{
          if (phase!==.55) return transferError(find,'Exposure interface wafer datum');
          const receiver=find('Exposure receiver fork');
          const wafer=find('Track wafer through all stations');
          if (wafer.parent!==receiver) return Infinity;
          return Math.max(transferError(find,'Exposure moving wafer seat'),Math.abs(receiver.position.z+.305));
        },fault:find=>{find('Exposure moving wafer seat').position.y+=.08;}},
      {kind:'test',name:'回片、显影与冲洗试片',detail:'曝光交接口返回后复验热板、冷却台和显影中心。确认清洗完成后模型露出试片图形。',chapter:0,mode:'run',from:.56,to:.99,fixture:'fluid',toolTarget:'Develop chuck wafer datum',focus:[2.49,1.36,-.48],metric:'显影台落片偏差',unit:units,limit:.012,
        measure:find=>find('Developed test pattern').visible ? transferError(find,'Develop chuck wafer datum') : Infinity,
        fault:find=>{find('Develop chuck wafer datum').position.y+=.10;}},
    ],
  },
  'CP-10': {
    references:[
      ['Applied Materials · Opta CMP 实机','https://www.appliedmaterials.com/us/en/product-library/opta-cmp.html'],
      ['Applied Materials · 载头分区与抛后清洗','https://www.appliedmaterials.com/us/en/semiconductor/products/shape/cmp.html'],
      ['CMP 载头定位 · 图 1–5，装片杯校准','https://patents.google.com/patent/US6068544A/en'],
      ['Applied Materials · 修整盘扫掠与接触监测','https://patents.google.com/patent/US8758085B2/en'],
      ['Applied Materials · 抛光前轮廓与分区膜厚监测','https://patents.google.com/patent/US20100130100A1/en'],
      ['抛后清洗 · 对置刷辊与持片图纸','https://patents.google.com/patent/US7685667B2/en'],
    ],
    steps:[
      {kind:'assembly',name:'装主轴、托盘与沟槽垫',detail:'轴承组件承托转盘，沟槽垫固定在转盘上并随主轴旋转。',chapter:0,mode:'assemble',to:1,focus:[-.94,1.19,.02],installs:['Platen bearing cartridge']},
      {kind:'assembly',name:'装多区膜载头和限位环',detail:'柔性膜、独立压力区和限位环依次就位，晶圆正面朝垫。',chapter:1,mode:'assemble',to:1,focus:[-.62,1.43,.06],installs:['Carrier head Z actuator']},
      {kind:'assembly',name:'装球座及金刚石修整盘',detail:'球面支座承受下压力，传扭销进入盘座。金刚石工作面朝下。',chapter:2,mode:'assemble',to:1,focus:[-1.47,1.34,.89],installs:['Conditioner swing arm']},
      {kind:'assembly',name:'装双面刷辊和边轮',detail:'上、下刷辊装进各自滑座，晶圆靠边轮持住。刷液管接到中空辊芯。',chapter:3,mode:'assemble',to:1,focus:[2.19,1.44,.20],installs:['Upper PVA brush carriage','Lower PVA brush carriage','Brush bay edge drive assembly']},
      {kind:'calibration',name:'载头和压环三方位找平',detail:'在三个方位同时比对压环和试片距垫面的高度差，检查载头转过后是否仍贴合。',chapter:1,mode:'run',from:.07,to:.63,samples:[.36,.44,.54,.63],fixture:'contact',toolTarget:'CMP removable polymer ring',focus:[-.62,1.25,-.08],metric:'三方位平面最大偏差',unit:units,limit:.008,
        measure:threeAzimuthPlanarity,fault:find=>{find('CMP pad contact surface').rotation.x+=.07;}},
      {kind:'calibration',name:'金刚石修整盘贴垫零点',detail:'暂停晶圆载头，让修整盘下降到转盘。用磨粒最低面和垫面校验接触零点。',chapter:2,mode:'run',from:.08,to:.55,samples:[.36,.44,.55],fixture:'contact',toolTarget:'Conditioner grit contact face',focus:[-1.36,1.22,.84],metric:'磨粒面贴垫最大高度差',unit:units,limit:.008,
        measure:find=>{const grit=find('Conditioner grit contact face');grit.geometry.computeBoundingBox();return heightError(face(grit,grit.geometry.boundingBox.min.y),padHeight(find));},
        fault:find=>{find('Conditioner grit contact face').position.y+=.05;}},
      {kind:'calibration',name:beforeCMP,detail:'贴垫前读取试片五个膜层的位置，与独立的参考轮廓对照。',chapter:1,mode:'run',from:.02,to:.18,fixture:'optical',toolTarget:'CMP film profile station',focus:[-.89,1.13,1.64],metric:'抛光前轮廓最大偏差',unit:units,limit:.0009,
        measure:cmpProfileError,fault:find=>{find('CMP process film zone 2').userData.baselineDrift=.004;}},
      {kind:'test',name:'抛光后五点膜厚与余量',detail:'对比前后五点的示意膜层，确认每点有去除量，检查剩余膜厚与面内均匀性。',chapter:1,mode:'run',from:.30,to:.84,samples:[.80,.84],fixture:'optical',toolTarget:'CMP film profile station',focus:[-.89,1.13,1.64],metric:'剩余膜厚与均匀性最大偏差',unit:units,limit:.0008,
        measure:(find,context)=>cmpProfileError(find,context,true),fault:find=>{find('CMP process film zone 3').userData.polishDrift=.004;}},
      {kind:'test',name:'试片交接与双面刷洗',detail:'抛后托叉转移同一片试片。检查三个时刻的上下刷辊、边轮接触与供液。',chapter:3,mode:'run',to:.66,samples:[.45,.56,.66],fixture:'fluid',toolTarget:'Upper PVA brush carriage',focus:[2.19,1.39,.19],metric:'双刷与边轮接触最大偏差',unit:units,limit:.008,
        measure:brushGap,fault:find=>{find('Upper PVA brush nodules').position.y+=.08;}},
    ],
  },
};
