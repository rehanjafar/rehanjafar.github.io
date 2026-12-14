function midway(p) {
  const pi=Math.PI, sides=[-1,1], ivory='#fff1cd', gold='#ffbc36', ink='#192442',
    mint='#49ffe2', pink='#ff5086', red='#db3342', sea='#079eaa', blue='#2863bd',
    plum='#562666', lamp='#fffca9', wood='#bc714b', metal='#a9cbda',
    candy=[pink,mint,gold,'#bb94ff','#ff7953',blue];
  const repeat=(n,f)=>{for(let i=0;i<n;i++) f(i)};
  const band=(g,c,y,z,w,h,d)=>B(g,c,0,y,z,w,h,d,.025);
  const ring=(g,c,x,y,z,r)=>T(g,c,x,y,z,r,.021).rotation.x=pi/2;
  const lights=(g,n,w,y,z)=>repeat(n,i=>S(g,i%2?lamp:ivory,(i/(n-1)-.5)*w,y,z,.054,.054,.054));
  const plush=(g,x,y,z,c,k)=>{
    const a=G(g,x,y,z);
    S(a,c,0,-.13,0,.15,.19,.12);
    S(a,c,0,.1,0,.205,.18,.155);
    for(const s of sides){
      S(a,c,s*.139,.24,0,.072,k%2?.155:.075,.063);
      S(a,ink,s*.071,.113,.145,.022,.029,.016);
      S(a,c,s*.13,-.24,.06,.083,.078,.096);
    }
    S(a,ivory,0,.052,.146,.081,.059,.034);
    S(a,ink,0,.075,.18,.032,.021,.017);
  };
  const hoodie=(g,x,y,z,c)=>{
    const h=G(g,x,y,z);
    S(h,c,0,.245,0,.185,.18,.105);
    S(h,ink,0,.234,.047,.132,.126,.078);
    B(h,c,0,-.056,0,.446,.55,.18,.066);
    for(const s of sides){
      B(h,c,s*.257,-.04,0,.153,.5,.145,.05).rotation.z=s*.26;
      L(h,ivory,[s*.05,.165,.105],[s*.069,.027,.109],.009);
    }
    B(h,c,0,-.217,.093,.27,.109,.039,.018);
    txt(h,'SM',0,-.038,.097,.22,.116,c,ivory);
  };
  const shops=[
    [-12,5.86,'PLAYLAND',plum,pink,'VIDEO  •  ARCADE'],
    [-5,5.6,'RING TOSS',red,gold,'WIN A PRIZE'],
    [1,5.6,'WATER RACE',blue,mint,'RACE TO THE TOP'],
    [7,5.53,'HOT DOGS',red,gold,'FRESH LEMONADE'],
    [13,5.84,'PIER SUPPLY',sea,ivory,'SANTA MONICA  •  CA']
  ];
  shops.forEach(([x,w,name,c,r,sub],j)=>{
    const g=G(p,x,0,7.1), game=j===1||j===2, dark=j===0?ink:c;
    g.rotation.y=pi;
    band(g,wood,.087,0,w-.27,.17,4.44);
    band(g,dark,.275,0,w-.29,.24,4.4);
    band(g,j?ivory:plum,.411,0,w-.25,.06,4.43);
    // Pier sheds with exposed rafters and striped canvas over the boardwalk
    for(const s of sides){
      const a=G(g,0,0,0);
      if(s<0)a.rotation.y=pi;
      band(a,dark,2.88,2.13,w,.33,.19);
      band(a,r,2.72,2.16,w,.057,.2);
      for(const d of sides){
        let u=d*(w/2-.25);
        B(a,ivory,u,1.58,2.06,.16,2.93,.17,.022);
        B(a,c,u,.68,2.06,.21,1.13,.23,.023);
        B(a,r,u,1.25,2.06,.24,.084,.26,.014);
        L(a,c,[u,2.24,2.06],[u-d*.49,2.75,2.06],.061);
      }
      const roof=G(a,0,3.18,1.16);
      roof.rotation.x=.16;
      band(roof,j===4?'#76c9be':dark,0,0,w,.12,2.39);
      repeat(15,i=>B(roof,j===0?plum:c,(i-7)*w/15,.069,0,.037,.04,2.36,.012));
      const sign=G(a,0,3.44,2.12);
      band(sign,r,0,0,w*.78,.887,.17);
      band(sign,ink,0,.084,w*.78-.104,.784,.086);
      txt(sign,name,0,.092,.134,w*.68,.446,ink,j===0?mint:r);
      txt(sign,sub,0,-.231,.135,w*.52,.148,ink,ivory);
      for(const d of sides)repeat(3,i=>S(sign,lamp,d*(w*.39-.13),.22*(i-1),.139,.05,.05,.05));
      lights(a,15,w-.4,2.888,2.24);
      if(s<0)continue;
      repeat(17,i=>{
        const u=(i-8)*w/17, col=i%2?(j===0?pink:ivory):c;
        B(a,col,u,2.68,2.55,w/17+.002,.074,.821,.018).rotation.x=.34;
        S(a,col,u,2.523,2.918,w/34,.123,.05);
      });
    }
    band(g,r,3.396,0,w,.087,.119);
    if(!game){
      band(g,dark,1.439,-2.087,w-.4,2.51,.14);
      for(const s of sides){
        const a=G(g,s*(w/2-.183),0,0);
        a.rotation.y=s*pi/2;
        band(a,dark,.704,0,4.21,.654,.106);
        band(a,ink,1.883,0,4.16,1.71,.084);
        repeat(6,i=>{
          const u=(i-2.5)*.68;
          B(a,j===0?plum:'#38758b',u,1.871,.049,.611,1.52,.032);
          B(a,ivory,u+.321,1.877,.079,.044,1.66,.062);
        });
        band(a,r,1.04,0,4.36,.079,.24);
        txt(a,name,0,1.88,.138,2.76,.58,ink,r);
      }
      repeat(3,i=>{
        const u=(i-1)*1.55;
        B(g,ink,u,1.81,-2.17,1.45,1.49,.061,.032);
        B(g,'#376880',u,1.82,-2.21,1.344,1.37,.045);
        B(g,ivory,u,1.81,-2.25,.053,1.43,.065);
        B(g,ivory,u,2.15,-2.25,1.39,.059,.061);
      });
    }
    if(j>0&&j<4){
      band(g,c,.635,1.83,w-.61,.97,.66);
      repeat(21,i=>B(g,i%2?c:ivory,(i-10)*(w-.62)/21,.644,2.17,(w-.62)/21,.835,.045));
      band(g,ink,1.054,1.85,w-.47,.097,.844);
      band(g,r,1.133,1.85,w-.41,.08,.901);
      txt(g,game?'3 PLAYS  •  $5':'CALIFORNIA  •  GRILL',0,.661,2.211,2.19,.418,ink,ivory);
    }
    if(game){
      for(const s of sides){
        const rack=G(g,0,0,-1.83);
        if(s<0)rack.rotation.y=pi;
        band(rack,c,1.57,0,w-.54,2.235,.088);
        band(rack,r,1.829,.212,w-.53,.08,.448);
        repeat(9,i=>plush(rack,(i-4)*.534,2.19,.238,candy[(i+j)%6],i));
        if(s<0)txt(rack,'PRIZES',0,1.23,.056,3.25,.63,c,ivory);
      }
    }
    if(j===0){
      repeat(6,i=>{
        const m=G(g,(i%3-1)*.806+(i<3?-1.27:1.27),.44,1.38);
        m.rotation.y=i<3?.21:-.21;
        const neon=candy[i];
        band(m,ink,.84,0,.714,1.68,.66);
        band(m,neon,1.57,.13,.732,.273,.69);
        txt(m,['SURF','RALLY','GALAXY'][i%3],0,1.569,.481,.656,.163,ink,neon);
        band(m,neon,1.123,.338,.6,.551,.069).rotation.x=-.11;
        band(m,ink,1.124,.379,.538,.483,.061).rotation.x=-.11;
        repeat(5,k=>B(m,candy[(i+k)%6],(k-2)*.081,1.18+.055*Math.sin(k*2),.415,.064,.061,.027));
        band(m,neon,.792,.396,.73,.095,.36);
        L(m,metal,[-.19,.81,.463],[-.19,.949,.463],.017);
        S(m,red,-.19,.95,.463,.049,.049,.049);
        for(const s of sides)C(m,s<0?gold:pink,.149+s*.063,.854,.466,.044,.044,.032);
        band(m,metal,.546,.344,.154,.207,.044);
        band(m,red,.573,.37,.079,.038,.02);
      });
    }else if(j===1){
      band(g,wood,.697,0,3.92,.55,2.12);
      band(g,gold,.978,0,4,.082,2.18);
      repeat(45,i=>{
        const u=(i%9-4)*.417,v=(Math.floor(i/9)-2)*.41,col=i%7?sea:red;
        C(g,col,u,1.15,v,.102,.11,.26);
        C(g,col,u,1.324,v,.042,.101,.095);
        C(g,col,u,1.443,v,.04,.04,.15);
        C(g,ivory,u,1.51,v,.054,.054,.041);
        if(i%7===0)ring(g,gold,u,1.306,v,.148);
      });
      repeat(12,i=>ring(g,candy[i%3],i<6?-1.68:1.68,1.207+(i%6)*.044,1.94,.173));
    }else if(j===2){
      repeat(6,i=>{
        const u=(i-2.5)*.732,col=candy[i];
        B(g,ink,u,1.13,-1.733,.647,1.316,.09,.04);
        B(g,metal,u,1.388,-1.66,.088,.699,.06);
        S(g,col,u,1.135+(i*3%7)*.087,-1.56,.114,.106,.088);
        T(g,col,u,.887,-1.57,.179,.048);
        S(g,ivory,u,.887,-1.579,.119,.119,.043);
        S(g,red,u,.887,-1.525,.066,.066,.022);
        C(g,col,u,1.24,1.894,.105,.148,.126);
        L(g,col,[u,1.39,2.09],[u,1.32,1.55],.089);
        L(g,metal,[u,1.32,1.55],[u,1.3,1.4],.053);
        L(g,ink,[u,1.39,2.08],[u,1.196,2.15],.047);
        if(i%2)L(g,'#80efff',[u,1.3,1.4],[u,.887,-1.52],.016);
      });
    }else if(j===3){
      txt(g,'CLASSIC   $5     •     CHILI   $7',0,2.08,-1.99,4.08,.679,ink,ivory);
      for(const s of sides){
        S(g,'#efac52',0,3.643,s*.228,1.43,.279,.234);
        repeat(4,i=>{
          const u=s*(1.049+.238*i),col=i%2?gold:red;
          C(g,col,u,1.334,2,.069,.081,.318);
          C(g,col,u,1.551,2,.012,.076,.119);
        });
      }
      S(g,'#b54325',0,3.736,0,1.611,.222,.208);
      repeat(18,i=>L(g,gold,[-1.26+i*.14,3.926,.099*Math.cos(i*pi/2)],[-1.12+i*.14,3.926,.099*Math.cos((i+1)*pi/2)],.037));
      band(g,metal,1.248,1.871,1.556,.132,.718);
      repeat(7,i=>S(g,'#bd4827',(i-3)*.197,1.386,1.855,.079,.078,.293));
      band(g,red,1.882,1.87,1.609,.102,.749);
      for(const s of sides)B(g,metal,s*.739,1.573,2.154,.043,.58,.043);
    }else{
      for(const s of sides){
        const rack=G(g,s*1.418,0,1.558);
        for(const d of sides)C(rack,metal,d*.934,1.458,0,.029,.029,2.12);
        for(const y of [1.078,2.044]){
          L(rack,metal,[-.936,y+.421,0],[.936,y+.421,0],.027);
          repeat(3,i=>hoodie(rack,(i-1)*.631,y,0,[sea,pink,blue][i]));
        }
      }
      repeat(6,i=>hoodie(g,(i-2.5)*.717,1.934,-1.75,candy[i]));
    }
  });
  // Looff Hippodrome: open arcade beneath an octagonal lantern
  const h=G(p,-20,0,-8), tile='#a34334', trim='#19686a', stucco='#ffdaad';
  band(h,stucco,.106,0,8.73,.212,8.73);
  band(h,ivory,3.62,0,8.78,.26,8.78);
  band(h,tile,3.816,0,8.96,.171,8.96);
  repeat(4,i=>{
    const f=G(h); f.rotation.y=i*pi/2;
    const a=G(f,0,0,4.06);
    band(a,stucco,3.318,0,8.43,.526,.34);
    band(a,trim,3.583,0,8.62,.105,.469);
    for(const s of sides){
      const u=s*3.126;
      B(a,stucco,u,1.795,0,1.82,3.389,.352);
      B(a,trim,u,1.871,.209,1.13,1.611,.078,.035);
      S(a,trim,u,2.64,.193,.565,.546,.058);
      for(const d of sides){
        B(a,'#77bbbd',u+d*.241,1.894,.265,.414,1.431,.039);
        S(a,'#77bbbd',u+d*.219,2.611,.258,.194,.311,.034);
      }
      B(a,ivory,u,1.046,.207,1.3,.115,.38);
      const x=s*2.213;
      B(a,ivory,x,1.514,0,.296,2.79,.536,.04);
      for(const y of [.405,2.454])B(a,trim,x,y,0,.405,.175,.636,.03);
    }
    repeat(16,k=>{
      const t=(k+.5)*pi/16;
      B(a,ivory,2.09*Math.cos(t),2.502+.855*Math.sin(t),.012,
        .44,.222,.464,.025).rotation.z=Math.atan2(.855*Math.cos(t),-2.09*Math.sin(t));
    });
    const tower=G(f,3.49,0,3.49);
    B(tower,stucco,0,2.401,0,1.177,4.559,1.177,.066);
    for(const y of [.452,3.653,4.66])band(tower,ivory,y,0,1.29,.19,1.29);
    for(const y of [0,pi/2]){
      const b=G(tower); b.rotation.y=y;
      repeat(3,k=>B(b,trim,(k-1)*.289,4.224,.595,.198,.531,.041,.019));
    }
    repeat(5,k=>C(tower,k%2?tile:'#bc5842',0,4.843+.175*k,0,.79-.15*k,.99-.15*k,.197,8));
    S(tower,gold,0,5.704,0,.128,.177,.128);
    if(i<2){
      band(a,trim,3.521,.281,4.82,.674,.174);
      txt(a,'LOOFF HIPPODROME',0,3.669,.376,3.602,.209,trim,gold);
      txt(a,'CAROUSEL',0,3.389,.376,3.742,.339,trim,ivory);
      lights(a,21,4.643,3.136,.37);
    }
  });
  C(h,stucco,0,4.182,0,3.275,3.275,.698,8).rotation.y=pi/8;
  repeat(8,i=>{
    const f=G(h); f.rotation.y=i*pi/4;
    repeat(5,k=>B(f,trim,(k-2)*.458,4.187,3.033,.36,.456,.042,.02));
    band(f,ivory,4.491,3.047,2.56,.092,.15);
  });
  C(h,tile,0,4.962,0,.48,3.43,.93,8).rotation.y=pi/8;
  C(h,ivory,0,5.56,0,.396,.515,.312,16);
  S(h,trim,0,5.758,0,.471,.316,.471);
  C(h,gold,0,6.147,0,.018,.086,.416);
  C(h,tile,0,.321,0,3.46,3.51,.221,64);
  C(h,gold,0,.46,0,3.46,3.46,.075,64);
  C(h,wood,0,.522,0,3.39,3.39,.072,64);
  C(h,trim,0,1.768,0,.78,.78,2.42,16);
  C(h,red,0,3.202,0,1.48,3.477,.532,48);
  C(h,gold,0,2.928,0,3.5,3.5,.122,48);
  repeat(24,i=>{
    const f=G(h); f.rotation.y=i*pi/12;
    S(f,i%2?red:ivory,0,2.869,3.364,.451,.236,.099);
    S(f,lamp,0,2.87,3.471,.068,.068,.068);
  });

  // Two instanced sets share one rotating frame. Only the riders bob.
  const wheel=G(h); wheel.userData.dynamic=true;
  const parts=[],o=new THREE.Object3D();
  const part=(c,x,y,z,w,b,d,r=0)=>{
    o.position.set(x,y,z);o.rotation.z=r;o.scale.set(w,b,d);o.updateMatrix();
    parts.push([o.matrix.clone(),new THREE.Color(c)]);
  };
  part(ivory,0,0,0,.474,.198,.173);
  part(wood,-.486,-.044,0,.257,.078,.094,.79);
  part(wood,.2,.23,0,.124,.294,.101,-.5);
  part(ivory,.296,.218,0,.142,.303,.138,-.416);
  part(ivory,.438,.408,0,.23,.134,.124,-.353);
  part(red,0,.148,0,.23,.079,.207);
  for(const s of sides){
    part(ivory,.364,.555,s*.064,.039,.098,.031,.228);
    part(ink,.461,.451,s*.119,.024,.025,.014);
    part(gold,0,.058,s*.181,.094,.094,.024);
    for(const d of sides){
      part(ivory,d*.327,-.193,s*.092,.069,.248,.068,d*.47+s*.25);
      part(ink,d*.424+s*.051,-.392,s*.092,.081,.062,.072);
    }
  }
  const riders=new THREE.InstancedMesh(new THREE.SphereGeometry(1,12,8),
    new THREE.MeshStandardMaterial(),parts.length*10);
  const poles=new THREE.InstancedMesh(new THREE.CylinderGeometry(.032,.032,2.385,10),
    new THREE.MeshStandardMaterial({color:gold}),10);
  wheel.add(riders,poles);
  const frames=[],m=new THREE.Matrix4();
  repeat(10,i=>{
    const t=i*pi/5,rad=i%2?2.812:1.932;
    const f=new THREE.Matrix4().makeRotationY(t).setPosition(rad*Math.sin(t),1.74,rad*Math.cos(t));
    poles.setMatrixAt(i,f);frames.push(f);
    parts.forEach((a,k)=>riders.setColorAt(i*parts.length+k,k===5?new THREE.Color(candy[i%6]):a[1]));
  });
  riders.frustumCulled=false;
  const spin=t=>{
    wheel.rotation.y=t*.344;
    frames.forEach((f,i)=>{
      f.elements[13]=1.397+.17*Math.sin(t*2+i*pi);
      parts.forEach(([a],k)=>riders.setMatrixAt(i*parts.length+k,m.multiplyMatrices(f,a)));
    });
    riders.instanceMatrix.needsUpdate=true;
  };
  spin(0);anim(spin);
}
