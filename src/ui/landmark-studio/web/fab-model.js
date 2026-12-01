import * as THREE from 'three';
import {buildFacilities} from './fab-facilities.js';
import {buildNxeAssemblies} from './fab-nxe-assemblies.js?v=3';
import {buildProcessAssemblies} from './fab-process-assemblies.js?v=2';

export const stations = [
  {id:'ST-01', name:'晶圆入库', x:-4.2, z:20, color:0x337e91, steps:[
    ['接收','搬运机将密封晶圆盒交给入库台。叉台从下方托起晶圆盒。'], ['提升','升降台沿双导轨到达目标货位的高度。'], ['暂存','伸缩叉把晶圆盒送上货架，放下后收回。'],
  ]},
  {id:'DP-02', name:'薄膜沉积', x:-4.2, z:4, color:0x508eb0, steps:[
    ['进片','晶圆经隔离阀进入多工位反应腔。'], ['沉积','晶圆在共用腔体内逐工位转位，分布板把气体送至承片台上方。'], ['出片','晶圆通过传片口返回缓冲区。'],
  ]},
  {id:'LI-03', name:'EUV 光刻', x:-4.2, z:-12, color:0x697bc2, steps:[
    ['锡滴光源','预脉冲将锡滴压扁，主脉冲产生等离子体。集光镜收集其中的 13.5 nm EUV。'],
    ['反射光路','光束经照明镜照到反射式掩模，再由投影镜将图形缩小 4 倍。紫光为真空光路示意。'],
    ['双台扫描','一台曝光时，另一台测量并对准下一片晶圆。掩模台与曝光晶圆台反向扫描。'],
  ]},
  {id:'ET-04', name:'刻蚀', x:4.2, z:-20, color:0x8c7bb9, steps:[
    ['定位','机械手经侧面传片口，把晶圆放到静电吸盘上。'], ['等离子刻蚀','腔顶耦合能量产生等离子体，衬底偏置有助于离子朝晶圆运动。'], ['图形转移','剖面放大显示开口处被刻成凹槽，掩膜下的材料保留。'],
  ]},
  {id:'IN-05', name:'量测', x:4.2, z:-4, color:0x337f94, steps:[
    ['对位','样品台把两层套刻标记移到光学探头下。'], ['采样','入射光照亮栅格，探头采集不同方向的衍射信号。'], ['读数','比较衍射信号并结合标定，估算两层图形的套刻偏差。'],
  ]},
  {id:'TE-06', name:'电性测试', x:4.2, z:4, color:0x57815e, steps:[
    ['定位','承片台对准芯粒上的测试焊盘。'], ['探针接触','承片台抬升，晶圆焊盘与探针卡接触。'], ['测量','测试仪通过探针施加信号并读取响应。'],
  ]},
  {id:'WC-07', name:'单片清洗', x:-4.2, z:12, color:0x4b9e97, steps:[
    ['上片','卡盘托住晶圆边缘，外圈集液杯接住甩出的液体。'], ['喷淋','摆臂喷嘴扫过旋转晶圆，液体由集液杯排出。'], ['冲洗干燥','超纯水冲洗结束后，停液并甩干。'],
  ]},
  {id:'CT-08', name:'涂胶显影', x:-4.2, z:-4, color:0xc48455, steps:[
    ['旋涂','旋转承片台将光刻胶铺成均匀薄膜。'], ['烘烤','机械手把晶圆移至热板。曝光前后可使用独立烘烤模块。'], ['显影','曝光后的晶圆返回轨道机，显影液选择性溶解除去部分胶层。'],
  ]},
  {id:'IM-09', name:'离子注入', x:-4.2, z:-20, color:0xd49a46, steps:[
    ['产生离子','离子源形成用于掺杂的束流。'], ['质量筛选','分析磁铁按质荷比分离所需离子。'], ['束流扫描','束流照射目标区域，改变硅的电学性质。'],
  ]},
  {id:'CP-10', name:'CMP 抛光', x:4.2, z:-12, color:0x8e7258, steps:[
    ['装片','载头翻转晶圆，将正面压向抛光垫。'], ['抛光','转盘与载头相对旋转，浆料辅助去除凸起材料，修整盘维护抛光垫。'], ['抛后清洗','双辊刷清洁两面，后续冲洗去除浆料残留。'],
  ]},
  {id:'PK-11', name:'划片贴装', x:4.2, z:12, color:0xa2655c, steps:[
    ['固定晶圆','环形框架张紧胶膜，将晶圆固定在切割台上。'], ['沿划片道切割','对置主轴沿划片道切入，胶膜仍托住分开的裸晶。'], ['拾取贴装','顶针辅助脱膜，吸头举起裸晶并贴到封装基板。'],
  ]},
  {id:'FT-12', name:'封装终测', x:4.2, z:20, color:0x716ba9, steps:[
    ['上料','取放头从输入托盘拾起一颗封装芯片。'], ['插座测试','取放头压接测试插座，自动测试设备施加信号并读取响应。'], ['分选回盘','取放头按测试结果将芯片分别送到合格和复核托盘。'],
  ]},
];

export const toolReferences={
  'ST-01':['Daifuku · 晶圆搬运设备','https://www.daifuku.com/daifuku-square/article/000999/'],
  'DP-02':['Lam Research · VECTOR','https://www.lamresearch.com/product/vector-product-family/'],
  'LI-03':['ASML · TWINSCAN NXE:3400C','https://www.asml.com/en/products/euv-lithography-systems/twinscan-nxe3400c'],
  'ET-04':['Lam Research · Kiyo','https://www.lamresearch.com/product/kiyo-product-family/'],
  'IN-05':['ASML · YieldStar 1385','https://www.asml.com/en/products/metrology-and-inspection-systems/yieldstar-1385'],
  'TE-06':['TEL · Prexa','https://www.tel.com/product/prexa.html'],
  'WC-07':['TEL · CELLESTA','https://www.tel.com/product/cellesta.html'],
  'CT-08':['TEL · 涂胶显影轨道机','https://www.tel.com/product/lithius.html'],
  'IM-09':['Applied Materials · VIISta','https://www.appliedmaterials.com/us/en/product-library/viista-900-3d.html'],
  'CP-10':['Applied Materials · Opta CMP','https://www.appliedmaterials.com/us/en/product-library/opta-cmp.html'],
  'PK-11':['DISCO · DFD6363','https://www.disco.co.jp/eg/products/dicer/dfd6363.html'],
  'FT-12':['Advantest · V93000','https://www.advantest.com/en/products/semiconductor-test-system/soc/v93000/'],
};
export const processReferences={
  'ST-01':['Daifuku · 洁净室仓储与搬运','https://www.daifuku.com/solution/cleanroom/'],
  'DP-02':['Lam Research · 多工位沉积','https://newsroom.lamresearch.com/2007-07-16-Novellus-Systems-Sets-New-Industry-Benchmark-for-PECVD-Throughput-with-VECTOR-Extreme'],
  'LI-03':['ASML · 光源原理','https://www.asml.com/en/technology/lithography-principles/light-and-lasers'],
  'ET-04':['Lam Research · 刻蚀原理','https://www.lamresearch.com/products/our-processes/etch/'],
  'IN-05':['ASML · 套刻量测原理','https://www.asml.com/technology/lithography-principles/measuring-accuracy'],
  'TE-06':['Advantest · 晶圆测试原理','https://www.advantest.com/en/investors/ir-library/glossary/'],
  'WC-07':['TEL · 单片清洗技术','https://www.tel.com/news/product/2019/20190313_001.html'],
  'CT-08':['TEL · 涂胶显影技术','https://www.tel.com/blog/all/20260428_001.html'],
  'IM-09':['Applied Materials · 离子注入原理','https://www.appliedmaterials.com/content/applied-materials/us/en/semiconductor/products/processes/implant'],
  'CP-10':['Applied Materials · CMP 原理','https://www.appliedmaterials.com/in/en/semiconductor/products/shape/cmp.html'],
  'PK-11':['DISCO · 划片图解','https://disco.co.jp/eg/solution/library/dicing/basic.html'],
  'FT-12':['Advantest · 测试与分选','https://www.advantest.com/en/investors/ir-library/glossary/'],
};

export const floorLimit = {x:10.65, z:26.5};
const boxGeometry = new THREE.BoxGeometry();
const rigGeometry = new THREE.CapsuleGeometry(.12,.24,4,8);
const waferGeometry = new THREE.CylinderGeometry(.33,.33,.026,40);
const crownGeometry = new THREE.IcosahedronGeometry(1,1);
const drumGeometry = new THREE.CylinderGeometry(1,1,1,24);
const ringGeometry = new THREE.TorusGeometry(1,.065,8,28);
const sphereGeometry = new THREE.SphereGeometry(1,16,12);
const steel = new THREE.MeshStandardMaterial({color:0x506b78, metalness:.36, roughness:.42});
const shell = new THREE.MeshStandardMaterial({color:0xe5edef, roughness:.48});
const dark = new THREE.MeshStandardMaterial({color:0x213b4a, roughness:.55});
const slateBlue = new THREE.MeshStandardMaterial({color:0x406d8b, roughness:.55});
const carrierAmber = new THREE.MeshStandardMaterial({color:0xbf7945, roughness:.52});
const lit = color => new THREE.MeshStandardMaterial({color, emissive:color, emissiveIntensity:.48, roughness:.42});
const glass = new THREE.MeshStandardMaterial({color:0x8cd0d5, transparent:true, opacity:.15, depthWrite:false, roughness:.2});
const waferSurface = new THREE.MeshStandardMaterial({color:0x9cd8ed, metalness:.18, roughness:.28, emissive:0x224866});
const waferPattern = new THREE.MeshBasicMaterial({color:0x786fb4});
const trayColors=[0x4a8c8f,0xcca45d,0x8273aa].map(color=>new THREE.MeshStandardMaterial({color}));

function box(parent, material, x,y,z, width,height,depth) {
  const mesh = new THREE.Mesh(boxGeometry,material);
  mesh.position.set(x,y,z);
  mesh.scale.set(width,height,depth);
  parent.add(mesh);
  return mesh;
}
function drum(parent,material,x,y,z,radius,height){
  const mesh=new THREE.Mesh(drumGeometry,material);
  mesh.position.set(x,y,z);mesh.scale.set(radius,height,radius);parent.add(mesh);
  return mesh;
}
function ring(parent,material,x,y,z,radius){
  const mesh=new THREE.Mesh(ringGeometry,material);
  mesh.position.set(x,y,z);mesh.rotation.x=-Math.PI/2;mesh.scale.setScalar(radius);parent.add(mesh);
  return mesh;
}
function groupAt(parent,x=0,y=0,z=0){
  const group=new THREE.Group();
  group.position.set(x,y,z);parent.add(group);return group;
}
function foup(parent,material,x,y,z){
  box(parent,material,x,y,z,.53,.48,.52);
  box(parent,dark,x,y-.01,z+.272,.39,.34,.045);
  box(parent,steel,x,y+.264,z,.34,.056,.20);
  for(const side of [-1,1]){
    for(const offset of [-.16,-.08,0,.08,.16]){
      box(parent,material,x+side*.273,y+offset,z,.032,.032,.38);
    }
    box(parent,steel,x+side*.13,y-.05,z+.30,.044,.084,.014);
  }
}
function loadPorts(parent,positions){
  // Side shelves leave the centre clear for each lot's overhead transfer.
  for(const x of positions){
    box(parent,dark,x,1.41,.20,.61,.58,.074);
    box(parent,steel,x,1.11,.48,.58,.066,.48);
    box(parent,shell,x,1.174,.53,.46,.057,.31);
    for(const side of [-1,1])box(parent,steel,x+side*.21,1.19,.48,.038,.026,.27);
  }
}
function paintLabel(text, sub, accent) {
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 160;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#183746'; ctx.fillRect(0,0,512,160);
  ctx.fillStyle = accent; ctx.fillRect(0,0,12,160);
  ctx.fillStyle = '#9ed1d9'; ctx.font = '24px monospace'; ctx.fillText(sub,37,48);
  ctx.fillStyle = '#f3f8f4'; ctx.font = '600 54px system-ui'; ctx.fillText(text,36,119);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshBasicMaterial({map:texture});
}
function sign(parent, text, sub, color, x,y,z,width) {
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(width,width*160/512),paintLabel(text,sub,color));
  plate.position.set(x,y,z); parent.add(plate);
  return plate;
}
function gridTexture() {
  const canvas=document.createElement('canvas');
  canvas.width=128; canvas.height=128;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#d3e2e4'; ctx.fillRect(0,0,128,128);
  ctx.strokeStyle='#accaCF'; ctx.strokeRect(.5,.5,127,127);
  for(let x=12;x<128;x+=15)for(let y=12;y<128;y+=15){
    ctx.fillStyle='#bdd1d6';ctx.fillRect(x,y,2,2);
  }
  const texture=new THREE.CanvasTexture(canvas);
  texture.colorSpace=THREE.SRGBColorSpace;
  texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.repeat.set(22,54);
  return texture;
}
function buildWafer(parent) {
  const wafer=new THREE.Group();
  parent.add(wafer);
  wafer.add(new THREE.Mesh(waferGeometry,waferSurface));
  const dies=new THREE.InstancedMesh(boxGeometry,waferPattern,37);
  const matrix=new THREE.Matrix4();
  let i=0;
  for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++){
    if(x*x+z*z>12)continue;
    matrix.makeScale(.071,.002,.071).setPosition(x*.085,.014,z*.085);
    dies.setMatrixAt(i++,matrix);
  }
  wafer.add(dies);
  return wafer;
}
function stocker(fixed,cover,accent,signal,addDetails){
  box(fixed,steel,0,1.65,-1.46,2.75,2.85,.12);
  for(const x of [-1.35,-.12,1.35])box(fixed,steel,x,1.65,-.87,.09,2.85,1.30);
  for(const y of [.93,1.53,2.13,2.73]){
    for(const x of [.31,.91])box(fixed,steel,x,y,-.86,.18,.07,1.18);
    box(fixed,dark,.61,y+.04,-1.38,1.38,.16,.12);
    if(y===2.13)continue;
    foup(fixed,carrierAmber,.61,y+.27,-1);
  }
  for(const x of [-1.17,-.32])box(fixed,polished,x,1.83,-1.12,.042,2.53,.046);
  box(fixed,dark,-.74,2.98,-1.03,.78,.20,.22);
  const lift=groupAt(fixed,-.72,.92,-.72);
  box(lift,accent,0,-.08,0,.79,.12,.71);
  box(lift,steel,0,-.035,0,1.00,.042,.34);
  for(const z of [-.16,.16])box(lift,dark,0,-.008,z,.81,.04,.060);
  const fork=groupAt(lift);
  for(const z of [-.13,.13])box(fork,polished,.07,.012,z,.61,.047,.064);
  const stored=groupAt(lift);
  foup(stored,carrierAmber,0,.27,0);
  box(stored,signal,0,.31,.30,.24,.035,.014);
  const transfer=groupAt(fixed,-.72,0,-.72);
  box(transfer,shell,0,2.49,0,.64,.17,.63);
  const belts=groupAt(transfer);
  for(const x of [-.10,.10])box(belts,steel,x,0,0,.023,1,.046);
  batchBoxes(belts);
  const home=groupAt(fixed);
  foup(home,carrierAmber,.61,2.40,-.72);
  box(cover,shell,-1.47,1.79,-.85,.19,2.97,1.47);
  box(cover,shell,1.46,1.79,-.85,.19,2.97,1.47);
  box(cover,shell,0,3.32,-.85,3.12,.25,1.49);
  box(cover,glass,0,2.10,-.18,2.73,2.15,.045);
  box(cover,accent,0,3.17,-.10,2.8,.08,.08);
  addDetails({lift,fork,transfer});
  return (step,t,_sample,inspection)=>{
    const traverse=Math.min(1,t/.63),withdraw=Math.max(0,(t-.73)/.27);
    const dock=THREE.MathUtils.smoothstep(t,0,.77);
    transfer.visible=inspection&&step===0;
    stored.position.y=step===0?.87*(1-dock):0;
    const beltEnd=1.46+stored.position.y;
    belts.scale.y=2.41-beltEnd;
    belts.position.y=(2.41+beltEnd)*.5;
    belts.visible=t<.87;
    fork.position.x=step===2?1.33*(traverse-withdraw):0;
    stored.position.x=step===2?1.33*traverse:0;
    stored.visible=step!==2||t<.73;
    home.visible=step===2&&t>=.73;
    lift.position.y=step===0?.92:step===1?.92+1.24*t:2.16-.05*withdraw;
  };
}

function deposition(fixed,cover,accent,signal,addDetails){
  const cx=.57,cz=-.82;
  drum(fixed,steel,cx,1.08,cz,.91,.23);
  drum(cover,shell,cx,1.75,cz,.92,1.15);
  ring(cover,accent,cx,2.33,cz,.86);
  box(cover,shell,-.96,1.65,-.76,1.12,1.15,1.39);
  box(cover,slateBlue,-.96,1.89,-.052,.86,.39,.041);
  loadPorts(fixed,[-.90]);
  box(fixed,steel,-.83,1.19,-.72,.82,.09,.82);
  const gate=box(groupAt(fixed),dark,-.37,1.36,-.73,.075,.25,.62);
  const offset=.37;
  const sites=[[-offset,offset],[offset,offset],[offset,-offset],[-offset,-offset]];
  const rotor=groupAt(fixed,cx,1.16,cz);
  drum(rotor,dark,0,0,0,.19,.12);
  const heads=groupAt(fixed,cx,1.80,cz);
  for(const [x,z] of sites){
    box(rotor,steel,x*.55,0,z*.55,.63,.07,.084).rotation.y=-Math.atan2(z,x);
    drum(rotor,polished,x,.052,z,.325,.10);
    ring(rotor,dark,x,.101,z,.293);
    drum(heads,steel,x,0,z,.31,.09);
    drum(heads,polished,x,-.052,z,.271,.026);
    drum(heads,steel,x,.10,z,.057,.17);
  }
  const glow=drum(heads,new THREE.MeshBasicMaterial({
    color:0x86beed,transparent:true,opacity:.20,depthWrite:false,
  }),-offset,-.26,offset,.274,.35);
  const film=drum(fixed,signal,cx,1.295,cz,.30,.009);
  addDetails({rotor,heads,sites});
  return (step,t,sample,inspection)=>{
    const indexTime=t*3;
    const elapsed=indexTime-Math.floor(indexTime);
    const index=Math.floor(indexTime)+THREE.MathUtils.smoothstep(elapsed,.70,.99);
    rotor.rotation.y=(step===1?index:step===2?3:0)*(-Math.PI/2);
    const px=-offset*Math.cos(rotor.rotation.y)+offset*Math.sin(rotor.rotation.y);
    const pz=offset*Math.sin(rotor.rotation.y)+offset*Math.cos(rotor.rotation.y);
    const travel=step===0?t:step===1?1:1-t;
    sample.position.set(THREE.MathUtils.lerp(-.83,cx+px,travel),1.279,THREE.MathUtils.lerp(-.72,cz+pz,travel));
    sample.scale.setScalar(.90);
    gate.position.y=step===1?1.36:1.63;
    heads.position.y=inspection?1.78:1.72;
    glow.visible=inspection&&step===1;
    glow.position.x=px;glow.position.z=pz;
    film.visible=inspection&&step>0;
    film.scale.y=.003+.020*(step===1?t:1);
    film.position.set(sample.position.x,1.291+film.scale.y/2,sample.position.z);
  };
}

const euvPurple=new THREE.MeshBasicMaterial({color:0x7849ff,toneMapped:false});
const euvVolume=new THREE.MeshBasicMaterial({color:0x8d61ff,transparent:true,opacity:.24,depthWrite:false,toneMapped:false});
const laserOrange=new THREE.MeshBasicMaterial({color:0xff8155,toneMapped:false});
const polished=new THREE.MeshStandardMaterial({color:0xb7c7da,metalness:.25,roughness:.19});
const chamberWall=new THREE.MeshStandardMaterial({color:0x8496a4,metalness:.20,roughness:.48});
const vertical=new THREE.Vector3(0,1,0);
const scanAxis=new THREE.Vector3(0,0,1);
const euvExposure=new THREE.Vector3(-.73,1.308,-.68);

function link(parent,material,a,b,radius){
  const vector=b.clone().sub(a);
  const mesh=drum(parent,material,0,0,0,radius,vector.length());
  mesh.position.copy(a).lerp(b,.5);
  mesh.quaternion.setFromUnitVectors(vertical,vector.normalize());
  return mesh;
}

function reflector(parent,point,normal,radius){
  const face=groupAt(parent,point.x,point.y,point.z);
  face.quaternion.setFromUnitVectors(vertical,normal);
  drum(face,steel,0,-.061,0,radius,.12);
  drum(face,polished,0,-.008,0,radius*.88,.016);
  ring(face,steel,0,0,0,radius*.95);
}

function lithography(fixed,cover,accent,_signal,addDetails){
  // Layout follows ASML's open NXE image: handler left, optics in the
  // center, reticle above, source below-right. Geometry and rays are illustrative.
  box(fixed,dark,0,.20,-.74,5.22,.39,2.18);
  box(fixed,steel,0,.69,-.76,5.00,.53,1.99);
  box(fixed,dark,0,1.05,-.87,3.22,.22,1.39);
  box(fixed,steel,0,1.147,-.84,2.56,.043,1.32);
  box(fixed,chamberWall,0,1.92,-1.64,5.18,2.87,.10);
  for(const x of [-2.49,2.49])box(fixed,dark,x,1.87,-.71,.13,3.19,1.99);
  for(const x of [-2.49,-1.36,1.30,2.49])box(fixed,steel,x,1.91,-1.56,.09,3.08,.12);
  box(fixed,dark,0,3.42,-.72,5.12,.13,1.91);
  box(fixed,steel,.05,3.25,-.81,2.44,.20,1.07);
  box(fixed,shell,-1.64,2.89,-1.09,.87,.45,.66);
  box(fixed,shell,1.62,2.99,-1.13,.82,.49,.56);
  for(const [x,y,w,h] of [[-.78,2.01,1.52,1.65],[1.13,2.07,1.68,1.50],[-1.99,2.38,.57,.55],[1.91,.91,.78,.52]]){
    box(fixed,chamberWall,x,y,-1.39,w,h,.39);
    box(fixed,steel,x,y+h/2,-1.19,w,.042,.038);
    for(const sign of [-1,1])box(fixed,steel,x+sign*w*.40,y-h*.37,-1.178,.05,.05,.037);
  }
  for(let i=0;i<4;i++){
    box(fixed,steel,2.22,1.53+i*.31,-.39,.40,.23,.62);
    box(fixed,shell,2.22,1.60+i*.31,-.073,.37,.095,.022);
  }
  for(const x of [1.98,2.08]){
    link(fixed,polished,new THREE.Vector3(x,.86,-.15), new THREE.Vector3(x,2.43,-.15),.024);
    link(fixed,polished,new THREE.Vector3(x,2.43,-.15), new THREE.Vector3(x,2.61,-.66),.024);
  }
  for(const x of [-1.9,-.95,0,.95,1.9]){
    box(cover,shell,x,2.02,.218,.925,2.52,.14);
    box(cover,steel,x+.31,1.79,.299,.028,.23,.04);
    box(cover,shell,x,.62,.218,.925,.27,.14);
  }
  box(cover,accent,.97,3.00,.298,1.66,.09,.023);
  for(const x of [-2.43,2.43])box(cover,shell,x,1.92,-.75,.14,2.89,2.02);
  box(cover,shell,0,3.50,-.74,5.10,.11,1.99);

  const lightPath=groupAt(fixed);
  const points=[
    [1.85,1.08,-.32], [1.93,.79,-.63], [1.57,2.49,-.70],
    [1.05,1.57,-.84], [.85,2.48,-.93], [.48,1.66,-.81],
    [.05,3.00,-.72], [-.33,1.94,-.80], [-.63,2.47,-.89],
    [-.90,1.82,-.96], [-1.23,2.40,-.97], [-1.13,1.38,-.80],
    [-.74,1.76,-.76],
  ].map(p=>new THREE.Vector3(...p));
  points.push(euvExposure);
  const maskIndex=6;
  let mask;
  for(let i=1;i<points.length;i++){
    const prev=points[i-1],point=points[i];
    link(lightPath,euvVolume,prev,point,i===1?.066:i<maskIndex?.043:.028);
    link(lightPath,euvPurple,prev,point,.011);
    if(i===points.length-1)continue;
    const normal=prev.clone().sub(point).normalize().add(points[i+1].clone().sub(point).normalize()).normalize();
    if(i===maskIndex){
      mask=groupAt(fixed,point.x,point.y,point.z);
      const plate=groupAt(mask);plate.quaternion.setFromUnitVectors(vertical,normal);
      box(plate,polished,0,-.02,0,.42,.045,.47);
      for(let p=-2;p<=2;p++)box(plate,dark,p*.056,.007,0,.027,.013,.25-Math.abs(p)*.028);
    }else{
      const back=point.clone().addScaledVector(normal,-.081);
      link(fixed,steel,new THREE.Vector3(back.x,back.y,-1.24),back,.050);
      reflector(fixed,point,normal,i===1?.30:i<maskIndex?.21:.175);
    }
  }
  const lightMarker=drum(lightPath,euvPurple,0,0,0,.029,.047);
  const lightLength=points.slice(1).reduce((sum,p,i)=>sum+p.distanceTo(points[i]),0);
  const source=groupAt(fixed);
  const lamp=new THREE.Mesh(sphereGeometry,euvPurple);
  lamp.position.copy(points[0]);lamp.scale.set(.071,.052,.059);source.add(lamp);
  const drop=new THREE.Mesh(sphereGeometry,polished);
  drop.position.set(1.85,1.08,.13);source.add(drop);
  const nozzle=groupAt(fixed,1.85,1.08,.24);
  const nozzleBarrel=drum(nozzle,steel,0,0,0,.097,.23);
  nozzleBarrel.rotation.x=Math.PI/2;
  const laserOrigin=new THREE.Vector3(2.29,1.22,-.36);
  link(fixed,steel,new THREE.Vector3(2.49,1.29,-.37),laserOrigin,.090);
  const sourceServices=groupAt(fixed);
  // Public topology: laser enters from outside the source vessel.
  const delivery=[new THREE.Vector3(2.31,.55,-1.26),new THREE.Vector3(2.31,1.22,-1.26),laserOrigin];
  for(let i=1;i<delivery.length;i++)link(sourceServices,steel,delivery[i-1],delivery[i],.069);
  drum(sourceServices,polished,2.31,1.23,-1.26,.106,.09);
  const collectorHousing=drum(sourceServices,chamberWall,1.93,.66,-.68,.34,.105);
  collectorHousing.rotation.x=.54;
  ring(sourceServices,polished,1.93,.695,-.64,.29).rotation.x=-1.03;
  for(const x of [-2.37,-2.19,-2.01]){
    box(sourceServices,steel,x,1.01,-1.09,.094,.16,.61);
  }
  const pulse=link(source,laserOrange,laserOrigin,points[0],.016);
  const collected=link(source,euvVolume,points[0],points[1],.067);
  const stageA=groupAt(fixed),stageB=groupAt(fixed,-1.67,1.295,-.65);
  for(const stage of [stageA,stageB]){
    box(stage,steel,0,-.082,0,.83,.14,.79);
    drum(stage,dark,0,-.024,0,.349,.050);
    ring(stage,polished,0,-.01,0,.345);
  }
  const nextWafer=buildWafer(stageB);
  box(fixed,shell,-1.68,1.81,-1.05,.51,.25,.66);
  drum(fixed,steel,-1.67,1.64,-.65,.08,.30);
  const alignment=link(fixed,laserOrange,new THREE.Vector3(-1.67,1.49,-.65),new THREE.Vector3(-1.67,1.322,-.65),.011);
  const metrologyMarks=groupAt(stageB,0,.018,0);
  for(const x of [-.15,.15])for(const z of [-.17,.17]){
    box(metrologyMarks,laserOrange,x,0,z,.068,.007,.009);
    box(metrologyMarks,laserOrange,x,0,z,.009,.007,.048);
  }
  batchBoxes(metrologyMarks);
  const slit=box(groupAt(fixed),euvPurple,euvExposure.x,euvExposure.y+.009,euvExposure.z,.0572,.012,.012);
  const airlock=groupAt(fixed,-2.11,1.12,.09);
  box(airlock,steel,0,0,0,.54,.45,.59);
  box(airlock,dark,0,.03,.304,.37,.055,.018);
  box(fixed,steel,-2.17,.95,.50,.56,.085,.56);
  const handler=groupAt(fixed,-2.08,1.42,-.57);
  drum(handler,steel,0,0,0,.19,.12);
  drum(handler,shell,0,.20,0,.135,.38);
  const upper=groupAt(handler,0,.39,0);
  box(upper,shell,.16,0,0,.35,.12,.16);
  const wrist=groupAt(upper,.31,0,0);
  drum(wrist,steel,0,0,0,.075,.12);
  box(wrist,shell,.15,0,0,.33,.083,.115);
  for(const z of [-.055,.055])box(wrist,polished,.34,-.022,z,.15,.027,.035);
  addDetails({stageA,stageB,mask,upper,wrist,points});

  return (step,t,sample,inspection)=>{
    const sourceView=inspection&&step===0;
    const opticalView=inspection&&step===1;
    const scanView=inspection&&step===2;
    const ignition=t>=.62&&t<.79;
    const prepulse=t>=.43&&t<.55;
    source.visible=sourceView;
    sourceServices.visible=inspection;
    pulse.visible=ignition||prepulse;
    pulse.scale.x=pulse.scale.z=ignition?.024:.011;
    lamp.visible=ignition;
    collected.visible=ignition;
    drop.visible=t<.62;
    drop.position.z=THREE.MathUtils.lerp(.17,-.32,Math.min(1,t/.43));
    drop.scale.set(t>=.43?.051:.034,t>=.43?.010:.034,t>=.43?.051:.034);
    lightPath.visible=opticalView||scanView;
    lightMarker.visible=opticalView;
    const distance=t*lightLength;
    let advanced=0;
    for(let i=0;i<points.length-1;i++){
      const a=points[i],b=points[i+1],length=a.distanceTo(b);
      if(distance>=advanced&&distance<=advanced+length){
        lightMarker.position.copy(a).lerp(b,(distance-advanced)/length);
        break;
      }
      advanced+=length;
    }
    const sweep=scanView?(.5-Math.cos(t*Math.PI*4)*.5)*.094-.047:0;
    mask.position.copy(points[maskIndex]).addScaledVector(scanAxis,-4*sweep);
    stageA.position.set(inspection?euvExposure.x:sample.position.x,1.295,euvExposure.z+sweep);
    if(inspection)sample.position.copy(stageA.position);
    stageB.position.z=-.65+(scanView?Math.sin(t*Math.PI*2)*.075:0);
    nextWafer.visible=inspection;
    alignment.visible=scanView;
    metrologyMarks.visible=scanView;
    slit.visible=opticalView||scanView;
    upper.rotation.y=inspection?.64:THREE.MathUtils.lerp(.64,-.32,t);
    wrist.rotation.y=inspection?-.82:THREE.MathUtils.lerp(-.82,.47,t);
  };
}

function etch(fixed,cover,accent,signal,addDetails){
  box(fixed,dark,.14,.74,-.78,2.64,.93,1.58);
  drum(fixed,steel,.67,1.12,-.71,.78,.21);
  ring(fixed,accent,.67,1.22,-.71,.72);
  drum(cover,shell,.67,1.77,-.71,.80,1.04);
  drum(cover,accent,.67,2.35,-.71,.85,.16);
  drum(cover,steel,.67,2.50,-.71,.32,.15);
  box(cover,shell,-1.12,1.83,-1.02,.70,1.43,.94);
  box(cover,accent,-1.12,2.56,-1.02,.70,.10,.94);
  for(const x of [-1.30,-1.07,-.84])drum(fixed,steel,x,1.78,-1.16,.088,.99);
  drum(fixed,polished,.67,2.15,-.71,.24,.24);
  box(fixed,dark,-.96,.83,-.81,.76,.63,.73);
  for(let i=0;i<4;i++)box(fixed,steel,-.96,.67+i*.11,-.43,.60,.038,.034);
  drum(fixed,steel,.67,2.01,-.71,.60,.12);
  ring(fixed,polished,.67,1.28,-.71,.38);
  drum(fixed,dark,.67,1.245,-.71,.353,.082);
  const slitDoor=box(groupAt(fixed),chamberWall,-.11,1.37,-.71,.09,.28,.65);
  for(const z of [-1.07,-.35])box(fixed,steel,-.11,1.47,z,.105,.46,.056);
  const section=groupAt(fixed,-.84,1.58,.06);
  box(section,steel,0,-.18,0,1.18,.19,.61);
  const etchedChannels=groupAt(section);
  const etched=[-.175,.175].map(x=>box(etchedChannels,accent,x,-.016,0,.13,.14,.60));
  for(const x of [-.35,0,.35]){
    box(section,accent,x,-.016,0,.22,.14,.61);
    box(section,shell,x,.079,0,.22,.050,.61);
  }
  const chamber=groupAt(fixed,.67,0,-.71);
  for(const radius of [.18,.32,.47])ring(chamber,carrierAmber,0,2.089,0,radius);
  const plasmaMat=new THREE.MeshBasicMaterial({color:0xa57fff,transparent:true,opacity:.21,depthWrite:false});
  const plasma=drum(chamber,plasmaMat,0,1.60,0,.51,.16);
  const ions=[];
  for(const x of [-.23,0,.23])for(const z of [-.17,.17])ions.push(drum(chamber,signal,x,1.6,z,.012,.064));
  batchBoxes(section);
  addDetails({chamber});
  return (step,t,_sample,inspection)=>{
    slitDoor.position.y=1.37+(step===0?.31*Math.sin(Math.PI*THREE.MathUtils.smoothstep(t,0,1)):0);
    chamber.visible=inspection;
    plasma.visible=inspection&&step===1;
    plasmaMat.opacity=.12+.11*Math.sin(t*Math.PI);
    ions.forEach((ion,i)=>{
      ion.visible=plasma.visible;
      ion.position.y=1.79-.44*((t*2+i*.17)%1);
    });
    section.visible=inspection&&step===2;
    for(const strip of etched){strip.scale.y=.14-.117*t;strip.position.y=-.086+strip.scale.y/2;}
  };
}

function metrology(fixed,cover,accent,signal,addDetails){
  box(fixed,dark,.02,.86,-.68,2.56,.71,1.53);
  for(const x of [-1.03,1.23])box(fixed,steel,x,1.68,-1.03,.16,1.39,.21);
  box(fixed,steel,.10,2.36,-.98,2.40,.18,.39);
  const head=groupAt(fixed,.67,2.04,-.67);
  box(head,accent,0,.106,-.16,.31,.39,.56);
  drum(head,steel,0,-.14,0,.17,.24);
  drum(head,signal,0,-.27,0,.11,.048);
  box(cover,shell,.12,2.67,-.82,2.82,.93,1.26);
  box(cover,shell,1.31,1.90,-.69,.43,2.36,1.51);
  box(cover,shell,-1.30,1.63,-.68,.34,1.92,1.46);
  box(cover,dark,-.015,1.72,-.16,2.20,.84,.057);
  box(cover,steel,-.015,2.17,-.093,2.22,.072,.055);
  box(cover,accent,1.30,2.55,.076,.25,.06,.037);
  loadPorts(fixed,[-.77,.77]);
  foup(fixed,carrierAmber,-.77,1.448,.48);
  const stage=groupAt(fixed,.67,1.238,-.67);
  drum(stage,steel,0,0,0,.43,.089);
  box(stage,dark,0,-.091,0,.82,.09,.77);
  const target=groupAt(stage,0,.075,0);
  box(target,dark,0,0,0,.216,.010,.16);
  for(let i=0;i<4;i++){
    const x=(i-1.5)*.047;
    box(target,signal,x,.009,-.037,.022,.010,.067);
    box(target,carrierAmber,x+.013,.009,.045,.022,.010,.067);
  }
  batchBoxes(target);
  const optics=groupAt(fixed,.67,0,-.67);
  const incident=new THREE.Vector3(0,1.76,0);
  const grating=new THREE.Vector3(0,1.32,0);
  const light=drum(optics,signal,0,0,0,.026,.031);
  link(optics,signal,incident,grating,.014);
  const receivers=[-1,1].map(direction=>{
    const receiver=new THREE.Vector3(direction*.31,1.70,.15);
    box(optics,steel,receiver.x,receiver.y,receiver.z,.13,.19,.17).rotation.z=direction*.44;
    link(optics,polished,grating,receiver,.012);
    return {receiver,pulse:drum(optics,signal,0,0,0,.021,.030)};
  });
  box(fixed,dark,.67,1.103,-.67,1.15,.09,.84);
  const spot=drum(fixed,signal,.67,1.315,-.67,.067,.012);
  const result=box(fixed,signal,1.18,1.51,.15,.27,.12,.026);
  addDetails({stage,head,optics});
  return (step,t,sample,inspection)=>{
    const travel=step===0?-.22*(1-t):0;
    if(inspection)sample.position.x=.67+travel;
    else sample.position.x+=travel;
    stage.position.x=.67+travel;
    stage.position.z=sample.position.z;
    target.visible=inspection;
    optics.visible=inspection&&step===1;
    if(optics.visible){
      const pulseTime=(t*3)%1;
      light.position.copy(incident).lerp(grating,Math.min(1,pulseTime/.45));
      for(const {receiver,pulse} of receivers){
        pulse.visible=pulseTime>=.45;
        pulse.position.copy(grating).lerp(receiver,Math.max(0,(pulseTime-.45)/.55));
      }
    }
    spot.visible=step===1;
    spot.scale.set(.023+.038*Math.sin(Math.PI*t),.012,.023+.038*Math.sin(Math.PI*t));
    result.visible=step===2;
    result.scale.y=.045+.13*t;
  };
}

function prober(fixed,cover,accent,signal,addDetails){
  box(fixed,dark,.12,.88,-.73,3.40,.72,1.60);
  box(fixed,steel,0,1.54,-1.25,2.8,.35,.24);
  for(const x of [-.34,.34])box(fixed,steel,.67+x,1.115,-.67,.074,.05,.77);
  const stage=groupAt(fixed,.67,1.245,-.67);
  drum(stage,steel,0,0,0,.45,.075);
  ring(stage,dark,0,.04,0,.42);
  box(stage,steel,0,-.11,0,.91,.14,.77);
  const head=groupAt(fixed,.67,1.65,-.67);
  box(head,accent,0,.17,-.20,.95,.28,.71);
  ring(head,steel,0,-.025,0,.39);
  const probes=groupAt(head);
  for(const z of [-.07,.07])for(const x of [-.115,-.035,.035,.115]){
    const pin=box(probes,polished,x,-.105,z,.014,.186,.016);
    pin.rotation.z=x*1.3;
  }
  batchBoxes(probes);
  const signalPath=groupAt(fixed);
  const signalNodes=[[-1.18,1.63,-.41],[-1.18,1.95,-1.14],[.67,1.95,-1.14],[.67,1.70,-.67]].map(p=>new THREE.Vector3(...p));
  for(let i=1;i<signalNodes.length;i++)link(signalPath,signal,signalNodes[i-1],signalNodes[i],.016);
  const pulse=drum(signalPath,signal,0,0,0,.037,.067);
  box(cover,shell,0,1.65,-.76,3.30,.30,1.38);
  box(cover,shell,-1.04,1.84,-1.07,1.09,.56,.78);
  box(cover,shell,.74,1.85,-.71,1.45,.30,1.56);
  box(cover,slateBlue,.74,1.985,-.63,1.06,.04,.78);
  box(cover,steel,.74,1.47,.07,1.44,.20,.052);
  box(fixed,accent,-1.19,1.48,-.51,.47,.29,.55);
  const meter=groupAt(fixed,-1.19,1.67,-.25);
  const bars=[.11,.18,.25,.17].map((height,i)=>box(meter,signal,(i-1.5)*.08,-.02,0,.048,height,.017));
  addDetails({stage,head});
  return (step,t,sample,inspection)=>{
    const lift=.146*(step===1?t:step===2?1:0);
    const shift=step===0?.12*(1-t):0;
    stage.position.y=1.245+lift;
    stage.position.z=-.67+shift;
    sample.position.y=1.295+lift;
    sample.position.z=-.67+shift;
    signalPath.visible=inspection&&step===2;
    const progress=t*3,segment=Math.min(2,Math.floor(progress));
    pulse.position.copy(signalNodes[segment]).lerp(signalNodes[segment+1],progress-segment);
    meter.visible=step===2;
    bars.forEach((bar,i)=>{bar.scale.y=.10+.12*Math.abs(Math.sin(t*6.28+i));});
  };
}

function cleanTool(fixed,cover,accent,signal,addDetails){
  const cup=groupAt(fixed,.62,1.23,-.70);
  drum(cup,steel,0,0,0,.52,.14);
  ring(cup,polished,0,.095,0,.46);
  drum(cup,dark,0,.042,0,.345,.050);
  const details=groupAt(cup);
  drum(details,steel,0,-.185,0,.154,.30);
  const drain=new THREE.Vector3(.45,-.035,0);
  link(details,steel,drain,new THREE.Vector3(.46,-.29,0),.041);
  link(details,steel,new THREE.Vector3(.46,-.29,0),new THREE.Vector3(.63,-.34,.16),.041);
  for(let i=0;i<6;i++){
    const a=i*Math.PI/3;
    box(details,polished,.353*Math.cos(a),.095,.353*Math.sin(a),.033,.039,.031);
  }
  batchBoxes(details);
  drum(fixed,steel,-.66,1.14,-.70,.43,.12);
  ring(fixed,polished,-.66,1.24,-.70,.41);
  drum(fixed,dark,-.66,1.214,-.70,.325,.072);
  box(fixed,steel,-.14,1.14,-1.37,2.50,.075,.18);
  box(fixed,steel,0,1.21,-.39,1.76,.070,.16);
  loadPorts(fixed,[-.77,.77]);
  for(const x of [-1.44,1.42])box(fixed,steel,x,1.77,-.99,.13,1.41,.14);
  box(fixed,accent,0,2.45,-1.03,3.10,.16,.37);
  const nozzle=groupAt(fixed,.62,1.68,-1.29);
  drum(fixed,steel,.62,1.52,-1.29,.097,.32);
  box(nozzle,steel,0,0,.29,.07,.08,.61);
  drum(nozzle,polished,0,-.048,.59,.05,.11);
  const stream=drum(nozzle,signal,0,-.215,.59,.014,.27);
  const spray=ring(cup,signal,0,.091,0,.43);
  const runoff=groupAt(cup);
  const drops=Array.from({length:10},()=>box(runoff,signal,0,0,0,.04,.014,.021));
  box(cover,shell,0,2.47,-.65,3.35,.22,1.59);
  box(cover,slateBlue,-.68,1.83,.14,1.25,1.03,.075);
  box(cover,slateBlue,.68,1.83,.14,1.25,1.03,.075);
  for(const x of [-.65,.65])box(cover,steel,x+.37,1.82,.186,.035,.31,.03);
  box(cover,accent,0,2.28,.19,2.86,.07,.052);
  for(const x of [-1.52,1.52])box(cover,shell,x,1.78,-.63,.32,1.50,1.50);
  addDetails({cup,nozzle});
  return (step,t,sample,inspection)=>{
    details.visible=inspection;
    const rinsing=step===2&&t<.58;
    const wet=step===1||rinsing;
    nozzle.rotation.y=wet?.29*Math.sin(t*Math.PI*2):.69;
    stream.visible=wet;
    spray.visible=wet;
    spray.scale.setScalar(.28+.16*t);
    runoff.visible=inspection&&wet;
    drops.forEach((drop,i)=>{
      const age=(t*3+i*.21)%1,angle=i*2.4+t*4;
      const radius=.31+age*.145;
      drop.position.set(radius*Math.cos(angle),.087-.053*age,radius*Math.sin(angle));
      drop.rotation.y=-angle;
    });
    sample.rotation.y=step>0?t*Math.PI*8:0;
  };
}
function track(fixed,cover,accent,signal,addDetails){
  const heat=lit(0xca7952);
  const pockets=[[-.78,-.65],[.30,-.91],[.95,-.65]];
  for(const [x,z] of pockets){
    drum(fixed,dark,x,1.13,z,.45,.18);
    ring(fixed,steel,x,1.23,z,.39);
  }
  drum(fixed,heat,.30,1.25,-.91,.35,.032);
  for(const x of [-.63,.47]){
    box(fixed,steel,x,1.96,-1.24,1.02,.88,.10);
    for(let i=0;i<4;i++){
      box(fixed,steel,x,1.68+i*.20,-1.12,.93,.074,.47);
      box(fixed,dark,x,1.73+i*.20,-.87,.83,.064,.028);
    }
  }
  box(fixed,slateBlue,1.34,1.44,-1.13,.17,.65,.90);
  loadPorts(fixed,[-.77,.77]);
  const transfer=groupAt(fixed);
  box(transfer,steel,0,1.10,-.22,2.63,.09,.15);
  for(const z of [-.277,-.166])box(transfer,polished,0,1.155,z,2.61,.042,.034);
  const shuttle=groupAt(transfer);
  box(shuttle,slateBlue,0,1.22,-.22,.36,.125,.23);
  for(const x of [-.07,.07])box(shuttle,steel,x,1.301,-.42,.029,.026,.48);
  batchBoxes(shuttle);
  const applicator=groupAt(fixed);
  box(applicator,accent,0,1.59,-.98,.095,.074,.54);
  drum(applicator,signal,0,1.42,-.72,.02,.25);
  const film=drum(fixed,signal,0,1.313,-.65,.32,.014);
  const head=drum(fixed,steel,.30,1.64,-.91,.388,.14);
  const resist=groupAt(fixed,.95,1.316,-.65);
  for(let i=0;i<5;i++)box(resist,accent,(i-2)*.097,0,0,.052,.015,.49-Math.abs(i-2)*.079);
  batchBoxes(resist);
  const rinseRing=ring(fixed,signal,.95,1.295,-.65,.40);
  box(cover,shell,0,2.46,-.70,3.40,.28,1.63);
  box(cover,accent,0,2.25,.13,3.13,.085,.044);
  for(const x of [-.60,.60]){
    box(cover,shell,x,1.80,.12,1.11,.93,.053);
    box(cover,slateBlue,x,1.88,.152,.91,.29,.038);
    box(cover,steel,x,1.68,.153,.48,.042,.028);
  }
  box(cover,shell,-1.51,1.84,-.64,.40,1.53,1.54);
  box(cover,shell,1.51,1.84,-.64,.40,1.53,1.54);
  addDetails({shuttle,applicator});
  return (step,t,sample,inspection,operation)=>{
    const process=inspection?step:operation==='develop'?(step===0?1:2):step===2?1:0;
    const [x,z]=pockets[process];
    const previous=process===0?[-1.16,-.36]:pockets[process-1];
    const transferEnd=process===2?.28:.32;
    const travel=inspection?THREE.MathUtils.smoothstep(t,0,transferEnd):1;
    sample.position.x=THREE.MathUtils.lerp(previous[0],x,travel);
    sample.position.z=THREE.MathUtils.lerp(previous[1],z,travel);
    sample.position.y+=.10*Math.sin(Math.PI*travel);
    sample.rotation.y=process===1?0:Math.max(0,t-transferEnd)*Math.PI*8;
    film.position.x=x;film.position.z=z;
    film.visible=process===0&&travel===1;
    film.scale.x=film.scale.z=.09+.26*THREE.MathUtils.smoothstep(t,transferEnd,1);
    applicator.position.x=x;
    applicator.visible=process!==1&&travel===1;
    head.position.y=process===1?1.68-.27*THREE.MathUtils.smoothstep(t,.32,.51):1.68;
    transfer.visible=inspection;
    shuttle.position.x=sample.position.x;
    resist.visible=inspection&&process===2&&t>.40;
    rinseRing.visible=inspection&&process===2&&t>.36&&t<.87;
    rinseRing.scale.setScalar(.19+.28*t);
  };
}
function implant(fixed,cover,accent,signal,addDetails){
  const beam=groupAt(fixed);
  const path=[[-1.30,1.98,-.91],[-.80,1.98,-.91],[-.29,1.54,-.86],[.23,1.53,-.80],[.81,1.30,-.69]]
    .map(p=>new THREE.Vector3(...p));
  for(let i=1;i<path.length;i++){
    link(fixed,steel,path[i-1],path[i],.065);
    link(beam,signal,path[i-1].clone().add(new THREE.Vector3(0,.079,0)),path[i].clone().add(new THREE.Vector3(0,.079,0)),.017);
  }
  box(fixed,dark,-1.36,1.98,-.91,.48,.51,.52);
  box(fixed,accent,-.61,1.74,-1.08,.77,.62,.19);
  box(fixed,accent,-.61,1.74,-.65,.77,.62,.19);
  for(const x of [-1.03,.21,.56]){
    const flange=drum(fixed,polished,x,1.55+(x===-1.03?.43:0),-.85,.131,.067);
    flange.rotation.z=Math.PI/2;
  }
  box(fixed,steel,-1.35,1.62,-.88,.50,.10,.54);
  drum(fixed,steel,.81,1.17,-.69,.40,.18);
  const extraction=groupAt(fixed);
  const sourcePoint=new THREE.Vector3(-1.34,2.09,-.88);
  const extractionPoint=new THREE.Vector3(-.81,2.09,-.88);
  for(const x of [-1.29,-1.14,-1.00]){
    const aperture=ring(extraction,polished,x,2.09,-.88,.073);
    aperture.rotation.set(0,Math.PI/2,0);
  }
  const sourcePulse=drum(extraction,signal,0,0,0,.041,.048);
  link(extraction,signal,sourcePoint,extractionPoint,.012);
  const separator=groupAt(fixed);
  const rejectPoint=new THREE.Vector3(-.20,1.94,-.43);
  box(separator,steel,rejectPoint.x,rejectPoint.y,rejectPoint.z,.13,.27,.28);
  const rejected=new THREE.MeshBasicMaterial({color:0xc27968,transparent:true,opacity:.53,depthWrite:false});
  const split=path[1].clone().add(new THREE.Vector3(0,.079,0));
  link(separator,rejected,split,rejectPoint,.014);
  const stop=drum(separator,rejected,0,0,0,.027,.051);
  const slit=groupAt(fixed,.13,1.63,-.80);
  for(const z of [-.107,.107])box(slit,polished,0,0,z,.165,.24,.075);
  box(slit,steel,0,-.125,0,.19,.044,.31);
  for(const z of [-1.10,-.61])box(fixed,dark,.49,1.40,z,.25,.25,.16);
  box(cover,shell,-.83,2.55,-.72,1.65,.26,1.73);
  box(cover,shell,-.83,1.78,-.72,1.65,1.34,1.70);
  box(cover,shell,.94,1.77,-.72,1.30,1.22,1.66);
  box(cover,steel,.015,1.42,-.72,.19,.57,1.22);
  box(cover,accent,-.84,2.32,.163,1.47,.08,.03);
  for(let i=0;i<5;i++)box(cover,slateBlue,-.81,1.37+i*.086,.145,1.31,.034,.018);
  const dot=drum(beam,signal,0,0,0,.033,.084);
  addDetails({extraction,separator});
  return (step,t,sample,inspection)=>{
    const index=Math.min(3,Math.floor(t*4));
    slit.visible=inspection;
    separator.visible=inspection&&step===1;
    extraction.visible=inspection&&step===0;
    sourcePulse.position.copy(sourcePoint).lerp(extractionPoint,(t*2)%1);
    sourcePulse.scale.x=sourcePulse.scale.z=.021+.025*Math.sin(Math.PI*t);
    if(inspection&&step===0)sample.visible=false;
    stop.position.copy(split).lerp(rejectPoint,(t*2)%1);
    beam.visible=inspection&&step>0;
    dot.position.copy(path[index]).lerp(path[index+1],Math.min(1,t*4-index));
    dot.position.y+=.079;
    if(step===2)sample.position.x+=.12*Math.sin(t*Math.PI*4);
  };
}
function cmp(fixed,cover,accent,signal,addDetails){
  const pad=groupAt(fixed,.65,1.06,-.66);
  drum(pad,steel,0,.04,0,.64,.19);
  drum(pad,accent,0,.16,0,.601,.044);
  for(const radius of [.22,.35,.47,.56])ring(pad,dark,0,.186,0,radius);
  const sweep=box(pad,polished,.23,.185,.08,.44,.014,.034);
  const carrier=groupAt(fixed,.65,1.61,-.66);
  box(carrier,steel,0,.12,-.40,.39,.21,.90);
  const spindle=groupAt(carrier);
  drum(spindle,polished,0,-.03,0,.36,.16);
  ring(spindle,steel,0,-.095,0,.327);
  for(const x of [-.21,.21])box(spindle,accent,x,.052,0,.092,.016,.061);
  const conditioner=groupAt(fixed,1.32,1.384,-.40);
  box(conditioner,steel,-.30,0,.034,.62,.065,.095);
  drum(conditioner,polished,-.62,-.08,.034,.095,.13);
  box(fixed,steel,1.29,1.50,-1.15,.075,.083,.65);
  drum(fixed,steel,1.29,1.44,-.85,.032,.15);
  const slurry=drum(fixed,signal,1.25,1.345,-.85,.016,.18);
  const rinse=ring(fixed,signal,-.80,1.31,-.67,.38);
  drum(fixed,steel,-.80,1.11,-.67,.44,.24);
  ring(fixed,steel,-.80,1.26,-.67,.43);
  const cleaner=groupAt(fixed,-.80,1.32,-.67);
  const brushes=[-.083,.083].map(y=>{
    const axle=groupAt(cleaner,0,y,0);
    drum(axle,shell,0,0,0,.070,.57).rotation.x=Math.PI/2;
    for(const z of [-.24,-.12,0,.12,.24]){
      ring(axle,slateBlue,0,0,z,.068).rotation.x=0;
    }
    return axle;
  });
  for(const z of [-.31,.31])box(cleaner,steel,0,0,z,.20,.36,.069);
  box(fixed,steel,-.11,1.48,-.74,.065,.50,1.04);
  box(cover,shell,0,2.35,-.73,3.42,.38,1.71);
  box(cover,shell,-.81,1.70,.13,1.22,1.00,.065);
  box(cover,glass,.76,1.78,.14,1.26,.84,.042);
  box(cover,dark,.76,1.24,.15,1.28,.092,.05);
  for(const x of [-1.52,1.52])box(cover,shell,x,1.71,-.71,.30,1.51,1.72);
  addDetails({pad,spindle,cleaner,brushes,conditioner});
  return (step,t,sample,inspection)=>{
    pad.rotation.y=step===1?t*Math.PI*4:0;
    spindle.rotation.y=step===1?-t*Math.PI*3:0;
    sweep.visible=step===1;
    conditioner.rotation.y=step===1?-.75+.65*t:-1.24;
    slurry.visible=step===1;
    const lower=THREE.MathUtils.smoothstep(t,.54,1);
    carrier.position.y=step===0?THREE.MathUtils.lerp(1.57,1.383,lower):step===1?1.383:
      THREE.MathUtils.lerp(1.383,1.61,THREE.MathUtils.smoothstep(t,0,.26));
    rinse.visible=inspection&&step===2&&t>=.65;
    cleaner.visible=inspection;
    cleaner.position.y=step===2?1.61-.29*THREE.MathUtils.smoothstep(t,.64,.79):1.61;
    brushes.forEach((brush,i)=>{brush.rotation.z=step===2?(i===0?1:-1)*Math.max(0,t-.70)*36:0;});
    const transfer=THREE.MathUtils.smoothstep(t,.26,.62);
    const release=THREE.MathUtils.smoothstep(t,0,.26),seat=THREE.MathUtils.smoothstep(t,.62,.78);
    sample.position.set(step===2?THREE.MathUtils.lerp(.65,-.80,transfer):.65,
      step===0?THREE.MathUtils.lerp(1.447,1.254,lower):step===1?1.254:1.254+.23*release-.164*seat,-.66);
    sample.rotation.x=step===1?Math.PI:step===0?Math.PI*THREE.MathUtils.smoothstep(t,0,.54):Math.PI*(1-release);
    sample.rotation.y=step===1?-t*Math.PI*3:0;
  };
}
function packageTool(fixed,cover,accent,signal,addDetails){
  const dicingTable=groupAt(fixed,-.70,0,-.65);
  const frame=groupAt(dicingTable);
  ring(frame,steel,0,1.277,0,.42);
  drum(frame,slateBlue,0,1.274,0,.393,.022);
  drum(dicingTable,dark,0,1.19,0,.44,.14);
  const clamps=[-1,1].map(side=>{
    const clamp=groupAt(dicingTable,side*.44,1.28,0);
    box(clamp,steel,side*.024,0,0,.095,.086,.20);
    box(clamp,polished,-side*.032,.045,0,.11,.045,.16);
    return clamp;
  });
  const saws=[-1,1].map(side=>{
    const head=groupAt(fixed,-.70+side*.128,1.51,-.65);
    const blade=drum(head,polished,0,0,0,.186,.023);
    blade.rotation.z=Math.PI/2;
    drum(head,steel,side*.097,0,0,.105,.176).rotation.z=Math.PI/2;
    box(head,dark,side*.198,.042,-.027,.24,.27,.28);
    const coolant=groupAt(head);
    for(const z of [-.083,.083]){
      box(head,steel,0,-.012,z,.070,.052,.042);
      box(coolant,signal,0,-.101,z,.013,.146,.015);
    }
    return {head,coolant};
  });
  const kerfs=[-.128,.128].map(x=>box(dicingTable,dark,x,1.313,0,.014,.007,.53));
  box(fixed,steel,0,2.18,-.95,2.77,.17,.38);
  const head=groupAt(fixed,.5,1.83,-.65);
  box(head,accent,0,.14,-.18,.36,.30,.50);
  drum(head,steel,0,-.09,.01,.07,.24);
  const die=box(head,signal,0,-.236,.01,.119,.023,.097);
  const eject=drum(fixed,polished,-.70,1.244,-.65,.023,.108);
  box(fixed,steel,.98,1.19,-.65,.76,.16,.65);
  box(fixed,slateBlue,.93,.94,-1.20,1.23,.57,.51);
  for(const x of [.77,1.00,1.23]){
    for(const z of [-.86,-.65,-.44])box(fixed,accent,x,1.29,z,.136,.042,.112);
  }
  for(const [x,height] of [[-.84,2.13],[.88,2.41]]){
    box(cover,shell,x,height,-.73,1.62,.19,1.70);
    box(cover,slateBlue,x,1.47,.123,1.51,.37,.073);
    box(cover,glass,x,(height+1.64)/2,.149,1.41,height-1.67,.036);
    for(const side of [-1,1])box(cover,shell,x+side*.75,(height+1.10)/2,-.70,.14,height-1.10,1.67);
  }
  addDetails({dicingTable,clamps,saws,head});
  return (step,t,sample,inspection)=>{
    for(const [i,{head,coolant}] of saws.entries()){
      head.position.z=step===1?-.65:-.55+i*.13;
      head.position.y=step===1?1.476:1.82;
      coolant.visible=inspection&&step===1;
    }
    for(const kerf of kerfs){
      kerf.visible=inspection&&step>0;
      kerf.scale.z=.52*(step===1?t:1);
      kerf.position.z=-.26+kerf.scale.z*.50;
    }
    const travel=THREE.MathUtils.smoothstep(t,.18,.87);
    head.position.x=step===2?-.70+1.68*travel:.98;
    head.position.y=step===2?1.55+.33*Math.sin(Math.PI*travel):1.86;
    eject.visible=inspection&&step===2;
    eject.position.y=1.228+.086*Math.max(0,1-Math.abs(t-.15)*6);
    die.visible=step===2&&t>=.15&&t<.93;
    const mount=THREE.MathUtils.smoothstep(t,.06,.67);
    dicingTable.position.z=step===0?-.39:step===1?-.39-.52*t:-.91+.26*THREE.MathUtils.smoothstep(t,0,.18);
    frame.position.set(step===0?-.49*(1-mount):0,step===0?.19*(1-mount):0,0);
    clamps.forEach((clamp,i)=>{
      clamp.position.x=(i===0?-1:1)*(.44+(step===0?.11*(1-THREE.MathUtils.smoothstep(t,.67,.96)):0));
    });
    sample.position.set(-.70+frame.position.x,1.295+frame.position.y,dicingTable.position.z);
  };
}
function finalTest(fixed,cover,accent,signal,addDetails){
  const trays=groupAt(fixed,0,1.16,-.69);
  for(const [x,z,material] of [[-1.10,0,accent],[1.10,-.32,trayColors[0]],[1.10,.29,trayColors[1]]]){
    box(trays,steel,x,0,z,.73,.11,.52);
    for(let i=0;i<6;i++){
      if(i===1)continue;
      box(trays,material,x+(i%3-1)*.19,.088,z+(Math.floor(i/3)-.5)*.20,.118,.042,.12);
    }
  }
  box(fixed,dark,0,1.19,-.69,.65,.16,.61);
  box(fixed,accent,0,1.285,-.69,.22,.075,.20);
  const contacts=groupAt(fixed);
  for(const x of [-.06,-.02,.02,.06])for(const z of [-.06,.06]){
    box(contacts,carrierAmber,x,1.324,-.69+z,.016,.019,.022);
  }
  batchBoxes(contacts);
  const route=groupAt(fixed);
  const signalStart=new THREE.Vector3(0,1.617,-1.15),signalEnd=new THREE.Vector3(0,1.333,-.69);
  link(route,signal,signalStart,signalEnd,.011);
  const pulse=drum(route,signal,0,0,0,.029,.071);
  box(fixed,steel,0,2.08,-.78,3.07,.13,.44);
  box(fixed,steel,0,1.10,-1.49,1.39,1.42,.52);
  box(fixed,dark,0,1.61,-1.20,1.23,.28,.08);
  for(let i=0;i<7;i++)box(fixed,polished,(i-3)*.148,1.64,-1.151,.09,.106,.031);
  for(const x of [-.36,.36]){
    link(fixed,slateBlue,new THREE.Vector3(x,1.61,-1.15),new THREE.Vector3(x*.66,1.30,-.94),.022);
  }
  const arm=groupAt(fixed,-1.1,1.78,-.69);
  box(arm,accent,0,.16,0,.29,.33,.35);
  drum(arm,steel,0,-.081,0,.051,.25);
  const packagePart=box(arm,dark,0,-.23,0,.118,.042,.12);
  const sorted=groupAt(fixed);
  const pass=box(sorted,trayColors[0],1.10,1.248,-1.11,.118,.042,.12);
  const review=box(sorted,trayColors[1],1.10,1.248,-.50,.118,.042,.12);
  const waiting=box(sorted,dark,0,1.347,-.69,.118,.042,.12);
  const readout=box(groupAt(fixed),signal,.54,1.53,.13,.31,.11,.036);
  box(cover,shell,0,2.28,-.69,3.55,.24,1.61);
  box(cover,glass,0,1.75,.147,1.35,.69,.046);
  for(const x of [-1.08,1.08]){
    box(cover,shell,x,1.83,.126,.72,.61,.086);
    box(cover,dark,x,1.45,.163,.71,.20,.067);
  }
  box(cover,accent,0,2.11,.17,3.26,.075,.026);
  for(const x of [-1.53,1.53])box(cover,shell,x,1.64,-.65,.30,1.42,1.57);
  addDetails({trays,arm});
  return (step,t,_sample,inspection)=>{
    const move=THREE.MathUtils.smoothstep;
    const transfer=move(t,.15,.70);
    const toPass=move(t,.03,.31),back=move(t,.36,.61),toReview=move(t,.65,.93);
    const raised=Math.sin(Math.PI*toPass)*.27+Math.sin(Math.PI*back)*.31+Math.sin(Math.PI*toReview)*.29;
    const reach=toPass-back+toReview;
    arm.position.x=step===0?-1.10*(1-transfer):step===1?0:1.10*reach;
    arm.position.z=-.69+(step===0?-.10*(1-transfer):step===2?-.42*(toPass-back)+.19*toReview:0);
    arm.position.y=step===0?1.48+.31*move(t,.04,.28):
      step===1?1.79-.217*move(t,0,.45):1.573+raised-.095*reach;
    packagePart.visible=step===1||step===0&&t>.06||step===2&&(t<.34||t>=.63&&t<.95);
    sorted.visible=inspection&&step===2;
    pass.visible=t>=.34;
    review.visible=t>=.95;
    waiting.visible=t>=.44&&t<.63;
    route.visible=inspection&&step===1&&t>.50;
    pulse.position.copy(signalStart).lerp(signalEnd,(1-Math.cos(t*Math.PI*12))/2);
    readout.visible=step===1;
    readout.scale.y=.077+.14*t;
  };
}

const toolBuilders=[stocker,deposition,lithography,etch,metrology,prober,cleanTool,track,implant,cmp,packageTool,finalTest];
const signHeights=[2.97,2.17,3.03,2.78,2.53,1.97,2.38,2.35,2.31,2.40,2.36,2.19];
const waferCenters=[-.72,.79,euvExposure.x,.67,.67,.67,.62,-.78,.81,.65,-.70,0];
const waferDepths=[-.72,-.68,euvExposure.z,-.71,-.67,-.67,-.70,-.65,-.69,-.66,-.65,-.69];

function machine(parent,s,index,contact) {
  const mount=groupAt(parent,s.x+Math.sign(s.x)*.9,0,s.z);
  mount.name=s.id;
  mount.rotation.y=s.x<0?Math.PI/2:-Math.PI/2;
  const root=groupAt(mount),fixed=groupAt(root),cover=groupAt(root);
  const isEuv=index===2;
  const shadow=new THREE.Mesh(new THREE.PlaneGeometry(isEuv?6.3:4.8,3.1),contact);
  shadow.rotation.x=-Math.PI/2;shadow.position.set(0,.009,-.95);root.add(shadow);
  const accent=new THREE.MeshStandardMaterial({color:s.color,roughness:.5});
  const signal=lit(s.color);
  const lamp=lit(0x559d91);
  if(!isEuv){
    box(fixed,steel,0,.17,-.72,3.56,.34,2.25);
    box(fixed,shell,0,.60,-.66,3.40,.58,1.85);
  }
  box(fixed,steel,0,1.11,.86,.77,.095,.69);
  box(fixed,dark,1.48,1.35,.22,.43,.57,.22);
  box(fixed,lit(0x58acc0),1.48,1.46,.34,.35,.23,.023);
  for(let i=0;i<3;i++)box(fixed,steel,1.36+i*.12,1.29,.34,.064,.048,.021);
  box(fixed,lamp,1.54,1.75,-.20,.14,.18,.14);
  box(fixed,steel,1.54,1.64,-.20,.11,.12,.11);
  for(let i=0;i<5;i++)box(fixed,steel,-1.13+i*.13,.62,.27,.08,.055,.018);
  const assemblies=[];
  let anchors;
  const action=toolBuilders[index](fixed,cover,accent,signal,parts=>{anchors=parts;});
  function loadAssemblies(){
    if(!assemblies.length){
      assemblies.push(...(isEuv?buildNxeAssemblies(fixed,anchors):buildProcessAssemblies(s.id,fixed,anchors)));
    }
    return assemblies;
  }
  batchBoxes(fixed);
  batchBoxes(cover);
  const label=sign(root,s.name,s.id,'#'+s.color.toString(16).padStart(6,'0'),-.16,signHeights[index],isEuv?.302:.18,1.77);
  const wafer=buildWafer(root);
  const arm=box(root,accent,0,1.24,-.45,.60,.043,.13);
  const pick=box(root,dark,0,signHeights[index]/2,-.47,isEuv?5.22:3.55,signHeights[index]+.40,1.95);
  pick.visible=false;
  return {mount,root,cover,label,pick:[pick],wafer,arm,lamp,action,index,assemblies,loadAssemblies,assemblyFocus:''};
}

export function poseTool(machine,step,t,active,inspection=false,operation=''){
  const {index,wafer,arm,action}=machine;
  const atProcess=step===0?t:step===1||inspection&&index!==1?1:1-t;
  wafer.visible=index!==0&&index!==11&&active;
  wafer.position.set(THREE.MathUtils.lerp(-.73,waferCenters[index],atProcess),1.295,waferDepths[index]);
  wafer.rotation.set(0,0,0);
  action(active?step:0,active?t:0,wafer,inspection,operation);
  if(inspection)machine.loadAssemblies();
  for(const {id,groups} of machine.assemblies){
    const visible=inspection&&(!machine.assemblyFocus||machine.assemblyFocus===id);
    for(const group of groups)group.visible=visible;
  }
  arm.visible=active&&wafer.visible&&index!==2&&step===0&&t>.05&&t<.87;
  arm.position.x=wafer.position.x-.31;
  arm.position.z=wafer.position.z;
}
function agent(parent,color,x) {
  const person=new THREE.Group(); parent.add(person);
  const suit=new THREE.MeshStandardMaterial({color,roughness:.7});
  const body=new THREE.Mesh(rigGeometry,suit);body.position.y=1.04;body.scale.set(1.55,1.24,1);person.add(body);
  const head=new THREE.Mesh(rigGeometry,shell);head.position.y=1.52;head.scale.set(1.04,.69,1);person.add(head);
  box(person,dark,0,1.54,.114,.166,.075,.031);
  const legs=[],arms=[];
  for(const side of [-1,1]){
    const leg=new THREE.Group();leg.position.set(side*.10,.79,0);person.add(leg);
    box(leg,suit,0,-.28,0,.15,.55,.17);
    box(leg,steel,0,-.59,.048,.17,.13,.25);
    legs.push(leg);
    const arm=new THREE.Group();arm.position.set(side*.207,1.21,0);person.add(arm);
    box(arm,suit,0,-.17,0,.13,.37,.14);box(arm,shell,0,-.37,0,.10,.12,.11);
    arms.push(arm);
  }
  const shadow=new THREE.Mesh(new THREE.CircleGeometry(.40,18),new THREE.MeshBasicMaterial({color:0x294b53,transparent:true,opacity:.17,depthWrite:false}));
  shadow.rotation.x=-Math.PI/2;shadow.scale.set(1,.62,1);shadow.position.y=.008;
  parent.add(shadow);
  return {person,legs,arms,shadow,x};
}
function pod(parent,hue) {
  const trolley=new THREE.Group();parent.add(trolley);
  const car= new THREE.MeshStandardMaterial({color:hue, metalness:.16, roughness:.32});
  box(trolley,steel,0,.096,0,.42,.16,.52);
  box(trolley,shell,0,-.125,0,.73,.26,.76);
  box(trolley,dark,0,-.21,.01,.60,.09,.59);
  for(const x of [-.33,.33])box(trolley,shell,x,-.29,0,.082,.26,.65);
  box(trolley,lit(hue),0,-.15,.384,.19,.034,.018);
  const hoist=groupAt(trolley);
  for(const x of [-.11,.11])box(hoist,steel,x,0,0,.024,1,.052);
  const carrier=groupAt(trolley);
  foup(carrier,car,0,0,0);
  box(carrier,steel,0,.309,0,.31,.064,.19);
  batchBoxes(trolley);
  batchBoxes(hoist);
  batchBoxes(carrier);
  return {trolley,hoist,carrier};
}
function corridor(root) {
  const floor = new THREE.MeshStandardMaterial({map:gridTexture(), roughness:.74});
  const wall = new THREE.MeshStandardMaterial({color:0xdbe9e9,roughness:.7});
  const beam = new THREE.MeshStandardMaterial({color:0x9db4ba,roughness:.62});
  const white = new THREE.MeshBasicMaterial({color:0xe9ffff});
  const stripe = new THREE.MeshBasicMaterial({color:0x5b9da4});
  const garden = new THREE.MeshStandardMaterial({color:0x9dbba0,roughness:1});
  const foliage = new THREE.MeshStandardMaterial({color:0x639988,roughness:1});
  const trunk = new THREE.MeshStandardMaterial({color:0x8d7161});
  const staticBits = groupAt(root);staticBits.name='Cleanroom Structure';
  const yard=groupAt(root);yard.name='Campus';
  box(staticBits,floor,0,-.14,0,22,.28,54);
  box(staticBits,beam,0,-.35,0,22.4,.3,54.4);
  box(yard,garden,0,-.54,0,44,.08,66);
  for(const x of [-2.55,2.55])box(staticBits,stripe,x,.004,0,.065,.008,49.2);
  for(const x of [-10.95,10.95]){
    box(staticBits,wall,x,.45,0,.16,.90,54);
    box(staticBits,wall,x,4.1,0,.20,1.05,54);
    box(staticBits,glass,x,2.26,0,.06,2.73,54);
    for(let z=-25;z<=25;z+=5)box(staticBits,beam,x,2.25,z,.23,3.5,.14);
    for(let z=-23;z<=23;z+=4){
      box(staticBits,beam,x*.90,.006,z,.74,.014,1.08);
      for(let i=0;i<5;i++)box(staticBits,steel,x*.90,.016,z+(i-2)*.18,.60,.010,.038);
    }
    for(let z=-24;z<=24;z+=8){
      box(yard,trunk,x*1.31,.67,z,.23,2.6,.23);
      for(let i=0;i<3;i++){
        const crown=new THREE.Mesh(crownGeometry,foliage);
        crown.position.set(x*1.31+(i-1)*.72,2.36+(i%2)*.35,z+(i-1)*.31);
        crown.scale.set(1.02,.92,.82);yard.add(crown);
      }
    }
  }
  for(const z of [-26.92,26.92]){
    box(staticBits,wall,0,2.30,z,22,4.60,.20);
    for(const x of [-6.5,0,6.5]){
      box(staticBits,beam,x,1.28,z*.989,2.38,2.54,.09);
      box(staticBits,shell,x,1.18,z*.984,2.12,2.30,.065);
      box(staticBits,dark,x,1.65,z*.980,1.65,.54,.055);
      box(staticBits,steel,x,1.1,z*.976,.025,2.1,.044);
    }
  }
  const ceiling=groupAt(root);ceiling.name='Ceiling and Filter Grid';
  box(ceiling,wall,0,4.76,0,22,.12,54);
  for(let z=-24;z<=24;z+=4){
    box(ceiling,beam,0,4.68,z,22,.14,.16);
    for(const x of [-7.8,0,7.8])box(ceiling,white,x,4.58,z,3.3,.07,.35);
  }
  for(const x of [-4.2,4.2]){
    box(staticBits,steel,x,4.28,0,.21,.12,40.2);
    box(staticBits,beam,x,4.37,0,.13,.06,40.2);
    for(let z=-20;z<=20;z+=4){
      box(staticBits,steel,x,4.51,z,.086,.30,.09);
      box(staticBits,beam,x,4.60,z,.52,.08,.15);
    }
  }
  for(const z of [-20,20]){
    box(staticBits,steel,0,4.28,z,8.5,.12,.21);
    for(const x of [-2.1,0,2.1])box(staticBits,steel,x,4.51,z,.09,.30,.086);
  }
  // The back end has a separate tray conveyor. Product travels in trays after dicing.
  box(staticBits,steel,6.91,1.04,16.0,.98,.23,9.6);
  box(staticBits,beam,6.91,1.27,16.0,1.08,.11,9.8);
  for(const x of [6.43,7.39])box(staticBits,glass,x,1.51,16.0,.037,.43,9.6);
  for(const z of [12.3,15,17.5,19.9])box(staticBits,steel,6.91,.54,z,.55,.89,.26);
  const trayLine=groupAt(staticBits);trayLine.name='Back End Tray Conveyor';
  box(trayLine,steel,6.91,1.33,16,.76,.055,9.4);
  for(const x of [2.7,9.0])box(staticBits,beam,x,1.72,8,.12,3.40,.13);
  box(staticBits,glass,5.85,2.37,8,6.2,1.91,.045);
  box(staticBits,stripe,6.4,.01,8,7.3,.014,.13);
  // Receiving pass-through and a small gowning vestibule leave the main aisle open.
  for(const x of [-8,-6.65,-5.30]){
    box(staticBits,wall,x,1.24,24.6,1.16,2.34,1.17);
    box(staticBits,beam,x+.38,1.24,23.99,.045,.32,.03);
  }
  box(staticBits,steel,-5.95,.53,22.63,3.14,.13,.63);
  for(const [text,sub,x,z,angle,width] of [
    ['晶圆制造','MOONTOWN  /  FAB 01',0,-26.77,0,4],
    ['更衣入口','GOWNING',-6.55,23.99,Math.PI,2.7],
    ['封装与终测','ASSEMBLY & TEST',6,8.07,0,3.1],
  ]){
    const group=groupAt(staticBits,x,0,z);group.rotation.y=angle;
    sign(group,text,sub,'#80c6ca',0,3.4,0,width);
  }
  batchBoxes(staticBits);
  batchBoxes(ceiling);
  batchBoxes(yard);
  return {ceiling,yard,structure:staticBits};
}
function batchBoxes(group){
  const batches=new Map();
  for(const mesh of group.children){
    if(mesh.geometry!==boxGeometry||mesh.material.transparent)continue;
    if(!batches.has(mesh.material))batches.set(mesh.material,[]);
    batches.get(mesh.material).push(mesh);
  }
  for(const [material,meshes] of batches){
    if(meshes.length<2)continue;
    const batch=new THREE.InstancedMesh(boxGeometry,material,meshes.length);
    meshes.forEach((mesh,i)=>{mesh.updateMatrix();batch.setMatrixAt(i,mesh.matrix);});
    group.remove(...meshes);group.add(batch);
  }
}
export function buildFab() {
  const root=new THREE.Group();
  root.name='MoonTown Fab';
  const hall=groupAt(root);hall.name='Cleanroom';
  const {ceiling,yard,structure}=corridor(hall);
  const facilities=buildFacilities({box,drum,groupAt,link,sign,batchBoxes});root.add(facilities.root);
  const shading=document.createElement('canvas');
  shading.width=shading.height=64;
  const ctx=shading.getContext('2d');
  const edge=ctx.createRadialGradient(32,32,11,32,32,32);
  edge.addColorStop(0,'#234c5990');edge.addColorStop(1,'#234c5900');
  ctx.fillStyle=edge;ctx.fillRect(0,0,64,64);
  const contact=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(shading),transparent:true,depthWrite:false});
  const machines=stations.map((s,index)=>machine(hall,s,index,contact));
  const agents=[agent(hall,0xbadbe7,-1.95),agent(hall,0xe1d9ba,1.95)];
  const pods=[0x138d96,0xe29f3c,0x7c76b7].map(hue=>pod(hall,hue));
  const trays=pods.map((_,i)=>{
    const tray=groupAt(hall,6.91,1.40,12);
    box(tray,steel,0,0,0,.61,.070,.56);
    for(const x of [-.16,0,.16])for(const z of [-.16,0,.16]){
      box(tray,trayColors[i],x,.061,z,.104,.064,.105);
    }
    tray.visible=false;
    return tray;
  });
  const blocks=stations.map((s,i)=>({minX:s.x<0?-7.11:3.93,maxX:s.x<0?-3.93:7.11,minZ:s.z-(i===2?2.63:2.01),maxZ:s.z+(i===2?2.63:2.01)}));
  blocks.push({minX:6.37,maxX:7.45,minZ:11.1,maxZ:20.9},{minX:-8.6,maxX:-4.69,minZ:22.27,maxZ:25.19});
  return {root,hall,ceiling,yard,structure,facilities,machines,agents,pods,trays,blocks};
}
