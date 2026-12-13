import {MathUtils, Matrix4, Vector3} from 'three';

const point = () => new Vector3();
const world = (part,x=0,y=0,z=0) => part.localToWorld(new Vector3(x,y,z));
const endOf = (line, offset=0) => {
  const positions = line.geometry.getAttribute('position');
  return line.localToWorld(point().fromBufferAttribute(positions,positions.count-1-offset));
};
const towards = (part,x,y,z) => world(part,x,y,z).sub(world(part)).normalize();
const degrees = angle => MathUtils.radToDeg(angle);

function depositionCenterError(find) {
  const seat = find('AlN wafer seat');
  const wafer = seat.parent.worldToLocal(world(find('Indexed wafer 3')));
  return Math.hypot(wafer.x-seat.position.x,wafer.z-seat.position.z);
}

function gateSealError(find) {
  const closure=Math.max(...['Atmosphere-side valve plate','Vacuum-side valve plate'].map(name=>{
    const plate = find(name);
    return world(plate).distanceTo(world(plate.parent.parent));
  }));
  return find('Pumpdown trace').visible?closure:1+closure;
}

function loadLockCycleError(find,{phase}) {
  const state=find('Load lock pressure status').userData.state;
  const intake=phase<.30;
  const processing=phase>=.36&&phase<.56;
  const transfer=phase>=.64&&phase<.88;
  const vent=phase>=.932&&phase<.985;
  if(state.pumping!==processing||state.vacuumOpen!==transfer||state.venting!==vent||state.intakeOpen!==intake)return 1;
  return intake||phase>.985?1-state.ratio:transfer?state.ratio:0;
}

function pedestalGapError(find) {
  const chamber=find('Shared vacuum chamber');
  const instrumentSamples = [[0,0],[.27,0],[-.27,0],[0,.27],[0,-.27]];
  let maximum=0;
  for(let station=0;station<4;station++){
    const pedestal=find(station===0?'AlN wafer seat':'Deposition pedestal face '+station);
    const shower=find(station===0?'Perforated showerhead face':'Deposition shower face '+station);
    for(const [x,z] of instrumentSamples){
      const bottom=chamber.worldToLocal(station===0?world(pedestal,x,-z,.066):world(pedestal,x/pedestal.scale.x,.5,z/pedestal.scale.z));
      const top=chamber.worldToLocal(station===0?world(shower,x,-z,0):world(shower,x/shower.scale.x,-.5,z/shower.scale.z));
      maximum=Math.max(maximum,Math.abs(top.y-bottom.y-.523));
    }
  }
  return maximum;
}

function depositionFilmError(find) {
  const film = find('Deposited film on tracked wafer');
  const wafer = find('Deposition witness wafer surface');
  if(!film.visible)return Infinity;
  const seatError = world(film,0,-.5,0).distanceTo(world(wafer,0,.5,0));
  return Math.max(seatError,Math.abs(film.scale.y-.014),Math.abs(film.scale.x-.80));
}

function depositionProfileError(find) {
  if(!find('Deposition film profile').visible)return 1;
  const thicknesses=Array.from({length:5},(_,i)=>find('Deposition profile thickness '+i).scale.y);
  const mean=thicknesses.reduce((sum,value)=>sum+value,0)/thicknesses.length;
  return mean>0?Math.max(...thicknesses.map(thickness=>Math.abs(thickness-mean)/mean))*100:100;
}

function chuckSeatError(find) {
  const mesas = find('Ceramic contact mesas');
  const transform = new Matrix4();
  mesas.getMatrixAt(0,transform);
  const contact = mesas.localToWorld(new Vector3(0,.5,0).applyMatrix4(transform));
  const wafer = find('Etch transfer wafer');
  if(!find('Inner helium surface tracer').visible||!find('Outer helium surface tracer').visible)return Infinity;
  return Math.abs(wafer.worldToLocal(contact).y+.022);
}

function throttleEndError(find) {
  const discNormal = towards(find('Butterfly shutoff disc'),0,1,0);
  const ductAxis = towards(find('Sectioned butterfly valve'),1,0,0);
  return degrees(Math.asin(Math.min(1,Math.abs(discNormal.dot(ductAxis)))));
}

function etchDepthError(find) {
  if(!find('Etch plasma below window').visible||!find('Throttle exhaust tracer').visible)return Infinity;
  const protectedFilm = find('Etch protected film segment').scale.y;
  const exposedFilm = find('Etch exposed film segment').scale.y;
  return Math.abs(protectedFilm-exposedFilm-.036);
}

function etchedProfileError(find,{phase}) {
  const target=MathUtils.smoothstep(phase,.30,.77)*.036;
  const remaining=Array.from({length:4},(_,i)=>find('Etch coupon protected '+i).scale.y-find('Etch coupon exposed '+i).scale.y);
  return Math.max(...remaining.map(removal=>Math.abs(removal-target)));
}

function etchWaferCycleError(find,{phase}) {
  const wafer=find('Etch transfer wafer');
  const valve=find('Etch isolation valve blade');
  const plasma=find('Etch plasma below window');
  if(phase>.28&&phase<.78){
    return valve.position.y===0&&plasma.visible ? Math.abs(wafer.position.y-1.335):1;
  }
  if(valve.position.y<.2||plasma.visible)return 1;
  const pads=Array.from({length:4},(_,i)=>find('Etch fork contact pad '+i));
  const contact=Math.max(...pads.map(pad=>Math.abs(wafer.worldToLocal(world(pad,0,.5,0)).y+.022)));
  if(phase<.28)return contact;
  const profile=find('Etch protected film segment').scale.y-find('Etch exposed film segment').scale.y;
  return Math.max(contact,Math.abs(profile-.036));
}

function heliumPressureError(find,{phase}) {
  const expected=phase<.70?1:0;
  return Math.max(...['Inner','Outer'].map(zone=>Math.abs(expected-find(zone+' helium supply line').userData.pressure)));
}

function exhaustThroughputError(find,{phase}) {
  const throughput=find('Turbomolecular pump section').userData.throughput;
  return phase>.90?throughput:Math.max(0,.74-throughput);
}

function rfReflectionError(find) {
  if(!find('Inner TCP winding 0 current witness').visible||!find('Outer TCP winding 0 current witness').visible)return 1;
  return find('RF directional coupler').userData.reflection;
}

function selectedSlitError(find) {
  const slit = find('Resolving aperture frame');
  const faces = slit.getObjectsByProperty('name','Resolving slit jaw').map(jaw=>world(jaw.children[0]));
  const center = slit.worldToLocal(faces[0].lerp(faces[1],.5));
  const path = find('Selected ion path');
  if(!path.visible)return Infinity;
  const ion = slit.worldToLocal(endOf(path));
  return Math.hypot(ion.y-center.y,ion.z-center.z);
}

function parallelExitError(find) {
  const field = find('Magnetic scanner and corrector');
  const axis = towards(field,1,0,0);
  return Math.max(...field.getObjectsByProperty('name','Scan limit').map(line=>{
    if(!line.visible)return Infinity;
    const beam = endOf(line).sub(endOf(line,3)).normalize();
    return degrees(axis.angleTo(beam));
  }));
}

function faradayCenterError(find) {
  const positive = find('Positive side current sample');
  const reading = positive.visible?positive:find('Negative side current sample');
  const path = find('Terminal scan beam');
  if(!reading.visible||!path.visible)return Infinity;
  const collector = reading.parent.getObjectByName('Faraday collector electrode');
  return endOf(path).distanceTo(world(collector,0,.5,0));
}

function waferImpactError(find) {
  const spot = find('Wafer scan spot');
  const sample = find('Implant wafer');
  if(!spot.visible||!find('Neutral path through deceleration gap').visible)return Infinity;
  const relative = sample.worldToLocal(endOf(find('Terminal scan beam')));
  const waferSurface = sample.children[1];
  const surface = waferSurface.position.y+waferSurface.scale.y/2;
  const outside = Math.max(0,Math.hypot(relative.x,relative.z)-waferSurface.scale.x/2);
  const catcher=find('Undeflected neutral catcher');
  const neutral=catcher.worldToLocal(endOf(find('Neutral path through deceleration gap')));
  const impact=Math.abs(neutral.x+.5)*catcher.scale.x;
  const missed=Math.max(0,Math.abs(neutral.y)-.5,Math.abs(neutral.z)-.5);
  return Math.max(Math.hypot(relative.y-surface,outside),impact,missed);
}

function implantTransferError(find,{phase}) {
  const sample=find('Implant wafer');
  if(phase>=.47&&phase<=.53)return world(sample).distanceTo(world(find('Implant handoff datum')));
  return Math.max(...['Implant fork edge pad','Implant opposite edge pad'].map(name=>{
    const rim=sample.worldToLocal(world(find(name),0,.5,0));
    return Math.hypot(Math.hypot(rim.x,rim.z)-.575,rim.y);
  }));
}

function implantVerticalAngleError(find) {
  const entry=world(find('Implant vertical entry slit'));
  const exit=world(find('Implant vertical exit slit'));
  const terminal=find('Wafer end station');
  const beamWorldEnd=endOf(find('Terminal scan beam'));
  const beam=terminal.worldToLocal(beamWorldEnd.clone()).sub(terminal.worldToLocal(endOf(find('Terminal scan beam'),2)));
  const measure=terminal.worldToLocal(exit).sub(terminal.worldToLocal(entry));
  return Math.abs(degrees(Math.atan2(beam.y,beam.x)-Math.atan2(measure.y,measure.x)));
}

function doseProfileError(find,{phase}) {
  const zones=Array.from({length:9},(_,i)=>find('Implant dose zone '+i));
  const sweep=9*MathUtils.smoothstep(phase,.02,.91);
  const probe=zones[Math.min(zones.length-1,Math.floor(sweep))];
  const wafer=find('Implant wafer');
  const hit=wafer.worldToLocal(endOf(find('Terminal scan beam')));
  if(!find('Wafer scan spot').visible||Math.hypot(hit.x-probe.position.x,hit.z-probe.position.z)>.012)return 100;
  return Math.max(...zones.map((zone,i)=>{
    const dwell=MathUtils.clamp(sweep-i,0,1);
    return zone.visible!==(dwell>0)?100:Math.abs(zone.userData.normalizedDose-dwell)*100;
  }));
}

export const vacuumManufacturing = {
  'DP-02': {
    references:[
      ['Lam Research · VECTOR PECVD 实机系列','https://www.lamresearch.com/product/vector-product-family/'],
      ['Lam Research · 相机晶圆找正与测距附图','https://patents.google.com/patent/US20220282380A1/en'],
      ['Lam Research · 四工位腔体与转位附图','https://patents.google.com/patent/US20160179005A1/en'],
      ['Lam Research · 独立分气腔剖面','https://patents.google.com/patent/US20160340781A1/en'],
      ['Lam Research · 多工位间隙及膜厚关系','https://patents.google.com/patent/US12421602B2/en'],
    ],
    steps:[
      {kind:'assembly',name:'装载锁合装',detail:'装入两侧隔离阀，再合上装载锁盖和密封面。',chapter:4,mode:'assemble',to:1,focus:[-2.25,1.45,.10],installs:['Load lock lid','Atmosphere-side gate','Vacuum-side gate']},
      {kind:'assembly',name:'四工位转位轴',detail:'升降轴穿过腔底密封，四组托叉对准固定工位。',chapter:1,mode:'assemble',to:1,focus:[.97,1.16,.08],installs:['Lift-and-rotate indexing spider','Indexer lift and rotary drive']},
      {kind:'assembly',name:'装加热盘与顶针',detail:'陶瓷盘落到支座，三个顶针穿过盘孔，两区电热引线接到各自端子。',chapter:3,mode:'assemble',to:1,focus:[.97,1.41,2.24],installs:['Fixed heated chuck']},
      {kind:'assembly',name:'合装双区分气盘',detail:'中央腔和外环分别接入供气，再将穿孔面板合到腔体。',chapter:2,mode:'assemble',to:1,focus:[.97,2.15,1.12],installs:['Gas showerheads and manifold']},
      {kind:'calibration',name:'校准片对中',detail:'先起升再转位，承载环落下后比较校准片与加热盘的中心。',chapter:1,mode:'run',from:.055,to:.96,metric:'中心偏差',unit:'模型单位',limit:.01,measure:depositionCenterError,fixture:'optical',focus:[.97,1.45,1.12],fault:find=>{find('AlN wafer seat').position.x+=.06;}},
      {kind:'calibration',name:'四工位面间距与平行度',detail:'合拢后，对每块加热盘与分气面测中心和四个边缘点。',chapter:1,mode:'run',from:.78,to:.96,samples:[.92,.96],metric:'20 点最大间隙偏差',unit:'模型单位',limit:.012,measure:pedestalGapError,fixture:'contact',toolTarget:'Deposition pedestal face 2',focus:[.97,1.66,.12],fault:find=>{find('Deposition shower face 2').rotation.x+=.12;}},
      {kind:'test',name:'双阀抽空联锁',detail:'两枚阀片均在密封位置才允许抽空。动阀移离密封，泵送和真空侧传片同时被锁住。',chapter:4,mode:'run',from:.10,to:.525,samples:[.39,.46,.525],metric:'双阀联锁与密封偏差',unit:'模型单位',limit:.01,measure:gateSealError,fixture:'vacuum',toolTarget:'Load lock pressure status',focus:[-2.25,1.45,.10],fault:find=>{find('Atmosphere-side valve plate').position.y+=.08;}},
      {kind:'test',name:'抽空、开门与复压时序',detail:'检查进片、闭阀抽气、压力到位后真空侧开门、闭阀复压的状态。',chapter:4,mode:'run',from:.10,to:.995,samples:[.20,.49,.675,.955,.995],metric:'模拟时序与压力偏差',unit:'比值',limit:.04,measure:loadLockCycleError,fixture:'vacuum',toolTarget:'Load lock pressure status',focus:[-2.25,1.45,.10],fault:find=>{find('Load lock pressure status').userData.pumpCapacity=.20;}},
      {kind:'test',name:'见证片成膜',detail:'同一晶圆通过装载锁和腔内转位，再检查成膜厚度、覆盖尺寸和落座。',chapter:5,mode:'run',from:0,to:.989,metric:'最大成膜偏差',unit:'模型单位',limit:.006,measure:depositionFilmError,fixture:'optical',focus:[.97,1.55,1.12],fault:find=>{find('Deposition witness wafer surface').position.y+=.04;}},
      {kind:'test',name:'五点膜厚轮廓',detail:'分开读取中心和四个边缘标记，比较各点膜厚与片内均值。',chapter:5,mode:'run',from:.78,to:.99,samples:[.973,.99],metric:'片内最大相对偏差',unit:'%',limit:3,measure:depositionProfileError,fixture:'optical',toolTarget:'Deposition film profile',focus:[.97,1.55,1.12],fault:find=>{find('Deposition film profile').userData.edgeBias=.22;}},
    ],
  },
  'ET-04': {
    references:[
      ['Lam Research · Kiyo45 实机照片','https://newsroom.lamresearch.com/A-New-Life-for-Older-Equipment'],
      ['Lam Research · Kiyo 系列与对称腔','https://www.lamresearch.com/product/kiyo-product-family/'],
      ['Lam Research · 静电吸盘背氦与冷却剖面','https://patents.google.com/patent/US8520360B2/en'],
      ['Lam Research · 双区感应线圈及匹配回路','https://patents.google.com/patent/US9059678B2/en'],
      ['VAT · 蝶阀图纸及操作手册','https://www.vatgroup.com/series/butterfly-control-vacuum-valve/61344-PAGE-0001'],
      ['Lam Research · Kiyo 片内均匀性控制','https://newsroom.lamresearch.com/2014-07-07-Lams-New-Etch-and-Deposition-Products-Control-Process-Variability-to-Enable-Advanced-Multiple-Patterning'],
    ],
    steps:[
      {kind:'assembly',name:'装双极静电吸盘',detail:'叠装冷板、绝缘层、电极和陶瓷接触面，顶针穿过对应孔，最后放置边缘环。',chapter:2,mode:'assemble',to:1,focus:[.38,1.34,.16],installs:['Electrostatic chuck','Replaceable edge ring']},
      {kind:'assembly',name:'装介质窗与射频线圈',detail:'将内外两区线圈降到介质窗上方，接通各自匹配支路。',chapter:1,mode:'assemble',to:1,focus:[-.43,2.44,.04],installs:['Inductive source lid']},
      {kind:'assembly',name:'接蝶阀与涡轮泵',detail:'排气蝶阀连接腔体和涡轮泵，固定静叶与旋转轴各自落位。',chapter:3,mode:'assemble',to:1,focus:[2.45,1.00,-.33],installs:['Sectioned butterfly valve','Turbomolecular pump section']},
      {kind:'assembly',name:'合装传片狭缝与机械叉',detail:'把狭缝组件装到腔室入口，托叉从通道侧对准三根升降顶针。',chapter:0,mode:'assemble',to:1,focus:[-1.26,1.49,.13],installs:['Etch wafer transfer slit','Etch load fork']},
      {kind:'calibration',name:'校准蝶阀全开止点',detail:'扫过开度行程后，以阀体轴线检查全开时阀片的平行度。',chapter:3,mode:'run',from:.10,to:.50,metric:'开位角偏差',unit:'°',limit:1,measure:throttleEndError,fixture:'vacuum',focus:[2.02,1.224,-.36],fault:find=>{find('Butterfly shutoff disc').rotation.y+=.14;}},
      {kind:'calibration',name:'校准吸盘零位',detail:'校准片随顶针落下，夹持后比较片底与陶瓷接触面的高度。',chapter:2,mode:'run',from:.06,to:.50,metric:'吸盘接触偏差',unit:'模型单位',limit:.009,measure:chuckSeatError,fixture:'contact',focus:[.38,1.313,.16],fault:find=>{find('Ceramic contact mesas').position.y+=.04;}},
      {kind:'calibration',name:'双区射频匹配',detail:'内外支路调节机械电容，在方向耦合器读取归一化反射量。',chapter:1,mode:'run',from:.24,to:.91,samples:[.84,.88,.91],metric:'模拟反射幅度',unit:'比值',limit:.06,measure:rfReflectionError,fixture:'electrical',toolTarget:'RF directional coupler',focus:[-1.76,2.74,.09],fault:find=>{find('Inner branch C5 moving electrode bank').userData.trimError=.026;}},
      {kind:'test',name:'双区背氦保压与关断',detail:'分别检查中心和外环供压。在夹持结束前关闭两路背氦。',chapter:2,mode:'run',from:.25,to:.74,samples:[.44,.52,.65,.74],metric:'最大背氦模拟压力偏差',unit:'比值',limit:.07,measure:heliumPressureError,fixture:'vacuum',toolTarget:'Inner helium supply line',focus:[.38,1.313,.16],fault:find=>{find('Outer helium supply line').userData.conductance=.66;}},
      {kind:'test',name:'真空抽排全行程验收',detail:'蝶阀打开后记录泵送能力，并验证在关闭阀门后切断通量。',chapter:3,mode:'run',from:.20,to:.94,samples:[.38,.50,.62,.94],metric:'归一化通量超差',unit:'比值',limit:.04,measure:exhaustThroughputError,fixture:'vacuum',toolTarget:'Turbomolecular pump section',focus:[2.45,1.13,-.33],fault:find=>{find('Turbomolecular pump section').userData.efficiency=.62;}},
      {kind:'test',name:'刻蚀见证片',detail:'抽排建立后点燃等离子体，对照保护区和暴露区的深度差。',chapter:5,mode:'run',from:.03,to:.775,metric:'台阶深度偏差',unit:'模型单位',limit:.006,measure:etchDepthError,fixture:'optical',focus:[.38,1.39,.32],fault:find=>{find('Etch protected film segment').scale.y+=.02;}},
      {kind:'test',name:'多点刻蚀台阶取样',detail:'坐标固定的中心和边缘四点，每个位置都有保护区与暴露区。记录三个时刻的台阶深度。',chapter:5,mode:'run',from:.30,to:.775,samples:[.45,.61,.775],metric:'四点最大台阶偏差',unit:'模型单位',limit:.005,measure:etchedProfileError,fixture:'optical',toolTarget:'Etch coupon profile',focus:[.38,1.39,.13],fault:find=>{find('Etch coupon profile').userData.edgeBias=.30;}},
      {kind:'test',name:'同片上料、刻蚀与退料',detail:'逐段检查托叉支承、闭阀刻蚀及试片退回时保留的台阶。',chapter:6,mode:'run',from:.03,to:.965,samples:[.12,.49,.58,.91,.94],metric:'传片与轮廓最大偏差',unit:'模型单位',limit:.009,measure:etchWaferCycleError,fixture:'contact',toolTarget:'Etch fork contact pad 0',focus:[-.60,1.49,.13],fault:find=>{find('Etch fork contact pad 0').position.y+=.04;}},
    ],
  },
  'IM-09': {
    references:[
      ['Applied Materials · VIISta Trident 实机照片','https://www.appliedmaterials.com/us/en/product-library/viista-trident.html'],
      ['Axcelis · Purion 扫束和双弯校正图','https://www.axcelis.com/wp-content/uploads/2019/03/IntroducingThePurionH_Vanderberg_FINAL.pdf#page=2'],
      ['Axcelis · 束角监测及法拉第杯剖面','https://www.axcelis.com/wp-content/uploads/2019/02/Axcelis_AnglePerformanceControl.pdf#page=2'],
      ['Axcelis · Purion H6 剂量监测','https://www.axcelis.com/wp-content/uploads/2026/11/Tkach_Purion-H6-Next-Generation-High-Current-Ion-Implanter.pdf#page=2'],
      ['Axcelis · 末端晶圆搬送和阀室参考图','https://www.axcelis.com/wp-content/uploads/2023/05/Father_of_Ion_Implantation.pdf#page=5'],
    ],
    steps:[
      {kind:'assembly',name:'合装离子源与引出极',detail:'灯丝盒、阴极与反射极装入弧腔，依次合上引出、抑制和接地极。',chapter:0,mode:'assemble',to:1,installs:['Source and extraction stack']},
      {kind:'assembly',name:'装分析极靴和解析缝',detail:'曲面极靴装到下磁轭，解析缝两片石墨挡块对向就位。',chapter:1,mode:'assemble',to:1,focus:[-1.02,1.88,.03],installs:['Curved analysis dipole','Resolving aperture frame']},
      {kind:'assembly',name:'装双弯校正磁铁',detail:'扫束磁极及两组反向磁极分别对齐束线，后段将发散束线变为平行。',chapter:2,mode:'assemble',to:1,focus:[1.30,1.88,.48],installs:['Magnetic scanner and corrector']},
      {kind:'assembly',name:'装承片台与收集杯',detail:'承片台装到双连杆扫描机构，两侧法拉第杯沿束线方向就位。',chapter:3,mode:'assemble',to:1,focus:[2.59,1.65,.45],installs:['Linear wafer stage','Negative-side Faraday cup','Positive-side Faraday cup']},
      {kind:'assembly',name:'装末端狭缝与托叉',detail:'装入末端狭缝阀，对准导向与承片台。叉臂可沿导向送片。',chapter:5,mode:'assemble',to:1,focus:[2.74,1.42,-.26],installs:['Implant terminal handling module']},
      {kind:'calibration',name:'解析缝束心对准',detail:'以两块石墨挡片的中点为基准，读取选中轨迹的横向与高度偏差。',chapter:1,mode:'run',from:.17,to:.42,metric:'束心偏差',unit:'模型单位',limit:.014,measure:selectedSlitError,fixture:'electrical',focus:[-.083,1.88,.45],fault:find=>{find('Resolving slit jaw').children[0].position.z+=.09;}},
      {kind:'calibration',name:'校准出射平行度',detail:'分别测量扫描两端离开校正磁铁后的方向，并与下游束管轴向比较。',chapter:2,mode:'run',from:.12,to:.60,metric:'最大出射角偏差',unit:'°',limit:.7,measure:parallelExitError,fixture:'optical',focus:[2.20,1.88,.45],fault:find=>{find('Scan limit').rotation.y+=.10;}},
      {kind:'calibration',name:'纵向束角与双狭缝',detail:'转动两个狭缝至校准位置，以两缝中心线作为纵向束角基准。',chapter:6,mode:'run',from:.17,to:.94,samples:[.84,.91,.94],metric:'纵向束角偏差',unit:'°',limit:1,measure:implantVerticalAngleError,fixture:'optical',toolTarget:'Implant vertical exit slit',focus:[2.61,1.65,.45],fault:find=>{find('Implant vertical exit slit').position.y+=.035;}},
      {kind:'test',name:'末端交接与退叉验收',detail:'分别在送片、落座和卸片检查同一晶圆，量取低位叉垫到片边以及晶圆到末端基准的偏差。',chapter:5,mode:'run',from:.04,to:.93,samples:[.28,.32,.49,.51,.68,.72],metric:'最大交接偏差',unit:'模型单位',limit:.012,measure:implantTransferError,fixture:'contact',toolTarget:'Implant handoff datum',focus:[2.74,1.42,-.26],fault:find=>{find('Implant fork edge pad').position.y+=.05;}},
      {kind:'test',name:'双侧法拉第杯收集校验',detail:'横扫两端，分别检查正侧和负侧束线实际落到两个杯的收集电极。',chapter:3,mode:'run',from:0,to:.125,samples:[0,.125],metric:'两杯最大收集极偏差',unit:'模型单位',limit:.012,measure:faradayCenterError,fixture:'electrical',toolTarget:'Positive side current sample',focus:[2.65,1.645,1.16],fault:find=>{find('Positive side current sample').parent.getObjectByName('Faraday collector electrode').position.z+=.07;}},
      {kind:'test',name:'见证片试扫与中性拦截',detail:'在三处同时检查下弯束流落在移动晶圆上、直行中性束碰到挡块的实际入口面。',chapter:4,mode:'run',from:0,to:.082,samples:[.052,.0625,.082],metric:'着靶与截停最大偏差',unit:'模型单位',limit:.01,measure:waferImpactError,fixture:'electrical',toolTarget:'Undeflected neutral catcher',focus:[2.63,1.66,.45],fault:find=>{find('Undeflected neutral catcher').position.x+=.06;}},
      {kind:'test',name:'九点模拟剂量验收',detail:'三条扫描带依次累积归一化剂量，对照片面实际着点和各点累计目标。',chapter:7,mode:'run',from:.06,to:.98,samples:[.40,.64,.92,.98],metric:'九点最大剂量偏差',unit:'%',limit:4,measure:doseProfileError,fixture:'electrical',toolTarget:'Implant dose profile',focus:[2.75,1.66,.45],fault:find=>{find('Implant dose profile').userData.lateralSlope=.38;}},
    ],
  },
};
