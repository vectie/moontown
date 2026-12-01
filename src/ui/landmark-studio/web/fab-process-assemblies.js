import {addAssembly} from './fab-assembly-hardware.js?v=1';

// Hardware uses the station's local coordinates. Moving fittings use the same
// anchors as the process animation, so inspection and export share one model.
function motor(k,x,y,z,r){
  k.cylinder('tube','frame',x,y,z,r,.17);
  k.cylinder('tube','steel',x,y+.106,z,r*.83,.052);
  k.boltCircle(x,y+.137,z,r*.68,8);
  for(let i=0;i<7;i++)k.cylinder('tube','body',x,y-.072+i*.023,z,r*1.04,.008);
  k.box('black',x+r*.91,y,z,.079,.11,.083);
}

function rail(k,x,y,z,length){
  k.box('frame',x,y-.032,z,.105,.085,length);
  k.box('steel',x,y+.016,z,.063,.027,length);
  for(let i=0;i<=8;i++)k.cylinder('hex','zinc',x,y+.035,z+length*(i/9-.445),.012,.016);
}

function chuck(k,x,y,z,r){
  k.cylinder('tube','steel',x,y-.036,z,r,.060);
  k.boltCircle(x,y,z,r*.88,12);
  for(let i=0;i<6;i++){
    const a=i*Math.PI/3;
    k.box('zinc',x+r*.74*Math.cos(a),y-.005,z+r*.74*Math.sin(a),.037,.023,.034);
  }
}

function manifold(k,material,x,y,z,ports,spacing){
  k.box('body',x+(ports-1)*spacing/2,y,z,(ports-.2)*spacing,.121,.19);
  for(let i=0;i<ports;i++){
    const at=x+i*spacing;
    k.cylinder('hex','brass',at,y+.082,z,.041,.050);
    k.flange(at,y,z+.103,.037);
    k.line(material,.014,[at,y+.103,z],[at,y+.23,z],[at,y+.23,z-.17]);
  }
}

function rack(k,x,y,z,width,rows,columns){
  k.box('frame',x,y,z,width,rows*.17+.065,.24);
  for(let i=0;i<rows;i++){
    const row=y+((rows-1)/2-i)*.17;
    k.plate(x,row,z+.13,width-.039,.143,'steel');
    k.connectors(x-width*.31,row,z+.177,columns,width*.60/columns);
    k.box('display',x+width*.36,row,z+.177,.039,.022,.015);
  }
}

const builders={
  'ST-01'(add,base,{lift,fork,transfer}){
    add('load','入库与吊具',0,[-.72,1.96,-.72],[-.66,1.0,3.3],'来料检测挡块、卷带轴与吊具壳体。',on=>{
      on(base,'Receiving and carrier sensors',k=>{
        k.plate(-.72,1.00,-.28,.77,.21,'steel');
        k.connectors(-1.04,.998,-.237,8,.083);
        for(const x of [-1.16,-.30]){
          k.plate(x,1.36,-.54,.16,.26);
          k.box('display',x,1.42,-.503,.058,.043,.022);
          k.line('data',.020,[x,1.30,-.53],[x,1.09,-.39],[x,.79,-1.36]);
        }
      });
      on(transfer,'Hoist casing and spool',k=>{
        for(const x of [-.20,.20]){
          k.flange(x,2.49,.33,.076);
          k.plate(x,2.41,.23,.22,.12,'steel');
        }
      });
    });
    add('lift','升降导轨与滑台',1,[-.72,1.69,-.83],[-.80,1.11,3.35],'双导轨、限位座、滑块与线缆拖链。',on=>{
      on(base,'Lift guides and limits',k=>{
        for(const x of [-1.17,-.32]){
          k.box('steel',x,1.82,-.98,.047,2.39,.048);
          for(let i=0;i<11;i++)k.plate(x,.66+i*.216,-1.017,.121,.097);
        }
        motor(k,-.73,2.87,-.99,.115);
      });
      on(lift,'Travelling carriage',k=>{
        for(const x of [-.39,.39]){
          k.plate(x,-.03,-.29,.15,.14,'steel');
          k.flange(x,-.065,.23,.056);
        }
        for(let i=0;i<8;i++)k.box('data',-.45,-.06-i*.043,-.38,.050,.035,.071);
      });
    });
    add('fork','伸缩叉与入位导向',2,[-.15,2.16,-.76],[.38,.87,3.18],'伸缩叉、滑条和密封盒承托面。',on=>on(fork,'Telescoping fork',k=>{
      for(const z of [-.13,.13]){
        k.box('steel',.04,-.025,z,.75,.042,.064);
        for(const x of [-.24,-.06,.13,.30]){
          k.cylinder('hex','zinc',x,.041,z,.015,.012);
          k.cylinder('tube','body',x,-.035,z+.042,.026,.024,'z');
        }
        k.box('black',.340,.042,z,.11,.016,.075);
      }
    }));
    add('shelves','货架与在位检测',2,[.61,2.15,-.93],[.65,1.05,3.5],'四层货位支架、线束和每层的在位传感器。',on=>on(base,'Storage slots and sensors',k=>{
      for(const y of [.93,1.53,2.13,2.73]){
        for(const x of [.23,1.00]){
          k.plate(x,y-.095,-.42,.19,.14,'steel');
          k.plate(x,y+.073,-1.20,.147,.113);
          k.box('black',x,y+.08,-.537,.071,.065,.054);
          k.box('display',x,y+.096,-.498,.043,.018,.011);
          k.line('data',.012,[x,y+.055,-.54],[x,y+.03,-1.33],[1.32,y+.03,-1.33]);
        }
      }
    }));
  },

  'DP-02'(add,base,{rotor,heads,sites}){
    add('transfer','装载口与隔离阀',0,[-.74,1.43,-.65],[.38,.86,2.9],'隔离阀驱动、门框密封与装载缓冲区。',on=>on(base,'Load lock and slit valve',k=>{
      k.plate(-.91,1.42,.06,.73,.50,'steel');
      k.connectors(-1.22,1.38,.106,7,.084);
      for(const z of [-1.06,-.40]){
        k.box('zinc',-.39,1.52,z,.095,.62,.071);
        k.flange(-.39,1.72,z,.058);
      }
      for(const x of [-1.09,-.70])rail(k,x,1.11,-.70,.83);
      k.line('data',.020,[-.98,1.38,.07],[-1.19,.87,.03],[-1.19,.87,-1.23]);
    }));
    add('rotor','四工位转位盘',1,[.57,1.24,-.82],[.58,1.10,3.1],'固定驱动带动转盘和四个承片座依次转位。',on=>{
      on(base,'Fixed indexing drive',k=>motor(k,.57,1.012,-.82,.22));
      on(rotor,'Indexing table and carrier seats',k=>{
        k.cylinder('tube','steel',0,-.063,0,.091,.118);
        for(const [x,z] of sites){
          chuck(k,x,.10,z,.311);
          k.box('frame',x*.57,-.079,z*.57,.123,.11,.12);
          k.line('data',.015,[0,-.113,0],[x*.63,-.113,z*.63],[x,-.045,z]);
        }
      });
    });
    add('heads','气体分配与反应头',1,[.57,1.79,-.82],[.42,.82,3.1],'四个气体分配头的腔盖、分段进气和固定螺栓。',on=>on(heads,'Four gas distribution heads',k=>{
      for(const [x,z] of sites){
        k.boltCircle(x,.061,z,.265,12);
        k.flange(x,.146,z,.111,'y');
        for(const dx of [-.12,.12])k.line('water',.017,[x+dx,.069,z],[x+dx,.20,z],[x+dx,.20,z-.17]);
        k.box('body',x,.065,z+.25,.12,.092,.082);
      }
    }));
    add('services','腔体、抽气与水路',2,[.61,.98,-.83],[.80,1.23,3.28],'共用腔体底座、排气总管和值守接口。',on=>on(base,'Shared vessel services',k=>{
      k.boltCircle(.57,1.188,-.82,.858,24);
      for(const [x,z] of [[1.41,-.81],[.57,-1.54],[.60,-.14]]){
        k.flange(x,.989,z,.106,'y');
        k.line('return',.045,[x,1.00,z],[x,.61,z],[x,.61,-1.46]);
      }
      manifold(k,'water',-.27,.81,.13,8,.149);
    }));
  },

  'ET-04'(add,base,{chamber}){
    add('slit','传片口与隔离驱动',0,[-.17,1.44,-.61],[-.59,.83,2.9],'左右导向杆、闸门致动器和定位传感器。',on=>on(base,'Wafer transfer gate',k=>{
      for(const z of [-1.04,-.37]){
        k.cylinder('tube','steel',-.18,1.52,z,.059,.41);
        k.plate(-.26,1.37,z+.028,.15,.26,'steel');
        k.flange(-.18,1.74,z,.068,'y');
      }
      k.plate(-.16,1.79,-.37,.44,.137);
      k.connectors(-.34,1.80,-.328,5,.072);
      for(const x of [-.53,-.29])rail(k,x,1.168,-.69,.66);
    }));
    add('plasma','等离子腔与射频馈入',1,[.67,1.79,-.71],[.74,.78,3.1],'腔口密封、射频馈通、上导体和独立传感器。',on=>on(chamber,'Chamber and RF feedthrough',k=>{
      k.boltCircle(0,2.079,0,.59,22);
      k.boltCircle(0,1.245,0,.67,22);
      k.flange(0,2.19,0,.208,'y');
      for(const x of [-.37,.37]){
        k.flange(x,1.93,-.30,.085);
        k.line('power',.028,[x,1.93,-.31],[x,2.17,-.34],[x*.52,2.23,-.51]);
      }
    }));
    add('chuck','静电吸盘与边缘环',1,[.67,1.31,-.71],[.51,.84,2.67],'承片台支撑和围绕晶圆设置的边缘环。',on=>on(chamber,'Chuck and edge ring fixtures',k=>{
      chuck(k,0,1.215,0,.442);
      for(const z of [-.16,.16]){
        k.cylinder('tube','steel',0,1.117,z,.083,.12);
        k.flange(0,1.115,z-.06,.072);
        k.line('water',.024,[0,1.08,z],[.35,.96,z],[.59,.89,z]);
      }
      for(const x of [-.37,.37])k.box('body',x,1.132,.31,.12,.089,.102);
    }));
    add('exhaust','真空与工艺气体',2,[-.65,.89,-.65],[-.48,.96,3.27],'进气分配、抽气歧管和独立的冷却支路。',on=>on(base,'Gas and vacuum rack',k=>{
      rack(k,-.91,.74,.096,.68,3,5);
      manifold(k,'water',-.40,.69,-.07,7,.171);
      for(const x of [-1.37,-1.13,1.25]){
        k.flange(x,1.18,-.73,.105,'y');
        k.line('return',.051,[x,1.18,-.73],[x,.72,-.73],[x,.55,-1.40]);
      }
    }));
  },

  'IN-05'(add,base,{stage,head,optics}){
    add('transport','载具交换与平台导轨',0,[.16,1.14,-.59],[.46,1.0,3.2],'载具检测板、样台导向和基座隔振。',on=>on(base,'Loading and isolation platform',k=>{
      for(const x of [-.79,.78]){
        k.plate(x,1.19,.28,.56,.245,'steel');
        k.connectors(x-.19,1.19,.326,6,.073);
      }
      for(const x of [.20,1.13])rail(k,x,1.065,-.69,.92);
      for(const x of [.15,1.18])for(const z of [-1.04,-.30])motor(k,x,.98,z,.079);
    }));
    add('stage','套刻标记定位台',0,[.67,1.31,-.67],[.55,.77,2.61],'定位台、编码器条和随晶圆移动的承片面。',on=>on(stage,'Moving alignment stage',k=>{
      chuck(k,0,.030,0,.415);
      k.plate(0,-.091,.402,.69,.14,'steel');
      for(let i=0;i<13;i++)k.box('data',-.29+i*.047,-.085,.438,.014,.042,.012);
      k.connectors(-.24,-.134,.44,8,.067);
    }));
    add('optics','物镜与衍射接收',1,[.66,1.61,-.65],[.70,.61,2.66],'物镜固定座、接收器支架及数据线。',on=>{
      on(head,'Objective carrier',k=>{
        for(const y of [-.25,-.17,-.088])k.cylinder('tube','steel',0,y,0,.151,.023);
        k.boltCircle(0,-.078,0,.151,12);
        k.plate(0,.085,.124,.31,.15,'steel');
      });
      on(optics,'Diffraction receiver carriers',k=>{
        for(const x of [-.31,.31]){
          k.plate(x,1.76,.24,.157,.182);
          k.connectors(x-.047,1.79,.279,3,.046);
          k.line('data',.015,[x,1.78,.245],[x,1.95,.255],[x*.68,2.04,-.26]);
        }
      });
    });
    add('controller','信号处理与电控',2,[.87,1.23,-.24],[.69,.97,3.12],'接收器接线面、信号处理模块和状态灯。',on=>on(base,'Detector electronics',k=>{
      rack(k,1.07,.99,.124,.51,4,5);
      rack(k,-.69,1.61,-.55,.54,3,6);
      for(const x of [-.79,-.70,-.61])k.line('data',.017,[x,1.64,-.405],[x,1.43,-.443],[x,.89,-1.34],[1.05,.89,-1.34]);
    }));
  },

  'TE-06'(add,base,{stage,head}){
    add('positioner','晶圆台与精密定位',0,[.67,1.23,-.66],[.61,.97,2.96],'导向滑轨、承片面和定位编码器。',on=>{
      on(base,'XY base',k=>{
        for(const x of [.31,1.03])rail(k,x,1.085,-.67,.90);
        for(const x of [.19,1.15])motor(k,x,.97,-1.10,.085);
      });
      on(stage,'Moving wafer support',k=>{
        chuck(k,0,.036,0,.421);
        k.plate(0,-.095,.386,.76,.111,'steel');
        for(let i=0;i<14;i++)k.box('black',-.32+i*.049,-.087,.421,.019,.034,.011);
      });
    });
    add('probe','探针卡与支架',1,[.67,1.57,-.66],[.55,.68,2.71],'探针卡固定环、周边信号接线和压接支架。',on=>on(head,'Probe-card and contact head',k=>{
      k.boltCircle(0,-.034,0,.354,18);
      k.plate(0,.11,.136,.52,.18,'steel');
      k.connectors(-.207,.107,.177,10,.046);
      for(const x of [-.29,.29])k.line('data',.018,[x,.11,.15],[x,.24,.12],[x,.26,-.44]);
    }));
    add('tester','测试仪与探针信号线',2,[-.74,1.43,-.77],[-.51,.64,3.15],'信号卡、同轴接口及连到探针头的线束。',on=>on(base,'ATE instrumentation',k=>{
      rack(k,-1.03,1.30,-.41,.71,4,8);
      for(let i=0;i<5;i++){
        const x=-1.24+i*.081;
        k.line(i===0?'power':'data',.015,[x,1.49,-.232],[x,1.64,-.27],[x,1.95,-.99],[.65,1.95,-.99]);
      }
    }));
    add('load','供片与维护接口',0,[-.64,1.19,-.35],[-.62,.74,3.18],'供片分区、缓冲支座和底部接插面。',on=>on(base,'Prober loader hardware',k=>{
      for(const x of [-1.22,-.58])k.plate(x,.86,.097,.59,.40,'steel');
      for(const x of [-1.30,-.84,-.40])rail(k,x,1.12,-.63,.76);
      manifold(k,'return',-.33,.67,.11,6,.192);
    }));
  },

  'WC-07'(add,base,{cup,nozzle}){
    add('chuck','旋转卡盘与集液杯',0,[.62,1.23,-.70],[.54,1.13,2.91],'带边缘夹具的卡盘、杯口及下方旋转驱动。',on=>on(cup,'Spin cup and drive',k=>{
      motor(k,0,-.263,0,.139);
      k.boltCircle(0,.064,0,.49,18);
      for(let i=0;i<6;i++){
        const a=i*Math.PI/3,x=.378*Math.cos(a),z=.378*Math.sin(a);
        k.box('steel',x,.117,z,.055,.044,.056);
        k.cylinder('hex','zinc',x,.144,z,.012,.014);
      }
    }));
    add('spray','扫掠喷臂与转轴',1,[.65,1.60,-.98],[.64,.77,2.79],'旋转接头、随摆臂移动的供液管和喷嘴。',on=>on(nozzle,'Moving spray arm',k=>{
      k.flange(0,.061,.013,.095,'y');
      for(const x of [-.045,.045])k.line('water',.015,[x,.087,.033],[x,.081,.49],[x,-.036,.59]);
      for(const z of [.13,.26,.39,.52]){
        k.box('steel',0,.051,z,.118,.037,.036);
        k.cylinder('hex','zinc',.040,.072,z,.011,.014);
      }
      k.flange(0,-.079,.588,.054,'y');
    }));
    add('rinse','超纯水与排液管',2,[.44,.83,-.58],[.92,.93,3.13],'供水和回收管口分开，排液从杯壁下方引出。',on=>on(base,'Rinse and drain manifold',k=>{
      manifold(k,'water',-.37,.82,.036,8,.168);
      for(const x of [-.66,.62]){
        const start=[x+.43,1.18,-.70];
        k.line('return',.041,start,[x+.43,.70,-.70],[x,.63,-1.18]);
        k.flange(x+.43,.798,-.70,.082,'y');
        k.plate(x,.66,.137,.49,.24,'steel');
      }
    }));
    add('service','清洗模块分区与阀组',1,[-.56,1.33,-.83],[-.73,.95,3.25],'隔离的清洗杯、阀组和防液挡板。',on=>on(base,'Wet process service bay',k=>{
      k.boltCircle(-.66,1.22,-.70,.405,16);
      rack(k,-1.17,1.55,-1.13,.41,4,5);
      for(const x of [-1.36,-.10])k.box('zinc',x,1.45,-.77,.042,.56,.83);
      manifold(k,'return',-.95,.72,-1.24,5,.146);
    }));
  },

  'CT-08'(add,base,{shuttle,applicator}){
    add('transfer','轨道与传片滑台',0,[-.57,1.22,-.31],[.53,.92,3.22],'横向传片轨、编码条、移动叉和末端挡块。',on=>{
      on(base,'Coat track rail',k=>{
        for(const z of [-.27,-.17]){
          k.box('frame',0,1.076,z,2.65,.071,.05);
          for(let i=0;i<18;i++)k.cylinder('hex','zinc',-1.23+i*.144,1.115,z,.012,.016);
        }
      });
      on(shuttle,'Moving shuttle and blade supports',k=>{
        k.plate(0,1.23,-.054,.319,.118,'steel');
        k.connectors(-.109,1.23,-.015,4,.066);
        for(const x of [-.071,.071])k.box('black',x,1.312,-.58,.039,.021,.15);
      });
    });
    add('coat','涂胶杯与分配头',0,[-.71,1.41,-.65],[-.59,.83,2.68],'涂胶杯夹环、旋转驱动和移动点胶管。',on=>{
      on(base,'Coat bowl',k=>{
        k.boltCircle(-.78,1.226,-.65,.408,18);
        motor(k,-.78,.99,-.65,.132);
      });
      on(applicator,'Moving dispense fittings',k=>{
        k.line('power',.016,[.04,1.65,-1.25],[.046,1.645,-.72],[.046,1.505,-.72]);
        for(const z of [-1.14,-.99,-.82])k.box('steel',0,1.636,z,.115,.026,.034);
      });
    });
    add('bake','烘烤层架与热板',1,[.03,1.97,-1.11],[.57,.74,3.18],'堆叠热板托架、温控接头和层间导向。',on=>on(base,'Bake and chill module stack',k=>{
      for(const x of [-.63,.47])for(let i=0;i<4;i++){
        const y=1.705+i*.20;
        k.plate(x,y,-.831,.77,.114,'steel');
        k.connectors(x-.29,y,-.789,8,.075);
        k.box('display',x+.308,y,-.788,.074,.020,.014);
      }
      chuck(k,.30,1.255,-.91,.387);
    }));
    add('develop','显影杯与废液支路',2,[.95,1.13,-.65],[.81,.94,2.83],'显影杯、独立集液口和废液阀组。',on=>on(base,'Develop bowl and effluent',k=>{
      k.boltCircle(.95,1.228,-.65,.413,18);
      k.flange(1.36,.992,-.67,.092,'y');
      k.line('return',.036,[1.36,1.07,-.67],[1.36,.65,-.67],[.83,.64,-1.26]);
      manifold(k,'return',.45,.76,.121,6,.149);
    }));
  },

  'IM-09'(add,base,{extraction,separator}){
    add('source','离子源与抽取电极',0,[-1.16,1.98,-.84],[-.57,.66,2.79],'源盒支撑、抽取级固定环和电源馈通。',on=>{
      on(base,'Source body and feedthroughs',k=>{
        k.plate(-1.38,1.94,-.625,.37,.37,'steel');
        k.flange(-1.37,2.048,-.59,.109);
        for(const y of [1.63,1.77,2.24])k.plate(-1.34,y,-.68,.32,.104);
        manifold(k,'power',-1.48,1.32,-.23,4,.126);
      });
      on(extraction,'Extraction stage mounts',k=>{
        for(const x of [-1.31,-1.14,-.98]){
          k.plate(x,2.10,-.784,.122,.219);
          k.line('power',.016,[x,2.19,-.80],[x,2.33,-1.14],[x,2.33,-1.32]);
        }
      });
    });
    add('analyzer','分析磁铁与束流选择',1,[-.56,1.75,-.84],[.26,.77,3.01],'弯转段磁极支架、冷却接头和被截获束流端。',on=>{
      on(base,'Analyzer magnet and pole support',k=>{
        for(const z of [-1.19,-.63]){
          k.box('frame',-.60,1.70,z,.53,.49,.16);
          for(let i=0;i<14;i++)k.box('brass',-.847+i*.036,1.927,z,.018,.059,.116);
          k.plate(-.62,1.49,z+.09,.47,.161,'steel');
        }
        k.flange(-.31,1.53,-.85,.121,'x');
      });
      on(separator,'Rejected beam collector',k=>{
        k.flange(-.19,1.94,-.282,.095);
        k.plate(-.20,1.78,-.35,.22,.139);
      });
    });
    add('scan','扫描端站与晶圆座',2,[.77,1.37,-.70],[.73,.89,2.89],'承片台、平移基座和扫描接口。',on=>on(base,'End station mechanics',k=>{
      chuck(k,.81,1.256,-.69,.399);
      for(const x of [.43,1.18])rail(k,x,1.082,-.70,.78);
      motor(k,1.19,1.108,-1.14,.095);
      k.flange(.31,1.53,-.80,.11,'x');
      k.flange(.51,1.52,-.82,.10,'z');
    }));
    add('vacuum','真空管线与维护区',1,[.32,.80,-.85],[.68,1.04,3.29],'可拆卸抽气段、支架、压力测点和辅助机柜。',on=>on(base,'Implanter vacuum services',k=>{
      rack(k,-.05,.76,.071,.92,4,6);
      for(const x of [-1.08,-.19,.71,1.39]){
        k.flange(x,1.14,-1.15,.103,'y');
        k.line('return',.041,[x,1.18,-1.15],[x,.72,-1.15],[x,.53,-1.39]);
        k.plate(x,.71,-.85,.154,.15);
      }
    }));
  },

  'CP-10'(add,base,{pad,spindle,cleaner,brushes,conditioner}){
    add('head','载头与压接',0,[.65,1.47,-.65],[.57,.88,2.76],'随载头转动的固定环、压接座和轴套。',on=>on(spindle,'Rotating carrier head',k=>{
      k.boltCircle(0,.069,0,.32,18);
      k.cylinder('tube','steel',0,.071,0,.243,.083);
      k.flange(0,.152,0,.138,'y');
      for(const x of [-.28,.28])k.plate(x,.045,.087,.115,.095);
    }));
    add('platen','抛光盘与垫环',1,[.65,1.21,-.66],[.69,1.06,2.79],'固定驱动、传动轴、旋转盘和垫环。',on=>{
      on(base,'Fixed platen motor',k=>motor(k,.65,.919,-.66,.206));
      on(pad,'Rotating polishing platen',k=>{
        k.boltCircle(0,.121,0,.614,28);
        k.cylinder('tube','steel',0,-.054,0,.081,.106);
        for(const x of [-.32,.32])k.box('body',x,-.091,.45,.184,.07,.088);
      });
    });
    add('slurry','浆料与抛光垫修整',1,[1.02,1.42,-.68],[.78,.86,2.83],'修整盘末端接头和独立浆料供给。',on=>{
      on(base,'Slurry delivery',k=>{
        manifold(k,'water',.34,.77,.077,6,.146);
        k.line('water',.019,[1.26,.98,-1.29],[1.34,1.53,-1.24],[1.29,1.50,-.94]);
        k.flange(1.34,1.35,-1.26,.074,'y');
      });
      on(conditioner,'Conditioner bearing and arm',k=>{
        k.flange(-.62,-.006,.035,.087,'y');
        k.plate(-.34,.032,.078,.19,.081);
        k.line('data',.011,[-.05,.055,.05],[-.40,.060,.05],[-.59,-.005,.04]);
      });
    });
    add('scrub','上下刷辊与清洗',2,[-.80,1.34,-.67],[-.49,.99,2.88],'双辊端轴、刷毛轮廓与集液管路。',on=>{
      on(cleaner,'Roller cleaning head',k=>{
        for(const z of [-.32,.32])k.plate(0,.06,z,.20,.255,'steel');
      });
      for(const brush of brushes)on(brush,'Driven scrub roller',k=>{
        for(const z of [-.301,.301])k.flange(0,0,z,.051);
        for(let i=0;i<7;i++)k.cylinder('tube','body',0,0,-.23+i*.077,.073,.022,'z');
      });
      on(base,'Cleaner drain',k=>{
        k.flange(-.45,1.043,-.67,.098,'y');
        k.line('return',.040,[-.45,1.05,-.67],[-.45,.72,-.67],[-1.28,.66,-1.16]);
      });
    });
  },

  'PK-11'(add,base,{dicingTable,clamps,saws,head}){
    add('table','环形夹具与走刀平台',0,[-.70,1.22,-.64],[-.46,1.01,2.82],'夹具随台面移动，夹爪、导轨与标记随各自机构运动。',on=>{
      on(base,'Dicing stage rails',k=>{
        for(const x of [-1.15,-.26])rail(k,x,1.079,-.66,1.19);
        motor(k,-1.20,1.08,-1.28,.093);
      });
      on(dicingTable,'Travelling dicing table',k=>k.boltCircle(0,1.219,0,.43,24));
      for(const clamp of clamps)on(clamp,'Moving clamp',k=>{
        k.plate(0,.026,.116,.113,.116,'steel');
        for(const z of [-.066,.066])k.cylinder('hex','zinc',0,.069,z,.013,.020);
      });
    });
    add('spindles','对置主轴与冷却喷嘴',1,[-.70,1.50,-.65],[-.57,.76,2.90],'两组对置主轴设有轴承罩、紧固环和冷却支管，台面从下方通过。',on=>{
      for(const [i,saw] of saws.entries())on(saw.head,'Driven spindle '+(i+1),k=>{
        const side=i===0?-1:1;
        k.flange(side*.157,0,0,.112,'x');
        k.plate(side*.203,.042,.131,.213,.193,'steel');
        for(const z of [-.083,.083])k.line('water',.015,[side*.21,.13,z],[side*.032,.13,z],[0,-.021,z]);
        for(const x of [.13,.17,.21,.25])k.cylinder('tube','body',side*x,0,0,.091,.013,'x');
      });
    });
    add('bond','贴装头与真空拾取',2,[.36,1.59,-.68],[.39,.93,3.13],'移动拾取头、真空接管和贴装基板导向。',on=>{
      on(head,'Moving die attach head',k=>{
        k.plate(0,.186,.093,.30,.179,'steel');
        k.flange(0,-.056,.012,.084,'y');
        k.connectors(-.105,.177,.138,5,.051);
        k.line('return',.017,[.059,.256,-.19],[.155,.123,-.033],[.09,-.115,.015]);
      });
      on(base,'Substrate nest',k=>{
        for(const x of [.63,1.33])rail(k,x,1.192,-.65,.71);
        k.plate(.99,1.105,-.312,.52,.122);
        k.connectors(.78,1.105,-.268,7,.063);
      });
    });
    add('service','切割排液与贴装机电控',1,[.22,.83,-.43],[.70,.83,3.22],'切割侧排液接口、真空馈通和维护接线。',on=>on(base,'Dicer and bonder services',k=>{
      manifold(k,'water',-1.38,.73,.124,7,.127);
      rack(k,.93,.76,.04,1.03,3,8);
      k.line('return',.042,[-1.32,1.10,-.68],[-1.34,.67,-.68],[-.82,.56,-1.35]);
      k.flange(-1.34,.72,-.67,.085,'y');
    }));
  },

  'FT-12'(add,base,{trays,arm}){
    add('transport','上料、分选与托盘',2,[.44,1.25,-.63],[.58,1.07,3.27],'输入、合格与复核托盘分别有导向和定位销。',on=>on(trays,'Carrier trays and stops',k=>{
      for(const [x,z] of [[-1.10,0],[1.10,-.32],[1.10,.29]]){
        for(const dx of [-.35,.35]){
          k.box('steel',x+dx,.046,z,.047,.103,.49);
          for(const dz of [-.20,.20])k.cylinder('hex','zinc',x+dx,.103,z+dz,.016,.019);
        }
        for(const dz of [-.235,.235])k.box('steel',x,.059,z+dz,.62,.065,.043);
        k.plate(x,-.018,z+.266,.51,.108);
      }
    }));
    add('handler','取放横梁与压接头',0,[-.42,1.63,-.71],[-.54,.94,3.33],'取放头沿横梁运动，夹持机构和气管随头移动。',on=>{
      on(base,'Handler gantry and track',k=>{
        for(const z of [-.91,-.70]){
          k.box('steel',0,1.985,z,2.87,.058,.068);
          for(let i=0;i<15;i++)k.cylinder('hex','zinc',-1.29+i*.183,2.024,z,.012,.018);
        }
        for(const x of [-1.39,1.39])k.plate(x,1.75,-.62,.15,.50,'steel');
      });
      on(arm,'Moving pick head',k=>{
        k.plate(0,.17,.194,.24,.231,'steel');
        k.flange(0,-.043,0,.067,'y');
        for(const x of [-.11,.11])k.line('return',.015,[x,.25,-.06],[x,.125,.019],[x*.51,-.081,.019]);
      });
    });
    add('socket','测试插座与接口板',1,[0,1.35,-.69],[.51,.88,2.64],'插座固定件、载板和测试头连接座。',on=>on(base,'Test socket and interface board',k=>{
      k.box('frame',0,1.265,-.69,.47,.068,.44);
      k.boltCircle(0,1.314,-.69,.168,12);
      for(const x of [-.09,.09])for(let i=0;i<8;i++){
        k.box('brass',x,1.329,-.77+i*.023,.021,.012,.010);
      }
      k.plate(0,1.205,-.447,.36,.132,'steel');
      k.connectors(-.153,1.194,-.409,7,.050);
    }));
    add('ate','自动测试设备与连线',1,[.02,1.51,-1.04],[.44,.80,3.31],'测试仪插槽、供电和连到测试插座的信号接口。',on=>on(base,'ATE instrument rack',k=>{
      rack(k,0,1.42,-1.105,1.28,4,12);
      for(let i=0;i<7;i++){
        const x=-.45+i*.143;
        k.line(i===0?'power':'data',.018,[x,1.27,-.932],[x,1.16,-.90],[x*.55,1.17,-.49]);
      }
    }));
  },
};

export function buildProcessAssemblies(id,base,anchors={}){
  const assemblies=[];
  builders[id](addAssembly.bind(null,assemblies),base,anchors);
  return assemblies;
}
