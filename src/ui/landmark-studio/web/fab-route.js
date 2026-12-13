// Teaching itinerary. The mask stays on during implantation and is stripped afterward.
// The visits reuse the same bays across process layers; dwell times are for the scene.
// Each visit lists its station, label, starting chapter, and optional track operation.
const itinerary=[
  ['晶圆准备',[
    ['ST-01','晶圆入库',0],['WC-07','预清洗',1],['DP-02','器件薄膜沉积',1],
  ]],
  ['器件图形',[
    ['CT-08','器件层涂胶与预烘',0,'coat'],['LI-03','器件层曝光',2],['CT-08','器件层烘烤与显影',2,'develop'],
    ['ET-04','图形转移',2],['WC-07','去胶后清洗',1],['IN-05','刻蚀后量测',1],
  ]],
  ['掺杂窗口',[
    ['CT-08','注入掩模涂胶与预烘',0,'coat'],['LI-03','注入掩模曝光',2],['CT-08','注入掩模烘烤与显影',2,'develop'],
    ['IM-09','掩模离子注入',2],['WC-07','注入后去胶与清洗',1],
  ]],
  ['互连与平坦化',[
    ['DP-02','互连薄膜沉积',1],['CP-10','平坦化与抛后清洗',1],['IN-05','平坦化量测',1],
  ]],
  ['测试与封装',[
    ['TE-06','晶圆探针测试',2],['PK-11','划片贴装与封装',1],['FT-12','成品测试',1],
  ]],
];

const end=20;
const railWidth=8.4;
const circumference=80+railWidth*2;
const dwell=6;
const clearance=1.9;
const speed=6;
const mod=value=>((value%circumference)+circumference)%circumference;

export function railPosition(distance){
  const d=mod(distance);
  if(d<40)return {x:-4.2,z:end-d,heading:Math.PI};
  if(d<40+railWidth)return {x:d-40-4.2,z:-end,heading:Math.PI/2};
  if(d<80+railWidth)return {x:4.2,z:d-40-railWidth-end,heading:0};
  return {x:4.2-(d-80-railWidth),z:end,heading:-Math.PI/2};
}

export function makeRoute(stations){
  return itinerary.flatMap(([section,steps])=>steps.map(([id,label,chapter,operation])=>{
    const station=stations.findIndex(tool=>tool.id===id);
    if(station<0)throw new Error('Missing fab station '+id);
    const {x,z}=stations[station];
    const stop=x<0?end-z:40+railWidth+end+z;
    return {id,station,stop,label,chapter,operation,section};
  }));
}

export function startLots(visits){
  return ['ST-01','LI-03','TE-06'].map(id=>{
    const index=visits.findIndex(visit=>visit.id===id);
    return {index,distance:visits[index].stop,local:0,remaining:0,transfer:false,queued:false,completed:0};
  });
}

export function tickRoutes(visits,lots,dt){
  const previous=lots.map(lot=>lot.distance);
  for(const [i,lot] of lots.entries()){
    if(!lot.transfer){
      lot.local=Math.min(dwell,lot.local+dt);
      if(lot.local<dwell)continue;
      const next=visits[(lot.index+1)%visits.length];
      lot.remaining=mod(next.stop-lot.distance);
      lot.transfer=true;
    }
    const gap=Math.min(...previous.filter((_,j)=>i!==j).map(other=>mod(other-previous[i])));
    const moved=Math.min(lot.remaining,speed*dt,Math.max(0,gap-clearance));
    lot.queued=moved<.01&&lot.remaining>.02;
    lot.distance=mod(lot.distance+moved);
    lot.remaining-=moved;
    if(lot.remaining>1e-7)continue;
    lot.index=(lot.index+1)%visits.length;
    lot.distance=visits[lot.index].stop;
    if(lot.index===0)lot.completed++;
    lot.local=0;
    lot.transfer=false;
    lot.queued=false;
  }
}

export function routeView(visits,lot){
  const visit=visits[lot.index];
  const nextIndex=(lot.index+1)%visits.length;
  const next=visits[nextIndex];
  const pose=railPosition(lot.distance);
  const packing=visit.id==='PK-11'&&lot.transfer;
  const packages=packing||visit.id==='FT-12'&&!lot.transfer;
  const lower=lot.transfer||packages?0:Math.min(lot.local/1.15,1,(dwell-lot.local)/1.15);
  const lowering=.27+2.40*lower*lower*(3-2*lower);
  const travelDistance=mod(next.stop-visit.stop);
  const progress=lot.transfer?1-lot.remaining/travelDistance:lot.local/dwell;
  return {...pose,step:visit.station,operation:visit.operation,destination:lot.transfer?next.label:visit.label,
    destinationIndex:lot.transfer?nextIndex:lot.index,
    local:lot.local,transfer:lot.transfer,queued:lot.queued,lowering,
    packages,empty:packages||visit.id==='FT-12',packageZ:packages?(packing?Math.min(20,pose.z):20):12,
    phase:(lot.index+progress*.92)/visits.length};
}

export function remainingTransportPath(visits,lot,state){
  if(!state.transfer||lot.remaining<=1e-7)return [];
  if(state.packages){
    return [[6.91,1.38,state.packageZ],[6.91,1.38,20]];
  }
  const next=visits[state.destinationIndex];
  const corners=[40,40+railWidth,80+railWidth,circumference]
    .map(corner=>mod(corner-lot.distance))
    .filter(distance=>distance>1e-7&&distance<lot.remaining-1e-7)
    .sort((a,b)=>a-b);
  const points=[state,...corners.map(distance=>railPosition(lot.distance+distance)),railPosition(next.stop)];
  return points.map(({x,z})=>[x,4.42,z]);
}
