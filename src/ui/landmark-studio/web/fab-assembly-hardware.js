import * as Rend from './vendor/moonrend-v1.js';

// Public hardware topology, with illustrative dimensions and routing.
const materials=Object.fromEntries(Object.entries({
  frame:0x263944, body:0x81919a, steel:0xb9c3c9, zinc:0xd4d9db,
  black:0x253034, brass:0xb59461, water:0x5b9bbb, return:0x51737e,
  data:0x343a47, power:0xc8a359, display:0x9bbba9,
}).map(([key,color])=>[key,new Rend.MeshStandardMaterial({
  color,metalness:['steel','zinc','brass'].includes(key)?.28:.08,roughness:.48,
})]));
const geometries={
  box:new Rend.BoxGeometry(),
  tube:new Rend.CylinderGeometry(1,1,1,10),
  hex:new Rend.CylinderGeometry(1,1,1,6),
};
const yAxis=new Rend.Vector3(0,1,0);
const vector=values=>new Rend.Vector3(...values);

function hardware(parent,name){
  const group=new Rend.Group();
  group.name=name;parent.add(group);
  const batches=new Map();
  const matrix=new Rend.Matrix4(), size=new Rend.Vector3(), orientation=new Rend.Quaternion();
  let count=0;
  function add(shape,material,at,scale,rotation=orientation.identity()){
    const key=shape+'/'+material;
    if(!batches.has(key))batches.set(key,{shape,material,items:[]});
    matrix.compose(vector(at),rotation,size.set(...scale));
    batches.get(key).items.push(matrix.clone());
    count++;
  }
  const box=(m,x,y,z,w,h,d)=>add('box',m,[x,y,z],[w,h,d]);
  function cylinder(shape,m,x,y,z,r,h,axis='y'){
    orientation.setFromUnitVectors(yAxis,axis==='z'?vector([0,0,1]):axis==='x'?vector([1,0,0]):yAxis);
    add(shape,m,[x,y,z],[r,h,r],orientation);
  }
  function line(m,r,...points){
    for(let i=1;i<points.length;i++){
      const start=vector(points[i-1]),end=vector(points[i]);
      const delta=end.clone().sub(start);
      const length=delta.length();
      orientation.setFromUnitVectors(yAxis,delta.normalize());
      add('tube',m,start.lerp(end,.5).toArray(),[r,length,r],orientation);
    }
  }
  function screws(x,y,z,w,h){
    for(const dx of [-w/2,w/2])for(const dy of [-h/2,h/2]){
      cylinder('hex','zinc',x+dx,y+dy,z,.015,.013,'z');
    }
  }
  function plate(x,y,z,w,h,material='body'){
    box(material,x,y,z,w,h,.052);
    screws(x,y,z+.035,w*.82,h*.76);
  }
  function flange(x,y,z,r,axis='z'){
    cylinder('tube','steel',x,y,z,r,.035,axis);
    cylinder('tube','black',x,y,z+(axis==='z'?.025:0),r*.68,.021,axis);
    for(let i=0;i<6;i++){
      const a=i*Math.PI/3, dx=Math.cos(a)*r*.82,dy=Math.sin(a)*r*.82;
      cylinder('hex','zinc',x+(axis==='x'?0:dx),y+(axis==='y'?0:axis==='x'?dx:dy),
        z+(axis==='z'?.024:dy),.012,.020,axis);
    }
  }
  function vents(x,y,z,w,rows){
    for(let i=0;i<rows;i++)box('black',x,y-i*.034,z,w,.012,.013);
  }
  function connectors(x,y,z,columns,spacing){
    for(let i=0;i<columns;i++){
      const at=x+i*spacing;
      box('black',at,y,z,.048,.053,.021);
      box('brass',at,y,z+.014,.030,.027,.010);
    }
  }
  function boltCircle(x,y,z,r,count){
    for(let i=0;i<count;i++){
      const angle=i*Math.PI*2/count;
      cylinder('hex','zinc',x+r*Math.cos(angle),y,z+r*Math.sin(angle),.013,.019);
    }
  }
  function finish(){
    for(const {shape,material,items} of batches.values()){
      const mesh=new Rend.InstancedMesh(geometries[shape],materials[material],items.length);
      items.forEach((matrix,index)=>mesh.setMatrixAt(index,matrix));
      mesh.computeBoundingSphere();
      group.add(mesh);
    }
    return {group,count};
  }
  return {box,cylinder,line,screws,plate,flange,vents,connectors,boltCircle,finish};
}

export function addAssembly(assemblies,id,label,step,aim,direction,description,builder){
  const groups=[],entry={id,label,step,aim,direction,description,groups,count:0};
  const on=(anchor,name,draw)=>{
    const kit=hardware(anchor,name);
    draw(kit);
    const {group,count}=kit.finish();
    group.visible=false;
    groups.push(group);
    entry.count+=count;
  };
  builder(on);
  assemblies.push(entry);
}
