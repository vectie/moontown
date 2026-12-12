import * as Rend from './vendor/moonrend-v1.js';
import {buildFab,poseTool,stations} from './fab-model.js?v=13';

// Static, position-only glTF references share the same metre/Y-up coordinates.
// MoonMold derives editable placements from mesh nodes, not from render meshes.
function collectGeometry(roots,coarse,slab){
  const positions=[],indices=[],welded=new Map();
  const instances=new Rend.Matrix4(),matrix=new Rend.Matrix4();
  const point=new Rend.Vector3(),ab=new Rend.Vector3(),ac=new Rend.Vector3();
  const a=new Rend.Vector3(),b=new Rend.Vector3(),c=new Rend.Vector3();
  const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];

  function indexOf(p){
    const values=[Math.fround(p.x),Math.fround(p.y),Math.fround(p.z)];
    const key=values.join(',');
    if(welded.has(key))return welded.get(key);
    const index=positions.length/3;
    positions.push(...values);
    welded.set(key,index);
    values.forEach((v,i)=>{min[i]=Math.min(min[i],v);max[i]=Math.max(max[i],v);});
    return index;
  }
  function triangles(geometry){
    const attribute=geometry.getAttribute('position');
    if(!attribute)return;
    const index=geometry.getIndex();
    const count=index?.count??attribute.count;
    for(let i=0;i<count;i+=3){
      [a,b,c].forEach((v,j)=>v.fromBufferAttribute(attribute,index?index.getX(i+j):i+j).applyMatrix4(matrix));
      if(ab.subVectors(b,a).cross(ac.subVectors(c,a)).lengthSq()<1e-15)continue;
      const face=[indexOf(a),indexOf(b),indexOf(c)];
      if(new Set(face).size===3)indices.push(...face);
    }
  }
  const proxy=new Rend.BoxGeometry();
  if(coarse){
    const bounds=new Rend.Box3();
    for(const root of roots)bounds.expandByObject(root);
    const size=bounds.getSize(point);
    matrix.makeScale(size.x,slab?.32:size.y,size.z);
    const center=bounds.getCenter(point);
    if(slab)center.y=bounds.min.y+.16;
    matrix.setPosition(center);
    triangles(proxy);
  }
  for(const root of coarse?[]:roots){
    root.traverseVisible(mesh=>{
      if(!mesh.isMesh||mesh.material.transparent||mesh.geometry.type==='PlaneGeometry')return;
      const geometry=mesh.geometry;
      const count=mesh.isInstancedMesh?mesh.count:1;
      for(let i=0;i<count;i++){
        matrix.copy(mesh.matrixWorld);
        if(mesh.isInstancedMesh){mesh.getMatrixAt(i,instances);matrix.multiply(instances);}
        triangles(geometry);
      }
    });
  }
  proxy.dispose();
  return {positions:new Float32Array(positions), indices:new Uint32Array(indices),min,max};
}

function makeGlb(groups,coarse){
  const json={asset:{version:'2.0',generator:'MoonTown Fab reference'},
    scene:0,scenes:[{nodes:[]}],nodes:[],meshes:[],bufferViews:[],accessors:[],buffers:[]};
  const binary=[];
  let offset=0;
  let vertices=0,triangles=0;
  function accessor(array,componentType,type,target,min,max){
    const view=json.bufferViews.length;
    const bytes=new Uint8Array(array.buffer,array.byteOffset,array.byteLength);
    json.bufferViews.push({buffer:0,byteOffset:offset,byteLength:bytes.byteLength,target});
    binary.push(bytes);
    offset+=bytes.byteLength;
    const result=json.accessors.length;
    const access={bufferView:view,componentType,type,count:array.length/(type==='VEC3'?3:1)};
    if(min){access.min=min;access.max=max;}
    json.accessors.push(access);
    return result;
  }
  for(const {name,roots,slab} of groups){
    const m=collectGeometry(roots,coarse,slab);
    if(!m.indices.length)throw new Error('Empty fab reference: '+name);
    const position=accessor(m.positions,5126,'VEC3',34962,m.min,m.max);
    const index=accessor(m.indices,5125,'SCALAR',34963);
    const mesh=json.meshes.length;
    json.meshes.push({name,primitives:[{attributes:{POSITION:position},indices:index,mode:4}]});
    json.scenes[0].nodes.push(json.nodes.length);
    json.nodes.push({name,mesh});
    vertices+=m.positions.length/3;
    triangles+=m.indices.length/3;
  }
  json.buffers.push({byteLength:offset});
  const metadata=new TextEncoder().encode(JSON.stringify(json));
  const jsonSize=(metadata.byteLength+3)&~3;
  const headerSize=12+8+jsonSize+8;
  const glb=new Uint8Array(headerSize+offset);
  const view=new DataView(glb.buffer);
  const u32=(at,value)=>view.setUint32(at,value,true);
  u32(0,0x46546c67);u32(4,2);u32(8,glb.byteLength);
  u32(12,jsonSize);u32(16,0x4e4f534a);
  glb.fill(0x20,20,20+jsonSize);
  glb.set(metadata,20);
  u32(headerSize-8,offset);u32(headerSize-4,0x004e4942);
  let next=headerSize;
  for(const bytes of binary){glb.set(bytes,next);next+=bytes.length;}
  if(glb.byteLength>400000||vertices>40000||triangles>40000||groups.length>16)
    throw new Error('MoonMold reference limit: '+[glb.byteLength,vertices,triangles,groups.length].join('/'));
  return {glb,vertices,triangles,nodes:json.nodes.map(node=>node.name)};
}

export function fabReferenceFiles(){
  const model=buildFab();
  model.facilities.root.visible=true;
  model.facilities.show('stack','');
  const shell={name:'Cleanroom / ceiling structure',roots:[model.structure,model.ceiling],slab:true};
  const levels=[...model.facilities.levels].map(([id,root])=>({name:id+' deck',roots:[root],slab:true}));
  const tools=model.machines.map((machine,i)=>{
    poseTool(machine,1,.65,true,true);
    for(const {groups} of machine.assemblies)for(const group of groups)group.visible=false;
    return {name:stations[i].id+' '+stations[i].name,roots:[machine.root]};
  });
  model.root.updateMatrixWorld(true);
  const groups=[
    ['factory-overview',[shell,...levels,...tools],true],
    ['building-and-utilities',[shell,...levels],false],
    ['euv-scanner',[tools[2]],false],
    ['receiving-and-patterning',[0,1,6,7].map(i=>tools[i]),false],
    ['etch-implant-cmp-and-metrology',[3,4,8,9].map(i=>tools[i]),false],
    ['wafer-sort-and-packaging',[5,10,11].map(i=>tools[i]),false],
  ];
  const files=groups.map(([name,items,coarse])=>({name,...makeGlb(items,coarse)}));
  for(const machine of model.machines){
    const items=machine.assemblies.map(({label,groups})=>{
      for(const group of groups)group.visible=true;
      return {name:label,roots:groups};
    });
    if(stations[machine.index].id==='LI-03'){
      // Separate the largest assemblies to stay within MoonMold's GLB limit.
      machine.assemblies.forEach(({id},i)=>{
        files.push({name:'nxe-'+id,...makeGlb([items[i]],false)});
      });
    }else{
      files.push({name:stations[machine.index].id.toLowerCase()+'-assemblies',...makeGlb(items,false)});
    }
  }
  return files;
}
