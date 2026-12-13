function scalarFields(data) {
  return Object.fromEntries(Object.entries(data).filter(([,value])=>
    value===null||typeof value==='string'||typeof value==='number'||typeof value==='boolean'));
}

// Capture only the changes made by a simulated fault, preserving model identity.
export function applyFixtureFault(root, apply) {
  const baseline=[];
  root.traverse(node=>baseline.push({node,position:node.position.clone(),rotation:node.quaternion.clone(),
    scale:node.scale.clone(),visible:node.visible,data:scalarFields(node.userData)}));
  const restore=()=>{
    for(const state of changes){
      const {node,position,rotation,scale,visible,data,keys}=state;
      if(state.moved)node.position.copy(position);
      if(state.turned)node.quaternion.copy(rotation);
      if(state.resized)node.scale.copy(scale);
      if(state.toggled)node.visible=visible;
      for(const key of keys){
        if(Object.hasOwn(data,key))node.userData[key]=data[key];
        else delete node.userData[key];
      }
    }
  };
  const changes=[];
  let applied=false;
  try {
    apply();
    applied=true;
  } finally {
    for(const state of baseline){
      const {node,position,rotation,scale,visible,data}=state;
      const updated=scalarFields(node.userData);
      const keys=[...new Set([...Object.keys(data),...Object.keys(updated)])].filter(key=>data[key]!==updated[key]);
      const moved=!node.position.equals(position), turned=!node.quaternion.equals(rotation);
      const resized=!node.scale.equals(scale), toggled=node.visible!==visible;
      if(moved||turned||resized||toggled||keys.length)changes.push({...state,moved,turned,resized,toggled,keys});
    }
    if(!applied)restore();
  }
  return restore;
}

export function openEquipmentRecord(serial) {
  const key=`moontown.equipment.rework.1.${serial}`;
  const types=new Set(['failed','repair','retest','release']);
  let state={pending:null,entries:[]};
  try {
    const saved=JSON.parse(localStorage.getItem(key));
    if(Array.isArray(saved?.entries)){
      state={pending:typeof saved.pending==='string'?saved.pending:null,
        entries:saved.entries.filter(entry=>entry&&types.has(entry.type)&&typeof entry.stage==='string').slice(-32)};
    }
  } catch { /* The current workshop still works with an in-memory record. */ }
  function save() {
    try { localStorage.setItem(key,JSON.stringify(state)); } catch { /* Keep this session's entries. */ }
  }
  return {
    get pending(){return state.pending;},
    get entries(){return state.entries;},
    arm(stage){state.pending=stage;save();},
    clear(){state.pending=null;save();},
    add(type,stage,reading){
      const last=state.entries.at(-1);
      if(last?.type===type&&last.stage===stage)return false;
      state.entries=[...state.entries.slice(-31),{type,stage,at:new Date().toISOString(),
        reading:reading?{label:reading.label,value:Number.isFinite(reading.value)?reading.value:null,
          unit:reading.unit,limit:reading.limit,passed:reading.passed}:undefined}];
      save();
      return true;
    },
  };
}
