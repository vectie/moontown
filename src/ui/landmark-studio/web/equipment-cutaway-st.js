import * as THREE from 'three';
import { assembly, rig } from './equipment-cutaway-geometry.js';

const { group, box, drum, ring, link, bolts } = rig;
export const trolleySerial = 'OHT-ST01-0027';

// Axes and clearances are representative. The same drive, hoist and gripper
// geometry is used in the workshop timeline and on the inspection test stand.
export function buildTrolleyMechanics(body) {
  const drive = group(body,'走行轮架');
  box(drive,'steel',0,.26,0,1.28,.18,.54);
  const wheels = [];
  for (const x of [-.47,.47]) {
    drum(drive,'silver',x,.38,0,.065,.87,'z');
    for (const z of [-.45,.45]) {
      const pivot = group(drive,'走行轮',x,.38,z);
      drum(pivot,'rubber',0,0,0,.236,.10,'z');
      drum(pivot,'silver',0,0,Math.sign(z)*.06,.148,.038,'z');
      drum(pivot,'navy',0,0,Math.sign(z)*.086,.065,.018,'z');
      ring(pivot,'steel',0,0,Math.sign(z)*.082,'z',.15);
      for (let i=0;i<5;i++) {
        const theta = Math.PI * 2 * i / 5;
        drum(pivot,'amber',.049*Math.cos(theta),.049*Math.sin(theta),Math.sign(z)*.086,.026,.018,'z');
      }
      wheels.push(pivot);
    }
  }
  for (const x of [-.58,.58]) {
    box(drive,'navy',x,.49,-.19,.14,.10,.17);
    drum(drive,'teal',x,.536,-.22,.135,.059);
  }
  bolts(drive,[[.53,.36,.2],[-.53,.36,.2],[.53,.36,-.2],[-.53,.36,-.2]]);

  const motor = group(body,'走行电机与减速箱');
  box(motor,'navy',-.38,.16,.05,.32,.17,.30);
  drum(motor,'teal',-.45,.27,.075,.195,.20,'z');
  for (let i=0;i<6;i++) drum(motor,'steel',-.45,.27,-.017+i*.032,.213,.012,'z');
  drum(motor,'navy',-.45,.27,-.058,.174,.033,'z');
  armature(motor,-.45,.27,.20);
  const coupling = group(motor,'输出联轴器',-.45,.27,.225);
  drum(coupling,'amber',0,0,0,.133,.094,'z');
  box(coupling,'navy',.042,.018,.05,.036,.025,.012);
  const encoder = group(motor,'编码器盘',-.45,.27,.287);
  drum(encoder,'silver',0,0,0,.127,.023,'z');
  for (let i=0;i<10;i++) {
    const angle = Math.PI * 2 * i / 10;
    box(encoder,'navy',.047*Math.cos(angle),.047*Math.sin(angle),.014,.014,.017,.012);
  }
  box(motor,'amber',-.521,.34,.304,.047,.034,.04);
  box(motor,'steel',-.46,.36,.325,.22,.055,.063);
  link(motor,'rubber',[-.54,.23,-.075],[-.61,.16,-.27],.027);
  link(motor,'rubber',[-.61,.16,-.27],[-.25,.16,-.32],.027);
  bolts(motor,[[-.53,.25,.14],[-.22,.25,.14],[-.53,.25,-.10],[-.22,.25,-.10]],'y',.044);

  const hoist = group(body,'卷筒与双吊带');
  box(hoist,'silver',.15,.064,0,.66,.065,.39);
  drum(hoist,'teal',.13,.162,-.23,.163,.22,'x');
  for (const x of [.048,.092,.136,.18,.224]) drum(hoist,'steel',x,.162,-.23,.175,.02,'x');
  drum(hoist,'silver',.02,.16,0,.051,.57,'x');
  const spools = [];
  const straps = [];
  for (const x of [-.19,.19]) {
    const spool = group(hoist,'卷筒',x,.16,0);
    drum(spool,'amber',0,0,0,.139,.09,'x');
    for (const delta of [-.055,.055]) drum(spool,'navy',delta,0,0,.19,.021,'x');
    box(spool,'pearl',0,.07,.016,.094,.012,.034);
    spools.push(spool);
    const roller = drum(hoist,'steel',x,-.157,.028,.082,.108,'x');
    roller.name = '导向滚轮';
    box(hoist,'navy',x,-.18,.022,.14,.035,.083);
    const strap = box(body,'amber',x,-.36,.024,.074,.3,.022);
    strap.name = '吊带';
    straps.push(strap);
  }
  box(hoist,'navy',.32,.19,.15,.10,.085,.10);
  bolts(hoist,[[-.18,.095,.16],[.40,.095,.16],[-.18,.095,-.16],[.40,.095,-.16]],'y',.05);

  const hook = group(body,'抓具总成',0,-.48,0);
  box(hook,'steel',0,.016,0,.69,.09,.42);
  box(hook,'navy',0,.074,-.06,.34,.088,.22);
  drum(hook,'teal',.03,.09,.086,.09,.18,'x');
  drum(hook,'silver',0,-.029,0,.055,.59,'x');
  box(hook,'amber',0,-.055,.113,.14,.028,.062);
  bolts(hook,[[-.29,.074,-.16],[.29,.074,-.16],[-.29,.074,.16],[.29,.074,.16]],'y',.047);
  const jaws = [-1,1].map(side => {
    const jaw = group(hook,'夹爪',side*.25,-.060,0);
    box(jaw,'navy',0,-.055,0,.079,.156,.30);
    box(jaw,'steel',side*-.058,-.122,0,.191,.055,.29);
    box(jaw,'rubber',side*-.063,-.089,0,.147,.020,.252);
    return jaw;
  });
  return {drive,motor,hoist,wheels,coupling,encoder,spools,straps,hook,jaws};
}

function armature(parent,x,y,z) {
  drum(parent,'silver',x,y,z,.070,.19,'z');
  ring(parent,'amber',x,y,z-.023,'z',.16);
}

export function setTrolleyMotion(parts, wheelAngle, drop, closed) {
  parts.wheels.forEach(wheel => { wheel.rotation.z = wheelAngle; });
  parts.coupling.rotation.z = wheelAngle * 3;
  parts.encoder.rotation.z = wheelAngle * 3;
  parts.spools.forEach(spool => { spool.rotation.x = -(drop-.48) / .07; });
  parts.hook.position.y = -drop;
  parts.straps.forEach(strap => {
    strap.scale.y = drop - .19;
    strap.position.y = -(drop + .19) / 2;
  });
  parts.jaws.forEach((jaw,index) => {
    jaw.position.x = (index === 0 ? -1 : 1) * (.36 - closed * .117);
  });
}

export function buildCutaway() {
  const root = new THREE.Group();
  root.name = trolleySerial;
  const body = group(root,'天车',0,2.8);
  body.scale.setScalar(2);
  const core = buildTrolleyMechanics(body);
  box(body,'navy',0,-.044,0,1.45,.10,.81);
  box(body,'steel',0,.083,-.37,1.38,.25,.047);
  box(body,'navy',.44,.15,-.1,.23,.22,.27);
  for (const x of [-.7,.7]) box(body,'steel',x,.12,0,.054,.35,.77);
  const shell = group(body,'外壳');
  for (const side of [-1,1]) {
    box(shell,'pearl',0,.09,side*.495,1.48,.43,.045);
    box(shell,'teal',0,-.065,side*.523,1.49,.105,.019);
    for (let i=0;i<5;i++) box(shell,'navy',-.61+i*.061,.16,side*.522,.025,.077,.016);
  }
  box(shell,'pearl',0,.32,0,1.46,.055,.94);
  for (const x of [-.738,.738]) box(shell,'pearl',x,.12,0,.046,.38,.95);

  const stand = group(root,'试验支架');
  box(stand,'pearl',0,-.12,0,5.6,.24,3.45);
  box(stand,'steel',0,.012,0,5.34,.024,3.18);
  for (const z of [-.96,.96]) {
    box(stand,'navy',0,3.283,z,4.7,.082,.103);
    box(stand,'amber',0,3.239,z,4.7,.027,.12);
    for (const x of [-2.23,2.23]) {
      box(stand,'steel',x,1.65,z,.15,3.3,.154);
      box(stand,'navy',x,.11,z,.37,.10,.35);
    }
  }
  const foup = group(root,'试验晶圆盒',0,.40,.05);
  box(foup,'teal',0,0,0,1.2,.57,1.17);
  box(foup,'silver',0,-.26,0,1.28,.10,1.24);
  box(foup,'navy',0,.015,.595,.95,.42,.044);
  box(foup,'pearl',0,.34,0,.78,.08,.61);
  for (const x of [-.61,.61]) {
    for (let i=0;i<5;i++) box(foup,'glass',x,-.18+i*.09,0,.04,.026,.96);
  }
  function rest() {
    body.position.x = 0;
    foup.position.y = .4;
    setTrolleyMotion(core,0,.48,0);
  }

  const steps = [
    assembly('轮组','车轴穿过轴承座，行走轮沿轨面滚动，导向轮限制横向偏移。',0,3.61,.43,
      p => { core.drive.position.set(0,.62*(1-p),-.27*(1-p)); },
      p => {
        const travel = .43*Math.sin(p*Math.PI*2);
        body.position.x = travel;
        setTrolleyMotion(core,-travel/.236,.48,0);
      }),
    assembly('电机与编码器','电机经减速箱驱动车轴。编码盘与联轴器一起转动，读头保持固定。',-.87,3.31,.50,
      p => { core.motor.position.set(-.39*(1-p),.21*(1-p),.67*(1-p)); },
      p => { setTrolleyMotion(core,-p*Math.PI*2,.48,0); }),
    assembly('卷筒与吊带','双卷筒同步转动，两条吊带经过导向轮，收放长度共同决定抓具的高度。',.27,2.65,.16,
      p => {
        core.hoist.position.set(.29*(1-p),.42*(1-p),.36*(1-p));
        core.straps.forEach(strap => { strap.position.z = .024+.36*(1-p); });
      },
      p => { setTrolleyMotion(core,0,.48+.56*Math.sin(Math.PI*p)**2,0); }),
    assembly('抓具','抓具下降并夹住晶圆盒顶法兰，提起后再把盒子放回试验台。',0,1.39,.30,
      p => {
        setTrolleyMotion(core,0,.48+.42*(1-p),.6*p);
        core.jaws.forEach((jaw,index) => { jaw.position.x += (index ? 1 : -1) * .19*(1-p); });
      },
      p => {
        if (p === 0) return;
        const step = (from,to) => THREE.MathUtils.smoothstep(p,from,to);
        const lift = step(.34,.55) - step(.56,.76);
        const closed = step(.22,.34) * (1-step(.76,.86));
        const drop = .48 + .416*(step(.03,.22)-lift-step(.86,1));
        setTrolleyMotion(core,0,drop,closed);
        foup.position.y = .4 + .832*lift;
      }),
  ];
  return {
    root, shell, assemblies:steps, serial:trolleySerial,
    animate(index,mode,phase) {
      rest();
      steps.forEach(step => step.mount(1));
      if (mode === 'assemble') steps[index].mount(THREE.MathUtils.smoothstep(phase,0,1));
      else steps[index].run(phase);
    },
  };
}
