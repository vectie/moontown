import {addAssembly} from './fab-assembly-hardware.js?v=1';

export function buildNxeAssemblies(parent,{stageA,stageB,mask,upper,wrist,points}){
  const assemblies=[];
  const assembly=addAssembly.bind(null,assemblies);

  assembly('frame','机架与隔振',2,[0,.67,-.85],[3.4,2.2,5.3],
    '底部支撑、隔振座和机架连接板。',on=>on(parent,'Frame and isolation',({box,cylinder,plate,screws,vents})=>{
      for(const z of [-1.62,-.07]){
        box('frame',0,.43,z,5.04,.19,.16);
        for(const x of [-2.12,-.72,.72,2.12]){
          cylinder('tube','black',x,.25,z,.126,.20);
          cylinder('tube','steel',x,.355,z,.165,.052);
          box('steel',x,.133,z,.39,.064,.31);
          screws(x,.39,z+.09,.29,.12);
        }
      }
      for(const x of [-2.40,-1.38,1.34,2.40]){
        box('frame',x,1.96,-1.44,.114,2.86,.105);
        for(const y of [.59,1.30,2.68,3.28])plate(x,y,-1.35,.25,.17,'steel');
      }
      // The public cutaway leaves the lower row of service doors in place.
      for(const [x,w] of [[-1.55,.67],[-.82,.73],[-.04,.79],[.79,.81],[1.55,.61]]){
        box('frame',x,.684,.246,w,.52,.09);
        plate(x,.690,.307,w-.045,.474,'steel');
        box('black',x+w*.31,.795,.343,.035,.107,.032);
        box('power',x-w*.31,.842,.338,.065,.035,.011);
        vents(x,.587,.340,w*.66,3);
        for(const dx of [-.24,.24])box('body',x+dx,.45,.322,.051,.052,.027);
      }
    }));

  assembly('wafer-handler','晶圆搬运',2,[-1.99,1.51,-.67],[-.53,1.22,2.85],
    '装载口、交换腔、机器人关节和传片叉。',on=>{
      on(parent,'Load port and exchange chamber',({box,plate,flange,cylinder,screws,line,connectors})=>{
        plate(-2.12,1.18,.39,.59,.48);
        box('black',-2.12,1.24,.427,.40,.24,.024);
        for(const x of [-2.29,-1.96])box('steel',x,.997,.57,.044,.039,.42);
        box('body',-2.08,1.41,-1.07,.60,.59,.37);
        flange(-2.08,1.54,-.852,.159);
        flange(-2.23,1.24,-.855,.103);
        for(const z of [-1.30,-.92])box('steel',-1.64,1.164,z,.69,.054,.071);
        cylinder('tube','body',-2.08,1.57,-.57,.165,.09);
        screws(-2.08,1.13,.43,.43,.31);
        connectors(-2.42,1.01,.427,6,.075);
        line('data',.025,[-2.35,.92,.33],[-2.46,.86,-.11],[-2.46,1.14,-1.14],[-2.26,1.16,-1.14]);
      });
      on(upper,'Wafer robot upper drive',({box,cylinder})=>{
        cylinder('tube','steel',0,.032,0,.09,.072);
        box('frame',.143,.064,0,.23,.027,.09);
        cylinder('hex','zinc',.27,.054,0,.022,.021);
      });
      on(wrist,'Wafer robot wrist and grips',({box,cylinder})=>{
        cylinder('tube','steel',0,.058,0,.057,.042);
        for(const z of [-.064,.064])box('black',.39,.004,z,.072,.011,.028);
      });
    });

  assembly('reticle','掩模交换与掩模台',2,[-.77,2.94,-.76],[-.60,.78,3.02],
    '上层掩模交换仓、导向支架和随扫描移动的掩模框。',on=>{
      on(parent,'Reticle handler and guide',({box,plate,flange,line,screws})=>{
        box('frame',-.86,2.85,-1.21,1.74,.10,.42);
        for(const x of [-1.54,-1.15,-.76])plate(x,3.02,-1.03,.34,.22);
        for(const z of [-.58,-.91])box('steel',-.68,3.15,z,1.55,.052,.064);
        for(const x of [-1.28,-.92,-.56,-.20,.18])screws(x,3.14,-.544,.11,.045);
        flange(-1.68,2.68,-.84,.126);
        line('data',.023,[-1.78,2.80,-.97],[-1.83,3.14,-1.21],[-.58,3.29,-1.27]);
      });
      on(mask,'Scanning mask frame',({box,cylinder})=>{
        for(const x of [-.26,.26])box('steel',x,.022,0,.073,.084,.46);
        for(const z of [-.24,.24])box('frame',0,.021,z,.48,.075,.062);
        for(const x of [-.26,.26])for(const z of [-.17,.17])cylinder('hex','zinc',x,.071,z,.018,.023);
      });
    });

  function mirrorMechanics(on,name,indices){
    on(parent,name,({box,cylinder,line,flange,plate})=>{
      for(const i of indices){
        const {x,y,z}=points[i];
        box('body',x-.08,y-.03,z-.40,.43,.32,.10);
        box('steel',x+.08,y-.091,z-.35,.25,.16,.061);
        plate(x-.18,y+.113,z-.328,.19,.095,'steel');
      }
      for(const i of indices){
        const {x,y,z}=points[i];
        const railZ=z-.32;
        box('frame',x,y,railZ,.30,.24,.074);
        for(const dx of [-.112,.112]){
          box('steel',x+dx,y-.071,railZ+.10,.045,.083,.31);
          cylinder('hex','zinc',x+dx,y+.065,railZ+.043,.018,.026,'z');
          cylinder('hex','zinc',x+dx,y-.080,railZ+.043,.017,.026,'z');
        }
        flange(x,y,railZ+.05,.072);
        line('data',.014,[x+.12,y+.09,railZ],[x+.20,y+.15,railZ-.12],[x+.20,y+.15,-1.52]);
      }
      for(const i of indices.filter((_,j)=>j%2===0)){
        const {x,y}=points[i];
        plate(x-.03,y+.14,-1.156,.112,.095,'steel');
      }
    });
  }
  assembly('illumination','照明镜组',1,[1.05,2.10,-.82],[1.08,.63,3.65],
    '集光后的照明镜、调整座和镜架走线。',on=>mirrorMechanics(on,'Illuminator mounts',[2,3,4,5]));
  assembly('projection','投影镜组',1,[-.78,1.95,-.86],[-.80,.55,3.62],
    '投影镜、镜架和反射路径。紫线表示不可见的 EUV。',on=>mirrorMechanics(on,'Projection mounts',[7,8,9,10,11,12]));

  assembly('stages','双晶圆台与量测',2,[-1.16,1.30,-.69],[-.63,1.28,3.24],
    '曝光台和量测台共用基座。滑台结构随各自晶圆运动。',on=>{
      on(parent,'Dual-stage base and metrology frame',({box,plate,line,cylinder})=>{
        for(const z of [-1.17,-.22]){
          box('frame',-1.20,1.095,z,2.14,.080,.10);
          box('steel',-1.20,1.143,z,2.11,.021,.055);
          for(let i=0;i<13;i++)cylinder('hex','zinc',-2.16+i*.163,1.16,z,.013,.018);
        }
        for(const x of [-2.23,-.21])box('body',x,1.475,-1.25,.16,.80,.16);
        box('frame',-1.22,1.90,-1.22,2.08,.105,.23);
        for(const x of [-1.83,-1.55,-1.27])plate(x,1.87,-1.083,.20,.126,'steel');
        line('data',.021,[-1.78,1.84,-1.15],[-2.15,1.94,-1.40],[-2.15,.63,-1.44]);
      });
      for(const [i,stage] of [stageA,stageB].entries()){
        on(stage,'Moving wafer table '+(i+1),({box,cylinder,connectors})=>{
          for(const x of [-.31,.31]){
            box('black',x,-.132,0,.12,.050,.67);
            box('steel',x,-.155,0,.093,.027,.62);
            for(const z of [-.24,-.08,.08,.24])cylinder('hex','zinc',x,-.015,z,.015,.016);
          }
          connectors(-.25,-.067,.407,7,.081);
          for(let p=0;p<8;p++)box('brass',-.28+p*.079,-.108,-.36,.044,.030,.057);
        });
      }
    });

  assembly('source','激光与锡滴光源',0,[1.88,.95,-.61],[.83,.95,2.7],
    '激光接口、锡滴发生器、集光镜容器和可见管线。',on=>on(parent,'Source vessel and beam delivery',({box,plate,flange,line,cylinder,connectors})=>{
      for(const [x,y,z,r] of [[1.92,.72,-.48,.34],[2.26,1.24,-.39,.133],[1.85,1.08,.16,.123],[2.12,.91,-1.28,.15]]){
        flange(x,y,z,r);
      }
      plate(1.79,.62,-.30,.91,.23);
      box('body',2.23,.80,-1.02,.40,.47,.65);
      cylinder('tube','steel',1.93,.64,-.72,.306,.10);
      for(const x of [1.68,1.79,1.90,2.01])connectors(x,.66,-.265,1,.02);
      for(const [i,m] of ['water','return','data','power'].entries()){
        const x=2.36-i*.074;
        line(m,.015,[x,1.18,-.70],[x,1.28,-1.14],[x,.92,-1.40],[x-.43,.52,-1.43]);
      }
    }));

  assembly('vacuum','真空与波纹管',0,[2.12,1.63,-1.07],[1.71,.71,2.95],
    '真空隔离阀、法兰、波纹管和压力取样口。',on=>on(parent,'Vacuum manifold and valves',({box,cylinder,line,flange,plate})=>{
      for(const [x,start,end] of [[2.29,.57,2.88],[2.08,1.42,2.92],[1.86,2.09,3.18]]){
        const z=-1.16;
        line('steel',.048,[x,start,z],[x,end,z],[x-.22,end,-1.42]);
        for(const y of [start+.08,end-.19]){
          flange(x,y,z,.085,'y');
          box('body',x,y+.05,z+.08,.132,.115,.182);
          cylinder('tube','brass',x,y+.111,z+.16,.030,.073);
        }
        for(let i=0;i<12;i++){
          cylinder('tube','body',x,start+.21+i*.027,z,.064,.012);
        }
        plate(x,(start+end)/2,-1.26,.13,.154,'frame');
      }
    }));

  assembly('temperature','冷却与温控',2,[.47,.79,-.86],[1.81,1.65,4.16],
    '后部供回水支路、底部温控接口及软管。',on=>on(parent,'Thermal manifold and plumbing',({box,plate,line,cylinder,flange})=>{
      for(const [i,m] of ['water','return'].entries()){
        const y=.77+i*.15,z=-1.34+i*.061;
        line(m,.026,[-1.58,y,z],[1.59,y,z],[1.80,.69+i*.12,-.69]);
        for(const x of [-1.29,-.78,-.27,.24,.75,1.26]){
          cylinder('hex','brass',x,y,z,.045,.057,'x');
          line(m,.016,[x,y,z],[x,y-.18,z+.12],[x,y-.18,-.29],[x,y-.06,-.22]);
          flange(x,y-.052,-.216,.036);
        }
      }
      for(const x of [-1.35,-.53,.30,1.13]){
        plate(x,.61,-.15,.58,.22);
        box('black',x,.64,-.117,.062,.028,.013);
      }
    }));

  assembly('controls','电源、控制与线缆',2,[1.73,2.61,-.82],[1.65,.84,3.9],
    '控制柜、模块插接件及电源与数据线束。',on=>on(parent,'Control racks and harnesses',({box,plate,connectors,line,vents})=>{
      for(const [x,y,w] of [[.63,3.18,.60],[1.25,3.18,.56],[1.89,3.15,.58],[2.21,2.46,.43],[2.23,1.87,.40],[2.23,1.29,.40]]){
        box('frame',x,y,-.91,w,.41,.43);
        plate(x,y,-.68,w*.95,.38,'steel');
        for(const dy of [-.087,.077])connectors(x-w*.32,y+dy,-.641,6,w*.125);
        vents(x,y+.146,-.642,w*.79,2);
        for(let i=0;i<3;i++){
          const start=[x-w*.33+i*w*.20,y-.11,-.62];
          line(i===0?'power':'data',.014,start,[start[0],y-.23,-.58],
            [start[0]+.16,y-.29,-.84],[start[0]+.19,y-.29,-1.51]);
        }
        box('display',x+w*.34,y+.136,-.640,.067,.021,.014);
      }
      for(const [x,y] of [[-2.21,2.02],[-1.81,2.28],[-1.70,.83],[1.95,.54]]){
        box('body',x,y,-.76,.32,.25,.29);
        plate(x,y,-.60,.295,.218,'steel');
        connectors(x-.105,y-.022,-.563,4,.064);
        for(let i=0;i<3;i++){
          const at=x-.085+i*.083;
          line(i===1?'power':'data',.014,[at,y-.054,-.546],[at,y-.15,-.521],
            [at-.058,y-.23,-.64],[at-.075,y-.25,-.97]);
        }
      }
    }));

  return assemblies;
}
