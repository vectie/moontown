import * as THREE from 'three';

const point = (x=0,y=0,z=0) => new THREE.Vector3(x,y,z);
const position = object => object.getWorldPosition(point());
const horizontalGap = (a,b) => Math.hypot(a.x-b.x,a.z-b.z);

function bladeHeightError(find) {
  return Math.max(...[-1,1].map(side=>{
    const suffix = side<0?'':' right';
    const emitter = find('Blade setup emitter path'+suffix);
    const receiver = find('Blade setup receiver path'+suffix);
    if (!emitter.visible) return Infinity;
    const sensorAxis = position(emitter).lerp(position(receiver),.5);
    const rim = find('Dicing cutting rim '+side);
    const radius = Math.max(...rim.geometry.parameters.points.map(({x})=>x));
    const edge = rim.localToWorld(point(radius));
    return edge.distanceTo(sensorAxis);
  }));
}

function ejectorError(find) {
  const cap = find('Vacuum ejector cap with real bores');
  const tape = find('Flexible dicing tape');
  const tapeHeight = tape.localToWorld(point(0,tape.geometry.attributes.position.getY(0),0)).y;
  return Math.max(...[-.041,.041].flatMap(x=>[-.041,.041].map((z,i)=>{
    const pin = find('Tape ejector pin '+((x>0?2:0)+i));
    const tip = pin.localToWorld(point(0,.5,0));
    const bore = cap.localToWorld(point(x,-z,.036));
    return Math.max(horizontalGap(tip,bore),Math.abs(tip.y-tapeHeight));
  })));
}

function bladeOffsets(find) {
  return [-1,1].map(side=>{
    const rim=find('Dicing cutting rim '+side);
    const nominal=Math.max(...rim.geometry.parameters.points.map(({x})=>x));
    return nominal*rim.scale.x-.36;
  });
}

function kerfError(find,{prior}={}) {
  const offsets=prior?.get('双刀非接触测高')?.adjustment;
  const kerfs = [-1,1].map(side=>{
    const kerf = find('Dicing kerf witness '+side);
    if (!kerf.visible) return Infinity;
    const applied=find('Dicing cutting rim '+side).userData.appliedZeroOffset;
    if(offsets&&(!Number.isFinite(applied)||Math.abs(offsets[side<0?0:1]-applied)>1e-7))return Infinity;
    const street = find('Dicing coupon street '+side);
    const start = street.localToWorld(point(0,0,-.5));
    const end = street.localToWorld(point(0,0,.5));
    const cutStart = kerf.localToWorld(point(0,0,-.5));
    const cutEnd = kerf.localToWorld(point(0,0,.5));
    return Math.max(Math.abs(start.x-cutStart.x), cutStart.z-start.z, end.z-cutEnd.z);
  });
  return Math.max(...kerfs);
}

function grooveError(find) {
  const optics=find('PK-11 groove profiler head');
  const {activeSide,activeSection}=optics.userData;
  const key=activeSide+' '+activeSection;
  const rim=find('PK-11 cut section '+key);
  if(horizontalGap(position(optics),position(rim))>.008)return Infinity;
  const left=find('PK-11 groove wall '+key+' -1');
  const right=find('PK-11 groove wall '+key+' 1');
  const floor=find('PK-11 groove floor '+key);
  const chip=find('PK-11 chip boundary '+key);
  const width=position(left).distanceTo(position(right));
  const depth=position(rim).y-position(floor).y;
  const edgeLoss=position(chip).distanceTo(position(right));
  return Math.max(Math.abs(width-.036),Math.abs(depth-.011),Math.max(0,edgeLoss-.004));
}

function transferError(find,{phase=.66}={}) {
  const die=find('Tracked picked bare die');
  const mate=position(find('PK-11 reference die aperture'));
  const frame=find('PK-11 film-frame transfer datum');
  const grip=find('PK-11 frame gripper');
  const seating=phase<.66?0:find('Dicing film-frame carrier').localToWorld(point(0,.306,0))
    .distanceTo(position(find('PK-11 frame receiver socket')));
  const gripContacts=[-1,1].map(side=>find('PK-11 grip shoe '+side).localToWorld(point(0,-.5,0))
    .distanceTo(find('PK-11 frame handling lug '+side).localToWorld(point(0,.5,0))));
  return Math.max(die.localToWorld(point(0,-.5,0)).distanceTo(mate),position(frame).distanceTo(position(grip)),seating,...gripContacts);
}

function placementError(find) {
  const die=find('Tracked picked bare die');
  const pad=find('Die attach witness pad');
  return Math.max(die.localToWorld(point(0,-.5,0)).distanceTo(pad.localToWorld(point(0,.5,0))),
    ...[0,1].map(index=>horizontalGap(position(find('PK-11 die corner '+index)),position(find('PK-11 placement fiducial '+index)))));
}

function ballSurface(specimen,index) {
  const balls = specimen.getObjectByName('BGA solder ball array');
  const transform = new THREE.Matrix4();
  balls.getMatrixAt(index,transform);
  const radius = balls.geometry.parameters.radius;
  return balls.localToWorld(point(0,-radius,0).applyMatrix4(transform));
}

function referenceResistanceError(find) {
  const {sample,contact}=find('FT-12 Kelvin reference load board').userData;
  if(!contact)return Infinity;
  const specimen=find('Tracked BGA '+sample);
  const contacts=[0,3,12,15].map(index=>{
    const tip=find(index===15?'FT-12 reference pogo tip':'FT-12 Kelvin pogo '+index);
    return tip.localToWorld(point(0,.5,0)).distanceTo(ballSurface(specimen,index));
  });
  if(contacts.some(gap=>gap>.003))return Infinity;
  const source=find('FT-12 Kelvin force source');
  const sense=find('FT-12 Kelvin sense amplifier');
  const reference=find('FT-12 reference resistor '+sample).userData.ohms;
  const current=source.userData.current;
  const leadResistance=.7;
  const driveVoltage=Math.min(.66,current*(reference+leadResistance));
  const totalCurrent=driveVoltage/(reference+leadResistance);
  const sensedVoltage=sense.userData.gain*totalCurrent*reference;
  return Math.abs(sensedVoltage/current-[10,47][sample-1]);
}

function thermalError(find) {
  const {sample,contact}=find('FT-12 Kelvin reference load board').userData;
  if(!contact)return Infinity;
  const sensor=find('FT-12 RTD sensor');
  const specimen=find('Tracked BGA '+sample);
  const at=specimen.worldToLocal(position(sensor));
  if(Math.abs(at.x)>.084||Math.abs(at.z)>.084||Math.abs(at.y-.028)>.004)return Infinity;
  const rtdError=Math.abs(sensor.userData.temperatureC-[36,54][sample-1]);
  return rtdError;
}

function forceError(find) {
  if(!find('FT-12 Kelvin reference load board').userData.contact)return Infinity;
  const cell=find('FT-12 contact force bridge');
  const plate=find('FT-12 press force witness plate');
  const spring=find('BGA witness spring');
  const stroke=.098*(1-spring.scale.y);
  const strainDeflection=.018-plate.position.y;
  const stackForce=4*18*stroke;
  const loadReading=4*18*strainDeflection/.24+cell.userData.offsetN;
  return Math.max(Math.abs(stackForce-2.52),Math.abs(stackForce-loadReading));
}

function visionError(find) {
  const specimen = find('Tracked BGA 1');
  const first = find('FT-12 fiducial -1');
  const last = find('FT-12 fiducial 1');
  if (!first.parent.visible) return Infinity;
  return Math.max(ballSurface(specimen,0).distanceTo(position(first)),ballSurface(specimen,15).distanceTo(position(last)));
}

function continuityError(find) {
  const pulse = find('FT-12 BGA test pulse');
  if (!pulse.visible || !find('FT-12 instrument coolant tracer').visible) return Infinity;
  const ball = ballSurface(find('Tracked BGA 1'),15);
  const pogo = find('FT-12 reference pogo tip').localToWorld(point(0,.5,0));
  return Math.max(ball.distanceTo(pogo),ball.distanceTo(position(pulse)),...['supply','return'].map(side=>
    position(find('FT-12 rack '+side)).distanceTo(position(find('FT-12 card '+side)))));
}

function referenceGain(find) {
  return find('FT-12 reference resistor 2').userData.ohms*find('FT-12 Kelvin sense amplifier').userData.gain/47;
}

function sortingErrors(find,{prior}={}) {
  const gain=prior?.get('两颗参考件四线校验')?.adjustment;
  return [['pass','合格盘'],['review','复核盘']].filter(([result,tray],index)=>{
    const specimen = find('Tracked BGA '+(index+1));
    return specimen.userData.testResult!==result || (gain!==undefined&&(!Number.isFinite(specimen.userData.appliedReferenceGain)||
      Math.abs(gain-specimen.userData.appliedReferenceGain)>1e-7))
      || horizontalGap(position(specimen),position(find(tray)))>.01;
  }).length;
}

export const packageManufacturing = {
  'PK-11': {
    references: [
      ['DISCO · DFD6363 实机、对向双主轴与切槽检查','https://www.disco.co.jp/eg/products/dicer/dfd6363.html'],
      ['DISCO · 6000 系列刀片安装、非接触测高与试切','https://www-hq.disco.co.jp/eg/training/course/doc/dicing/DFD6560_OP.pdf#page=4'],
      ['DISCO · 刀刃对射传感器剖图','https://patents.google.com/patent/US6552811B2/en'],
      ['DISCO · DFD6363 三维轮廓仪','https://www.disco.co.jp/eg/news/corp/2023_3d_profiler.html'],
      ['DISCO · 切槽与崩边抽样检查','https://www.disco.co.jp/eg/support/manual_dl/shopping/sample/UD0WVEAK00A__.PDF#page=11'],
      ['ASMPT · AD830Plus 贴片设备实机','https://semi.asmpt.com/en/products/opto-photonics/die-bonding/da/ad830plus/'],
      ['ASM · 顶针测高与帽孔示意图','https://patents.google.com/patent/US20210354355A1/en'],
      ['ASM · 吸嘴、视觉和落片反馈图','https://patents.google.com/patent/US8651159B2/en'],
    ],
    steps: [
      {kind:'assembly',name:'走台与真空盘',detail:'先装旋转接头与气密盖，再就位多孔陶瓷盘和夹框。',chapter:0,mode:'assemble',to:1,focus:[-1.96,1.13,.35],
        installs:['Dicing stationary vacuum shaft','Dicing rotary bearing cage','Dicing theta rotor']},
      {kind:'assembly',name:'装入相向主轴',detail:'两侧气浮主轴沿轴心进入定子。刀片、法兰和冷却喷口随各自的主轴就位。',chapter:1,mode:'assemble',to:1,focus:[-1.96,1.65,-.14],
        installs:['Dicing opposed spindle -1','Dicing opposed spindle 1']},
      {kind:'assembly',name:'装顶针与吸嘴',detail:'贴装工位装入帽孔定位的顶针和真空吸嘴，再放入参考裸晶。',chapter:3,mode:'assemble',to:1,focus:[1.74,1.35,.60],
        installs:['Tape underside ejector','旋转吸嘴臂']},
      {kind:'assembly',name:'装贴膜框转运桥',detail:'把夹具滑车装上横轨，检查垂直伸缩轴与下游接框座。',chapter:4,mode:'assemble',to:1,focus:[-.54,2.13,.50],
        installs:['PK-11 film-frame transfer bridge'],toolTarget:'PK-11 bridge carriage'},
      {kind:'calibration',name:'双刀非接触测高',detail:'走台把对射传感器送到两片刀下。以刀刃刚进入光束的位置建立两侧高度基准。',chapter:1,mode:'run',from:.07,to:.134,
        metric:'双刀最大测高偏差',unit:'模型单位',limit:.006,measure:bladeHeightError,calibration:bladeOffsets,
        fixture:'optical',focus:[-1.96,1.32,0],toolTarget:'Non-contact blade tip setup -1',
        fault:find=>{find('Non-contact blade tip setup 1').position.y+=.06;}},
      {kind:'calibration',name:'顶针帽孔与高度',detail:'顶针穿过帽孔顶起膜面。检查四针与各自孔轴以及膜面基准的偏差。',chapter:3,mode:'run',from:.015,to:.16,
        metric:'针尖最大偏差',unit:'模型单位',limit:.004,measure:ejectorError,fixture:'mechanical',focus:[1.38,1.11,.63],toolTarget:'Vacuum ejector cap with real bores',
        fault:find=>{find('Tape ejector pin 0').position.x+=.028;}},
      {kind:'test',name:'见证晶圆湿切',detail:'先应用双刀 Z 基准，再转刀预润湿。两条试切线均与见证切割道重合后才放行。',chapter:1,mode:'run',from:.30,to:.94,
        metric:'切槽最大偏离或缺口',unit:'模型单位',limit:.026,measure:kerfError,fixture:'fluid',focus:[-1.96,1.18,.10],
        fault:find=>{find('Dicing coupon street -1').position.x+=.065;}},
      {kind:'test',name:'切槽宽度、深度与崩边',detail:'轮廓仪依次对准两槽各三个截面。按模型阈值检查开口、槽底和边缘崩口。',chapter:5,mode:'run',from:.02,to:.90,samples:[.10,.25,.40,.60,.75,.90],
        metric:'截面最大偏差',unit:'模型单位',limit:.006,measure:grooveError,fixture:'optical',focus:[-1.96,1.71,.46],toolTarget:'PK-11 groove profiler head',
        fault:find=>{find('PK-11 chip boundary -1 1').position.x+=.025;}},
      {kind:'test',name:'同框转运和接框',detail:'同一贴膜框随夹具离开走台。参考裸片留在实际膜框上，直到同一个框落入贴装接框座。',chapter:4,mode:'run',from:0,to:.66,samples:[.21,.45,.66],
        metric:'夹具、贴膜框与接框座最大偏差',unit:'模型单位',limit:.006,measure:transferError,fixture:'mechanical',focus:[-.48,1.79,.56],toolTarget:'PK-11 frame gripper',
        fault:find=>{find('PK-11 frame receiver socket').position.x+=.045;}},
      {kind:'test',name:'同颗裸晶落片与转角',detail:'从同一个膜框取参考裸晶并落到基板。用底面接触和两个角基准核验平移与转角。',chapter:4,mode:'run',from:.66,to:.99,samples:[.955,.99],
        metric:'落片接触与角基准最大偏差',unit:'模型单位',limit:.006,measure:placementError,fixture:'contact',focus:[2.05,1.29,.55],toolTarget:'Die attach witness pad',
        fault:find=>{find('真空吸针').userData.angularBias=.32;}},
    ],
  },
  'FT-12': {
    references: [
      ['Advantest · M4871 实机、视觉对准与温控资料','https://www3.advantest.com/documents/11348/146262/pdf_datasheet_M4871_8.5x11.pdf/de6ee0b4-cc6e-a8ca-4d2c-0442b885877f#page=1'],
      ['Advantest · V93000 平台与仪器卡实机','https://www.advantest.com/en/products/semiconductor-test-system/soc/v93000/'],
      ['Advantest · V93000 维护、诊断与校准课程','https://www.advantest.com/en/customer-services/customer-training/onsite-training-na/maintenance-training/v93000/'],
      ['Advantest · 参考靶、相机与插座校准图','https://patents.google.com/patent/US8294759B2/en'],
      ['Advantest · 焊球和插座中心对位图','https://patents.google.com/patent/US9316686B2/en'],
      ['Advantest · 触针至负载板的校准示意图','https://www3.advantest.com/documents/11348/d0bf6389-2381-4930-9281-0069c1ea2b86#page=5'],
      ['Advantest · Kelvin 测量的独立激励与采样','https://www.advantest.com/en/news/2018/20180502.html'],
      ['Advantest · 参考电阻测量与自校准','https://www3.advantest.com/documents/11348/87c46e1e-af46-4d55-8c7f-0e2a3968a65e#page=1'],
      ['测试分选机 · 温度传感器、压头和插座附图','https://patents.google.com/patent/US11307248B2/en'],
      ['NEC · BGA 插座对位与接触载荷检测附图','https://patents.google.com/patent/US6445201B1/en'],
    ],
    steps: [
      {kind:'assembly',name:'安装料盘升降与挡爪',detail:'料仓和升降台就位，四个挡爪承接上层托盘，下层托盘沿滚轮送出。',chapter:0,mode:'assemble',to:1,focus:[-.15,1.36,.55],
        installs:['Input tray singulator','Infeed rollers']},
      {kind:'assembly',name:'安装温控压头和插座',detail:'把弹簧触针插座、铜热靴、陶瓷加热片和冷却盖装在同一接触轴线上。',chapter:2,mode:'assemble',to:1,focus:[1.16,1.59,-.66],
        installs:['温控插座']},
      {kind:'assembly',name:'插入仪器卡并锁紧',detail:'卡盒沿导轨与背板对接。先锁紧卡盒及供回液快接，再允许冷却液进入。',chapter:3,mode:'assemble',to:1,focus:[-2.33,1.69,-.26],
        installs:['FT-12 automatic test instrument rack']},
      {kind:'calibration',name:'仰视焊球对位',detail:'取放头携带校准样件通过仰视镜头。用两个角部焊球与靶标校正平移和旋转。',chapter:4,mode:'run',from:0,to:.93,
        metric:'双靶标最大偏差',unit:'模型单位',limit:.004,measure:visionError,fixture:'optical',focus:[.56,1.31,-.39],toolTarget:'FT-12 upward alignment camera',
        fault:find=>{find('FT-12 package alignment reticle').position.x+=.065;}},
      {kind:'calibration',name:'压头与样件接触零点',detail:'热靴接触样件上表面时建立压接零点。检查热靴和样件是否同步压下。',chapter:2,mode:'run',from:.08,to:.55,
        metric:'热靴接触偏差',unit:'模型单位',limit:.004,fixture:'contact',focus:[1.16,1.57,-.64],toolTarget:'Thermal contact shoe',
        measure:find=>find('Thermal contact shoe').children[0].localToWorld(point(0,-.5,0)).distanceTo(find('Tracked BGA 1').localToWorld(point(0,.028,0))),
        fault:find=>{find('Thermal contact shoe').position.z+=.060;}},
      {kind:'calibration',name:'两颗参考件四线校验',detail:'四个触头把电流和电压分开接入两颗标准电阻。以模拟读数计算电阻误差。',chapter:5,mode:'run',from:0,to:.885,samples:[.35,.385,.85,.885],
        metric:'参考电阻最大偏差',unit:'Ω（模拟）',limit:.30,measure:referenceResistanceError,calibration:referenceGain,
        fixture:'electrical',focus:[1.16,1.46,-.66],toolTarget:'FT-12 Kelvin reference load board',
        fault:find=>{find('FT-12 Kelvin sense amplifier').userData.gain+=.075;}},
      {kind:'test',name:'冷却互锁与回路联试',detail:'供回液快接到位，弹簧触点压住参考焊球，才允许测试信号经背板抵达被测件。',chapter:3,mode:'run',from:.27,to:.663,
        metric:'快接与电触点最大偏差',unit:'模型单位',limit:.004,measure:continuityError,fixture:'electrical',focus:[-.67,1.56,-.51],toolTarget:'FT-12 card supply',
        fault:find=>{find('FT-12 card supply').position.y+=.055;}},
      {kind:'test',name:'压接载荷抽检',detail:'参考件压接时，同时读取四只见证弹簧行程和独立载荷桥，核对模型中的总压接力。',chapter:5,mode:'run',from:0,to:.885,samples:[.35,.385,.85,.885],
        metric:'弹簧行程与独立载荷桥最大偏差',unit:'N（模拟）',limit:.24,measure:forceError,fixture:'contact',focus:[1.16,1.56,-.57],toolTarget:'FT-12 press force witness plate',
        fault:find=>{find('FT-12 contact force bridge').userData.offsetN+=.55;}},
      {kind:'test',name:'双温保温回读',detail:'热靴在两个模拟温度台阶分别压紧参考件。保温时分两次读取接触面温度。',chapter:5,mode:'run',from:0,to:.885,samples:[.365,.385,.865,.885],
        metric:'RTD 最大温差',unit:'°C（模拟）',limit:.45,measure:thermalError,fixture:'thermal',focus:[1.16,1.60,-.66],toolTarget:'FT-12 RTD sensor',
        fault:find=>{find('FT-12 RTD sensor').userData.offsetC+=1.80;}},
      {kind:'test',name:'双参考件分盘验收',detail:'按四线参考增益校正回测，再检查两颗已知样件是否实际落入各自指定料盘。',chapter:1,mode:'run',from:0,to:.99,
        metric:'错盘数',unit:'件',limit:0,measure:sortingErrors,fixture:'mechanical',focus:[1.05,1.48,.48],
        fault:find=>{find('Tracked BGA 1').userData.simulatedReturn=.17;}},
    ],
  },
};
