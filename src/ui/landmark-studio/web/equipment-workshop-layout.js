// Dock positions and services for representative workshops. Coordinates are on the
// workshop floor, ordered from assembly through release.
const workshopLayouts={
  'DP-02':[[[-16,-2.6],[-6,-2.6],[6,-1.8],[16,.2]],['gas','roughing','gas',null]],
  'LI-03':[[[-15,.3],[-5,-2.8],[6,-2.8],[16,-.7]],['isolation','isolation','roughing',null]],
  'ET-04':[[[-16,-1.1],[-5,-2.1],[6,-2.8],[16,-.5]],['rf','roughing','rf',null]],
  'IN-05':[[[-15,.4],[-5,-1.1],[5,-2.6],[16,.4]],['isolation','optics','optics',null]],
  'TE-06':[[[-16,-1.9],[-6,-.65],[5,-2.6],[16,-1.1]],['thermal','optics','rf',null]],
  'WC-07':[[[-16,.1],[-5,-.65],[6,-2.9],[16,-.2]],['fluid','fluid','dualDrain',null]],
  'CT-08':[[[-16,-2.5],[-6,-2.8],[6,.25],[16,-.95]],['thermal','thermal','dualDrain',null]],
  'IM-09':[[[-15,-2.9],[-5,-1.75],[6,-2.9],[16,.35]],['beam','beam','roughing',null]],
  'CP-10':[[[-16,-.5],[-6,-2.7],[5,-2.2],[16,.15]],['slurry','fluid','slurry',null]],
  'PK-11':[[[-15,-1.7],[-5,.35],[6,-1.35],[16,-2.5]],['optics','optics','dualDrain',null]],
  'FT-12':[[[-16,.4],[-5,-1.6],[5,-.65],[16,-2.6]],['thermal','optics','rf',null]],
};

export function workshopLayout(id){
  const [positions,services]=workshopLayouts[id];
  return Object.fromEntries(['assembly','calibration','test','release'].map((kind,index)=>{
    const [x,z]=positions[index];
    return [kind,{x,z,service:services[index]}];
  }));
}
