import * as Rend from './vendor/moonrend-v1.js';

export const decks=[
  {id:'stack',name:'整栋剖面',y:0},
  {id:'fan',name:'风机层',y:5.2},
  {id:'clean',name:'洁净层',y:0},
  {id:'sub',name:'副厂房',y:-4.8},
  {id:'utility',name:'公用层',y:-9.6},
];
export const systems=[
  {id:'air',name:'洁净空气',color:0x57d4c6,detail:'风机和过滤器从顶部送风。地板下的回风经侧井返回风机层。'},
  {id:'exhaust',name:'工艺排气',color:0xdb826a,detail:'设备排气经真空泵和就地处理，再进入独立的厂务排气管。'},
  {id:'water',name:'超纯水',color:0x61aafe,detail:'超纯水由公用层送至湿法设备。供水循环回到水站，工艺排水走单独的废水管。'},
  {id:'power',name:'供电',color:0xf5c870,detail:'配电柜通过母线向风机、真空泵和生产设备供电。亮点表示方向。'},
];
const mat=color=>new Rend.MeshStandardMaterial({color,roughness:.58});
const frame=mat(0x5a7481),panel=mat(0xe6efed),plate=mat(0xa9bbbd),charcoal=mat(0x27404a);
const teal=mat(0x4d9f96),blue=mat(0x437fb8),rust=mat(0xbf775c),amber=mat(0xc69d56);
const tracerGeometry=new Rend.SphereGeometry(.16,9,7);

export function buildFacilities({box,drum,groupAt,link,sign,batchBoxes}){
  const root=new Rend.Group();
  root.name='Fab Facilities';
  const levels=new Map();
  function level(id,y,label){
    const level=groupAt(root,0,y,0);
    level.name=label;
    levels.set(id,level);
    box(level,plate,0,-.20,0,22.35,.36,54.30);
    box(level,panel,0,1.45,-26.93,22,.26,.24);
    for(const x of [-10.6,10.6]){
      for(const z of [-26,-13,0,13,26])box(level,frame,x,1.41,z,.24,2.78,.24);
      box(level,frame,x,2.77,0,.19,.14,54);
    }
    const name=groupAt(level,0,2.47,26.85);
    sign(name,label,id.toUpperCase(),'#6aa49e',0,0,0,3.5);
    return level;
  }
  const fan=level('fan',5.2,'风机与过滤');
  const sub=level('sub',-4.8,'真空与排气');
  const utility=level('utility',-9.6,'水务与配电');

  // Fan-filter units serve the overhead plenum. Side ducts return air.
  for(const x of [-7.6,0,7.6]){
    for(const z of [-21,-12,-3,6,15,24]){
      box(fan,panel,x,.27,z,3.25,.53,2.70);
      box(fan,teal,x,.57,z,2.92,.10,2.31);
      drum(fan,charcoal,x+.69,.73,z,.58,.13);
      drum(fan,plate,x+.69,.81,z,.23,.08);
      for(let i=0;i<4;i++)box(fan,frame,x-1.13,.63,z-.66+i*.42,.84,.04,.057);
    }
    box(fan,teal,x,1.37,0,1.33,.66,51.8);
  }

  // Service racks align with manufacturing bays, with separate dry pump and treatment.
  for(const x of [-6.5,6.5]){
    for(const z of [-20,-12,-4,4,12,20]){
      box(sub,frame,x,.32,z,2.71,.16,2.4);
      box(sub,charcoal,x-.49,.68,z,.97,.54,1.75);
      drum(sub,frame,x-.49,.98,z+.28,.45,.15);
      box(sub,panel,x+.75,1.04,z,.98,1.42,1.33);
      box(sub,rust,x+.75,1.24,z+.682,.69,.14,.037);
      box(sub,teal,x+.77,1.83,z,.43,.20,.58);
      box(sub,frame,x,2.31,z,.16,.20,2.83);
    }
    box(sub,frame,x,2.61,0,.37,.22,51.2);
    box(sub,rust,x-.35,2.13,0,.22,.18,51.4);
    box(sub,blue,x+.54,2.42,0,.23,.20,51.4);
    box(sub,amber,x+.96,2.59,0,.19,.17,51.4);
  }

  // Water treatment skids, chilled-water headers and the electrical rooms.
  for(const z of [-19,-13,-7,-1]){
    drum(utility,panel,-6.7,1.25,z,.97,2.27);
    drum(utility,blue,-6.7,2.42,z,.10,.20);
    for(const offset of [-.66,.66]){
      drum(utility,blue,-4.40,.97,z+offset,.30,1.51);
      box(utility,frame,-5.5,.29,z+offset,2.47,.14,.14);
    }
  }
  for(const z of [4,10,16,22]){
    box(utility,frame,-6.4,.21,z,3.03,.26,2.16);
    box(utility,blue,-6.4,.85,z,2.50,1.09,1.71);
    box(utility,panel,-6.4,1.49,z,2.71,.21,1.84);
    drum(utility,charcoal,-6.97,1.62,z,.42,.11);
    drum(utility,charcoal,-5.81,1.62,z,.42,.11);
  }
  for(const z of [-20,-15,-10,-5,0,5,10,15,20]){
    for(const x of [5.2,6.28,7.36]){
      box(utility,panel,x,1.06,z,.96,1.98,1.31);
      box(utility,charcoal,x,1.36,z+.664,.51,.28,.04);
      box(utility,amber,x,1.77,z+.669,.37,.077,.02);
    }
  }
  box(utility,amber,6.25,2.54,0,.32,.22,51.5);
  box(utility,blue,-6.38,2.64,0,.22,.18,51.5);
  for(const level of levels.values())batchBoxes(level);

  const paths={
    air:[[
      [-7.6,6.58,-16],[-7.6,6.58,10],[-7.6,4.68,10],[-7.6,.14,10],[-7.6,-2.55,10],
      [-10.3,-2.55,10],[-10.3,6.58,10],[-10.3,6.58,-16],[-7.6,6.58,-16],
    ]],
    exhaust:[[
      [5.1,1.37,-20],[6.5,-1.8,-20],[6.5,-3.71,-20],[7.25,-3.71,-20],
      [7.25,-2.67,-20],[7.25,-2.67,-25],[10.4,-2.67,-25],[10.4,7.3,-25],
    ]],
    water:[[
      [-6.7,-7.13,-13],[-6.7,-7.13,12],[-6.7,-2.38,12],[-5.1,-2.38,12],[-5.1,1.25,12],
    ],[
      [-6.7,-7.13,12],[-8.8,-7.13,12],[-8.8,-7.13,-13],[-6.7,-7.13,-13],
    ],[
      [-5.1,1.1,12],[-5.9,-3.95,12],[-9.4,-3.95,12],[-9.4,-8.96,12],[-10.4,-8.96,24],
    ]],
    power:[[
      [6.25,-8.54,5],[6.25,-7.06,5],[6.25,-7.06,-12],[6.25,-2.22,-12],[5.1,1.1,-12],
    ],[
      [6.25,-7.06,5],[9.8,-7.06,5],[9.8,6.18,5],[7.6,6.18,5],
    ]],
  };
  const overlay=groupAt(root);
  overlay.name='Utility flow overlays';
  const active=new Map();
  for(const sys of systems){
    const group=groupAt(overlay);
    group.name=sys.id;
    const lineMaterial=new Rend.MeshBasicMaterial({color:sys.color,depthTest:false,depthWrite:false,toneMapped:false});
    const flows=paths[sys.id].map((path,index)=>{
      const points=path.map(p=>new Rend.Vector3(...p));
      // Final water line is a different physical circuit: process drain.
      const material=sys.id==='water'&&index===2?new Rend.MeshBasicMaterial({color:0xc49480,depthTest:false,depthWrite:false}):lineMaterial;
      for(let i=1;i<points.length;i++)link(group,material,points[i-1],points[i],.083).renderOrder=6;
      const curve=new Rend.CurvePath();
      for(let i=1;i<points.length;i++)curve.add(new Rend.LineCurve3(points[i-1],points[i]));
      const dots=Array.from({length:5},()=>{
        const dot=new Rend.Mesh(tracerGeometry,new Rend.MeshBasicMaterial({color:0xfffaf0,toneMapped:false,depthTest:false,depthWrite:false}));
        dot.renderOrder=7;
        group.add(dot);
        return dot;
      });
      return {curve,dots};
    });
    active.set(sys.id,{group,flows});
  }
  function show(deck,id){
    for(const [key,object] of levels)object.visible=deck==='stack'||deck===key;
    for(const [key,{group}] of active)group.visible=key===id;
    overlay.visible=deck==='stack'&&Boolean(id);
  }
  function tick(time,id){
    const entry=active.get(id);
    if(!entry)return;
    for(const {curve,dots} of entry.flows){
      const distance=curve.getLength();
      dots.forEach((dot,i)=>curve.getPointAt((time*3/distance+i/dots.length)%1,dot.position));
    }
  }
  root.visible=false;
  show('stack',null);
  return {root,levels,overlay,show,tick};
}
