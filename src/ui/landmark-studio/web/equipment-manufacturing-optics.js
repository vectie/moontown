import {Raycaster, Vector3} from 'three';

const origin = (object) => object.getWorldPosition(new Vector3());
const face = (object, side) => object.localToWorld(new Vector3(0,side*.5,0));
const offset = (a,b) => Math.hypot(a.x-b.x,a.z-b.z);

function collectorResidual(find) {
  const rays = find('Collector rays to intermediate focus');
  const port = origin(find('EUV intermediate focus port'));
  if (!rays.visible) return Infinity;
  const reflected = rays.children.slice(0,-1).filter((_,index)=>index%2===1);
  return Math.max(...reflected.map(ray=>face(ray,1).distanceTo(port)));
}

function darkFieldResidual(find,order) {
  const cameraRay = find('Selected beam to camera');
  const zero = find('Zero-order ray to stop');
  const pupil = find('Dark-field pupil stop');
  const selected = find(order<0 ? 'Negative order transmitted':'Positive order transmitted');
  const opposite = order<0 ? 'Positive order transmitted':'Negative order transmitted';
  if (!cameraRay.visible || !selected.visible || find(opposite).visible) return Infinity;
  const beforeStop = face(zero,.93);
  const direction = face(zero,1).sub(beforeStop).normalize();
  pupil.updateWorldMatrix(true,false);
  if (!new Raycaster(beforeStop,direction,0,.12).intersectObject(pupil).length) return Infinity;
  return Math.max(face(selected.children[0],-1).distanceTo(origin(find('Dark-field pupil aperture datum'))),
    face(cameraRay,1).distanceTo(face(find('Dark-field camera entrance'),1)));
}

function witnessRegistration(find) {
  const {activeField} = find('EUV registration witness wafer').userData;
  const print = find(`EUV exposed witness field ${activeField}`);
  if (!print.visible) return Infinity;
  return Math.max(...[0,1,2].map(i=>offset(
    origin(find(`EUV witness field ${activeField} reference ${i}`)),
    origin(find(`EUV witness field ${activeField} image ${i}`)),
  )));
}

function referenceOverlay(find) {
  const {site,readings,pitch,bias} = find('Metrology reference grating detector').userData;
  if (site<0 || !readings) return Infinity;
  const reference = find(`Metrology reference site ${site}`);
  const [minus,plus] = readings;
  const q = 2*Math.PI/pitch;
  const fitted = Math.atan2((plus+minus)*Math.sin(q*bias),(plus-minus)*Math.cos(q*bias))/q;
  const targetError = offset(origin(reference),origin(find('Metrology reference exposure spot')));
  return Math.max(targetError,Math.abs(reference.userData.certified-fitted));
}

// Sequences are representative integration work. All thresholds use the model's own coordinates.
export const opticsManufacturing = {
  'LI-03': {
    references:[
      ['ASML · 洁净室整机装配与子系统鉴定','https://www.asml.com/en/company/stories/2020/inside-high-tech-manufacturing'],
      ['ASML · NXE 实机与双台量测、曝光','https://www.asml.com/en/products/euv-lithography-systems/twinscan-nxe-3600d'],
      ['ASML · 中间焦点相机示意','https://patents.google.com/patent/US8766212B2/en'],
      ['ASML · EUV 像面狭缝与光电探测图','https://euvlsymposium.lbl.gov/pdf/2006/pres/1ET04%20Groeneveld.pdf#page=5'],
      ['SEMATECH / ASML · 多标记掩模与曝光场定位','https://euvlsymposium.lbl.gov/pdf/2009/poster/P072_Ren_SEMATECH.pdf#page=2'],
      ['ASML · 真空装载锁、抽气与双闸','https://patents.google.com/patent/US20090148604A1/en'],
      ['ASML · 掩模转运和装载定位','https://patents.google.com/patent/US7278817B2/en'],
    ],
    steps:[
      {kind:'assembly',name:'落座长行程底座与双台',detail:'装配固定定子与两张短行程台，台面落位后再接入光学模块。',chapter:2,mode:'assemble',to:1,
        installs:['EUV dual wafer stage assembly']},
      {kind:'assembly',name:'接入锡滴光源模块',detail:'将集光镜、锡滴发生器和捕集器作为光源模块推入机架，与照明入口对接。',chapter:0,mode:'assemble',to:1,
        installs:['EUV source module assembly']},
      {kind:'assembly',name:'定位投影镜箱与掩模台',detail:'六面镜和反射掩模台随镜箱合装，保留照明口与晶圆面的标定视线。',chapter:1,mode:'assemble',to:1,
        installs:['EUV projection optics assembly']},
      {kind:'assembly',name:'安装双闸装载锁与抽气歧管',detail:'锁舱两侧分别接大气进片口和真空交接口。装上抽气歧管、前级泵和独立压差检测口。',chapter:3,mode:'assemble',to:1,
        installs:['EUV vacuum load-lock assembly']},
      {kind:'assembly',name:'固定掩模导轨和三点定位架',detail:'装掩模的上方导轨、输送爪与独立三点定位面，预留镜箱的投影通路。',chapter:5,mode:'assemble',to:1,
        installs:['EUV reticle cassette transfer assembly']},
      {kind:'calibration',name:'找准光源中间焦点',detail:'相机以出口环为基准，检测集光镜所有示意反射束汇聚的位置。',chapter:0,mode:'run',from:.30,to:.62,
        metric:'集光焦点偏差',unit:'场景单位',limit:.025,fixture:'optical',toolTarget:'EUV intermediate focus port',focus:[-.87,2.06,-.19],measure:collectorResidual,
        fault:find=>{find('EUV intermediate focus port').position.z+=.12;}},
      {kind:'calibration',name:'以狭缝标定投影像面',detail:'把晶圆台上的狭缝传感片送入已知掩模像的位置，读取投影光斑到传感面中心的偏差。',chapter:1,mode:'run',from:.31,to:.50,
        metric:'投影像面偏差',unit:'场景单位',limit:.020,fixture:'optical',toolTarget:'EUV transmission image sensor datum',focus:[-.05,1.39,-.42],measure:find=>{
          const beam = find('Six-mirror exposure path');
          const sensor = find('EUV transmission image sensor datum');
          return beam.visible && sensor.visible ? face(beam.children.at(-1),1).distanceTo(origin(sensor)):Infinity;
        },fault:find=>{find('EUV transmission image sensor datum').position.z+=.12;}},
      {kind:'test',name:'抽气与双闸联锁',detail:'在开内闸及送片过程中分别读压差，并核对外闸始终封闭。任一时刻超限会阻止送片。',chapter:3,mode:'run',from:.01,to:.66,
        samples:[.17,.38,.66],metric:'送片最大归一化压差',unit:'模拟比例',limit:.012,fixture:'vacuum',toolTarget:'EUV load-lock pressure transducer',
        measure:find=>{
          const outer = find('EUV atmospheric slit valve');
          const inner = find('EUV wafer transfer slit valve');
          const delta = find('EUV load-lock pressure transducer').userData.pressureDelta;
          if (outer.position.y>-.240 || (delta<=.012 && inner.position.y<.150)) return 1;
          return delta;
        },fault:find=>{find('EUV load-lock pressure transducer').userData.leak=.09;}},
      {kind:'test',name:'真空转运与吸盘落片',detail:'闸门打开后送参考片，顶针接片并降至陶瓷吸盘，最后收叉并关闭闸门。',chapter:3,mode:'run',from:.08,to:.99,
        metric:'吸盘落片偏差',unit:'场景单位',limit:.015,fixture:'mechanical',toolTarget:'Measurement wafer stage ceramic chuck',measure:find=>{
          const sample = find('Measurement wafer stage wafer');
          const chuck = find('Measurement wafer stage ceramic chuck');
          return origin(sample).distanceTo(chuck.localToWorld(new Vector3(0,0,.054)));
        },fault:find=>{find('Measurement wafer stage ceramic chuck').position.z+=.10;}},
      {kind:'test',name:'交换双台并复核停位',detail:'两台沿分开的轨迹互换，把两台的中心分别与对侧定子的实体停位标记比较。',chapter:2,mode:'run',from:.40,to:.90,
        metric:'双台最大停位偏差',unit:'场景单位',limit:.020,fixture:'mechanical',toolTarget:'EUV measurement home datum',measure:find=>Math.max(
          offset(origin(find('Projection wafer stage')),origin(find('EUV measurement home datum'))),
          offset(origin(find('Measurement wafer stage')),origin(find('EUV exposure home datum')))),
        fault:find=>{find('EUV measurement home datum').position.z+=.12;}},
      {kind:'test',name:'掩模转运与三点落位',detail:'同一反射掩模先由载车送入，再落到三个定位面。分别核对运输和离车后的定位误差。',chapter:5,mode:'run',from:.04,to:.96,
        samples:[.42,.96],metric:'掩模最大落位误差',unit:'场景单位',limit:.016,fixture:'mechanical',toolTarget:'EUV mask stage docking datum',
        measure:(find,{phase})=>{
          const mask = find('Reflective reticle stage');
          const moving = phase<.71;
          const datum = find(moving?'EUV shuttle reticle pickup datum':'EUV mask stage docking datum');
          if (moving !== (mask.parent===datum)) return Infinity;
          return origin(mask).distanceTo(origin(datum));
        },fault:find=>{find('EUV mask stage docking datum').position.z+=.075;}},
      {kind:'test',name:'四视场见证片配准',detail:'对四个独立曝光位置逐场比较三枚见证片刻线与模拟掩模印迹。局部偏差会拦下整机。',chapter:4,mode:'run',from:.12,to:.913,
        samples:[.18,.425,.669,.913],metric:'四视场最大配准偏差',unit:'场景单位',limit:.016,fixture:'optical',toolTarget:'EUV registration witness wafer',
        measure:witnessRegistration,fault:find=>{find('EUV witness registration field 2').position.x+=.08;}},
    ],
  },
  'IN-05': {
    references:[
      ['ASML · YieldStar 1385 实机与后刻蚀套刻量测','https://www.asml.com/en/products/metrology-and-inspection-systems/yieldstar-1385'],
      ['ASML · 晶圆量测的衍射原理','https://www.asml.com/technology/lithography-principles/measuring-accuracy'],
      ['ASML · 光阑与标定基板附图','https://patents.google.com/patent/US7557934B2/en'],
      ['ASML · 焦点漂移标定与衍射光路','https://patents.google.com/patent/US20190056673A1/en'],
      ['ASML · 已知偏置光栅与套刻恢复','https://patents.google.com/patent/WO2018215177A1/en'],
    ],
    steps:[
      {kind:'assembly',name:'装隔振台与交叉滚子双轴',detail:'把气动隔振平台、固定标尺和随滑台走的读头合装。',chapter:0,mode:'assemble',to:1,
        installs:['Metrology isolated motion assembly']},
      {kind:'assembly',name:'装狭缝光源与对焦接收器',detail:'将投光与接收两侧的镜组、狭缝和探测器入座，保持上方量测物镜的通路。',chapter:1,mode:'assemble',to:1,
        installs:['Metrology autofocus head assembly']},
      {kind:'assembly',name:'装暗场孔径和成像支路',detail:'将选择两侧一级衍射光的光阑装入瞳面，确认旁轴相机与折转镜口对接。',chapter:2,mode:'assemble',to:1,
        installs:['Metrology dark-field optics assembly']},
      {kind:'assembly',name:'落座真空预对准器',detail:'固定双轴卡盘与缺口读头，校核从装片口到预对准卡盘的净空。',chapter:4,mode:'assemble',to:1,
        installs:['Metrology wafer prealigner assembly']},
      {kind:'assembly',name:'装对准片转运摆臂',detail:'把摆臂基座接入机械导轨。预对准完成后由摆臂将参考片送进量测台。',chapter:3,mode:'assemble',to:1,
        installs:['Metrology transfer arm assembly']},
      {kind:'calibration',name:'标尺回零与读头对位',detail:'滑台完成回程后，比较两个读头与各自固定标尺索引的平面偏差。',chapter:0,mode:'run',from:.77,to:1,
        metric:'双轴读头回零偏差',unit:'场景单位',limit:.015,fixture:'mechanical',toolTarget:'Inspection X encoder readhead',measure:find=>Math.max(...['X','Z'].map(axis=>
          offset(origin(find('Inspection '+axis+' encoder readhead')),origin(find('Inspection '+axis+' encoder index'))))),
        fault:find=>{find('Inspection X encoder index').position.x+=.10;}},
      {kind:'calibration',name:'以参考晶圆修正对焦零点',detail:'参考片先保持离焦，压电台按狭缝反射偏移回调高度，直至像落在接收器刻线中心。',chapter:1,mode:'run',from:.23,to:.75,
        metric:'接收器像面残差',unit:'场景单位',limit:.010,fixture:'optical',toolTarget:'Inspection detector center datum',focus:[.91,2.27,.34],measure:find=>{
          const image = find('Inspection detector slit image');
          return image.visible ? origin(image).distanceTo(origin(find('Inspection detector center datum'))):Infinity;
        },fault:find=>{find('Inspection detector center datum').position.x+=.08;}},
      {kind:'test',name:'缺口参考片预对准和交接',detail:'从缺口检测一路追踪同一实体参考片。落到量测台后，对照吸盘上的独立接片基准。',chapter:5,mode:'run',from:.04,to:.77,
        metric:'已对准参考片落位误差',unit:'场景单位',limit:.016,fixture:'mechanical',toolTarget:'Metrology post-alignment seating datum',
        measure:find=>{
          const wafer = find('Prealigner wafer with cut notch');
          const seat = find('Metrology post-alignment seating datum');
          return wafer.parent===seat.parent ? origin(wafer).distanceTo(origin(seat)):Infinity;
        },fault:find=>{find('Metrology post-alignment seating datum').position.z+=.085;}},
      {kind:'test',name:'验收负一级衍射',detail:'选择负级通道，检查零级光是否被挡光片截住，并确认光斑进入相机。',chapter:2,mode:'run',from:.13,to:.31,
        metric:'负级光轴偏差',unit:'场景单位',limit:.018,fixture:'optical',toolTarget:'Dark-field camera entrance',measure:find=>darkFieldResidual(find,-1),
        fault:find=>{find('Negative order transmitted').position.z+=.10;}},
      {kind:'test',name:'切换并验收正一级衍射',detail:'旋转偏心孔切换至正级通道，比较选中光束与相机入口，继续屏蔽中心零级。',chapter:2,mode:'run',from:.31,to:.81,
        metric:'正级光轴偏差',unit:'场景单位',limit:.018,fixture:'optical',toolTarget:'Dark-field camera entrance',measure:find=>darkFieldResidual(find,1),
        fault:find=>{find('Positive order transmitted').position.z+=.10;}},
      {kind:'test',name:'三点套刻量测值复核',detail:'把同一参考片的三个位置送入光斑，以正负偏置光栅的模拟探测值恢复套刻偏差，和各点参考值比较。',chapter:5,mode:'run',from:.79,to:.968,
        samples:[.807,.884,.968],metric:'三点套刻恢复最大残差',unit:'场景单位',limit:.0035,fixture:'optical',toolTarget:'Metrology reference grating detector',
        measure:referenceOverlay,fault:find=>{
          for (const bias of [0,1]) find(`Metrology grating 1 ${bias}`).position.x+=.009;
        }},
    ],
  },
  'TE-06': {
    references:[
      ['TEL · Prexa 实机、温控与探针痕迹检查','https://www.tel.com/product/prexa.html'],
      ['TEL · 图 3–8，参考面、测力台和上视对准相机','https://patents.google.com/patent/JP2019110259A/en'],
      ['Advantest · 测试头与探针台实机装配','https://www3.advantest.com/documents/11348/146007/pdf-direct-probe-solution-overview.pdf/147c9a9b-d96d-41eb-aae0-90f7aba2519e#page=1'],
      ['Advantest · 测试头触点与信号路径附图','https://patents.google.com/patent/US12467970B2/en'],
      ['Keysight · 低阻探针四线接法和端子图','https://www.keysight.com/us/en/assets/9018-04582/reference-guides/9018-04582.pdf#page=18'],
      ['MPI · 多点 RTD 温度标定片实物与原理','https://www.mpi-corporation.com/wp-content/uploads/ASTPDF/MPI-Temperature-Calibration-Wafer-Data-Sheet.pdf#page=1'],
    ],
    steps:[
      {kind:'assembly',name:'装 XY 滑台与温控吸盘',detail:'依次落座两条水平轴和 Z 轴吸盘，再接吸盘底板的供回管。',chapter:0,mode:'assemble',to:1,
        installs:['Prober positioning table assembly']},
      {kind:'assembly',name:'落座双导板探针卡',detail:'两片导板给每根探针导向。安装后检查针卡仍可卸换。',chapter:1,mode:'assemble',to:1,
        installs:['Prober guided probe card assembly']},
      {kind:'assembly',name:'装测试头导向与凸轮锁扣',detail:'测试头沿导向销下落，固定凸轮与从动件，确认弹簧触点面。',chapter:2,mode:'assemble',to:1,
        installs:['Prober ATE docking assembly']},
      {kind:'calibration',name:'测力台遍历四角针尖',detail:'共用一块测力基准，移到四角针位逐次升到接触。验收取四个针尖对基准的最大偏差。',chapter:5,mode:'run',from:.06,to:.72,
        samples:[.12,.32,.52,.72],metric:'四角针尖高度最大偏差',unit:'场景单位',limit:.007,fixture:'contact',toolTarget:'Probe height force sensor',focus:[.28,1.51,.52],
        measure:find=>{
          const surface = find('Probe height force sensor');
          const tip = face(find(`Vertical probe tip ${surface.userData.activeTip}`),-1);
          const datum = face(surface,1);
          return offset(tip,datum)<=.008 ? Math.abs(tip.y-datum.y):Infinity;
        },fault:find=>{find('Vertical probe tip 9').userData.heightError=.035;}},
      {kind:'calibration',name:'切换上视相机校正针尖坐标',detail:'换到上视相机，用已测针高换算工作距离，比较参考针尖与相机焦位。',chapter:4,mode:'run',from:.43,to:.84,
        metric:'相机针尖对位偏差',unit:'场景单位',limit:.008,fixture:'optical',toolTarget:'Probe upward camera focal reference',focus:[.28,1.52,.52],
        measure:find=>face(find('Vertical probe tip 7'),-1).distanceTo(origin(find('Probe upward camera focal reference'))),
        fault:find=>{find('Probe upward camera focal reference').parent.position.x+=.075;}},
      {kind:'test',name:'以参考片验收 FOUP 上料',detail:'开门后夹叉接出同一片晶圆；晶圆交到吸盘后，叉退出不带走晶圆。',chapter:3,mode:'run',from:.27,to:.99,
        metric:'吸盘落片偏差',unit:'场景单位',limit:.016,fixture:'mechanical',toolTarget:'Prober ceramic chuck',
        measure:find=>face(find('Tracked FOUP slot wafer').children[0],-1).distanceTo(face(find('Prober ceramic chuck'),1)),
        fault:find=>{find('Prober ceramic chuck').position.z+=.10;}},
      {kind:'test',name:'参考焊盘压接与回路测试',detail:'凸轮拉紧测试头、探针压到参考焊盘后，再检查信号是否到达实际针尖接触位置。',chapter:2,mode:'run',from:.22,to:.628,
        metric:'针尖到信号终点偏差',unit:'场景单位',limit:.008,fixture:'electrical',toolTarget:'Vertical probe tip 7',focus:[.28,1.65,.48],measure:find=>{
          const signal = find('Docked probe test signal');
          return signal.visible ? origin(signal).distanceTo(face(find('Vertical probe tip 7'),-1)):Infinity;
        },fault:find=>{find('Aligned probe die').parent.getObjectsByProperty('name','Aligned wafer contact pad')[7].position.z+=.075;}},
      {kind:'test',name:'四线独立核验接触电阻',detail:'两根供电针与两根测压针落在见证片上。以两个模型电流档分别计算扣除引线后的双触点损耗。',chapter:6,mode:'run',from:.20,to:.76,
        samples:[.61,.76],metric:'双触点最大残余电阻',unit:'Ω（模拟）',limit:.050,fixture:'electrical',toolTarget:'Prober Kelvin witness coupon',
        measure:find=>{
          const {current,sourceVolts,senseVolts,leadOhms} = find('Prober Kelvin witness coupon').userData;
          return current>0 ? (sourceVolts-senseVolts)/current-leadOhms:Infinity;
        },fault:find=>{find('Prober Kelvin landing pad 9').userData.oxideOhms=.20;}},
      {kind:'test',name:'恒温吸盘五点温度核验',detail:'独立测温参考片坐在吸盘上。恒温阶段两次读取中心和四个周边传感器，和模型设定值逐点比较。',chapter:7,mode:'run',from:.16,to:.96,
        samples:[.87,.96],metric:'恒温段五点最大温度偏差',unit:'°C（模拟）',limit:.75,fixture:'thermal',toolTarget:'Prober thermal witness logger',
        measure:find=>{
          const {setpoint} = find('Prober thermal witness logger').userData;
          return Math.max(...[0,1,2,3,4].map(i=>Math.abs(find(`Prober witness temperature sensor ${i}`).userData.temperature-setpoint)));
        },fault:find=>{find('Prober witness temperature sensor 3').userData.sensorBias+=5;}},
    ],
  },
};
