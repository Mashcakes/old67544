// Small strips of lettering, baked into the same static meshes as their
// facades. Lettering and price pylons also work in the canvas fallback.
const signMasks=new Map(),trafficHeads=[];
function facadeType(x,y,z,label,maxW,h,col='#fff3d5',light=.62){
 if(!label)return;
 if(!signMasks.has(label)){
  let c=document.createElement('canvas');c.width=240;c.height=16;
  const ctx=c.getContext('2d');ctx.font='900 15px Arial';ctx.textBaseline='top';ctx.fillStyle='white';ctx.fillText(label,1,0);
  const pix=ctx.getImageData(0,0,240,16).data,lines=[];let low=16,high=0,w=0;
  for(let j=0;j<16;j++){for(let i=0;i<240;){if(pix[4*(j*240+i)+3]<115){i++;continue}let start=i;
   while(i<240&&pix[4*(j*240+i)+3]>=115)i++;
   lines.push([start,i,j]);w=Math.max(w,i);low=Math.min(low,j);high=Math.max(high,j)
  }}signMasks.set(label,{lines,w,low,high});
 }
 let {w,lines,high,low}=signMasks.get(label),unit=h/(high-low+1),step=Math.min(unit*1.09,maxW/w);
 for(let [i,j,k] of lines){let a=x+(i-w*.5)*step,b=x+(j-w*.5)*step,t=y+h*.5-(k-low)*unit;quad(pt(a,t,z),pt(b,t,z),pt(b,t-unit,z),pt(a,t-unit,z),col,1,light)}
}
const siteType={office:'PAROLE',station:'POLICE',benchHall:'COURT',clinic:'MERCY',walt:'WALT’S',diner:'SUNRISE DINER',dealer:'COASTLINE',bodega:'BODEGA',market:'MARKET',cafe:'CEDAR',gym:'IRON TIDE',studio:'AFTERGLOW',pawn:'PAWN KINGS',library:'LIBRARY',college:'WESTGATE',service:'SERVICE',club:'VELVET',salon:'SALON',theater:'ORCHID',taxi:'TAXI',laundry:'SPIN CYCLE',bank:'PALMERA TRUST',outfit:'COAST',union:'UNION',race:'CIRCUIT',paint:'RESPray'.toUpperCase(),home:'SUNSET',depot:'LOGISTICS',junction:'MARKET',airwave:'PALM FM',crest:'CREST HOTEL',liveHall:'RIVET',outpost:'OUTFITTERS',moon:'MOONBEAM',forge:'WORKS',museo:'MARISOL',racquet:'RIDGE CLUB',boathouse:'BATHHOUSE'};
function buildingTone(x,z,l,c){
 if(l.forecourt)return '#e4ddc9';if(l.campus)return c;
 const d=district(x,z),i=l.seq%3;
 if(d==='Cypress Ridge'||d==='Vista Heights')return ['#eee2c6','#dbc7b4','#c4cebf'][i];
 if(d==='Coral Bluffs'||d==='Orchard Hill')return ['#c4d7cc','#e8cdac','#f0d0bd'][i];
 if(d==='Little Sol'||d==='Old Quarter')return ['#d69b70','#c8836a','#e2be8d'][i];
 if(d==='West Yards'||d==='Cannery Point')return ['#a36e57','#778790','#ac9a87'][i];
 if(d==='Civic Center')return ['#d0b396','#c7b8ab','#d6bc9c'][i];
 return c
}
// Props use the same local frame as their meshes, including north-facing lots.
const cargoRow=[-36,-23,-10,11,27];
function propBounds(x,z,w,d,h){
 const [a,,b]=pt(x,0,z),turn=abs(trS)>.5;
 addSolid(a,b,turn?d:w,turn?w:d,h,'scenery')
}
function streetBench(x,z,w,d,side=1){
 propBounds(x,z,w,d,1.04);
 for(let s of [-1,1])box(x+s*w*.38,.006,z,.16,.38,d*.8,'#584b49');
 box(x,.35,z,w,.18,d,'#a47347');box(x,.52,z+side*(d*.5-.067),w,.52,.135,'#87563e')
}
function planted(x,z,w,col='#e8d7b9',flowers=false){
 propBounds(x,z,w,.89,1);
 box(x,.035,z,w,.43,.89,col);tapered(x,.42,z,w*.97,.54,.82,w*.87,.68,'#46815b');
 if(flowers)for(let i=0;i<5;i++)box(x+(i-2)*w*.161,.935,z+.09*(i%2),.295,.16,.29,i%2?'#f28872':'#ffd584')
}
function urbanFacade(l,x,z,w,d,h,side,kind){
 const q=district(x,z),tier=areas[q]?.[1]||1,up=tier>=1.08,number=l.seq,base=z+side*d*.5,t=l.template;
 if(l.campus||l.id==='boathouse')return;
 tr(x,base,side<0?PI:0);
 if(t==='loft'||t==='residence'){
  const color=up?'#f8f2de':['#c29170','#546c70','#765e5c'][number%3];
  const trim=up?'#5e6b67':'#745648';
  for(let s of [-1,1]){
   let a=s*w*.267;box(a,1.04,.07,w*.26,1.68,.14,trim);box(a,1.15,.151,w*.248,1.47,.07,number%2?'#41616c':'#536071',number%4===1?2:0);
   box(a,1.08,.235,.109,1.65,.069,color);box(a,.93,.173,w*.275,.14,.47,color);
   if(up){
    box(2.1*s,.02,.825,.25,3.22,.25,color);propBounds(2.1*s,.825,.25,.25,3.24);planted(a,1.42,3.84,'#d9c5ac',number%3===0);
    let span=w*.45-2.68;propBounds(s*(2.69+span*.5),5.3,span,.5,1.23);box(s*(2.69+span*.5),.06,5.3,span,.52,.36,'#b59e89');box(s*(2.69+span*.5),.59,5.3,span,.11,.49,color);
    box(s*(2.69+span*.5),.68,5.3,span-.35,.54,.51,number%3?'#477558':'#628539');box(2.74*s,.04,5.31,.46,1.44,.46,trim);box(2.74*s,1.49,5.31,.37,.27,.37,'#ffe4b1',2);
   }else{
    box(a,2.72,.28,w*.27,.19,.81,color);box(a,.34,.59,.215,.65,.215,'#807070');
   }
  }
  box(0,3.14,.547,5.3,.24,up?2.53:1.55,up?'#fff1d5':trim);box(1.58,2.22,.17,.26,.46,.21,'#ffcb78',2);
  if(!up){box(-3,.05,3.65,.081,1.09,.08,'#585260');box(-3,1.12,3.64,.328,.297,.477,'#963f36');if(t==='loft'){box(w*.369,3.28,.28,2.8,.13,.69,'#705f53');box(w*.37,3.39,.24,1.47,.69,.51,'#849295')}}
  if(up&&h>8.2){box(0,3.67,.48,w*.67,.21,1.97,'#fbefd3');box(0,4.76,1.39,w*.67,.09,.112,'#426876');for(let j=-4;j<=4;j++)box(w*.081*j,3.85,1.39,.073,.98,.072,'#446775')}
 }else{
  const title=l.forecourt?'MART':siteType[l.id]||(!l.extra?l.n.split(' ')[0].toUpperCase():''),awning=['cafe','diner','bodega','market','studio','exhibit','salon'].includes(t);
  let col=l.forecourt?stationBrands[l.brand][2]:l.id==='diner'?'#bf4537':l.id==='walt'?'#1e3441':q==='Civic Center'?'#284663':t==='club'?'#421d50':t==='market'?'#246b53':'#303442';
  if(title){
   const size=Math.min(w*.79,Math.max(10,title.length*1.04));
   box(0,3.25,.41,size,1.51,.4,col);box(0,4.72,.43,size+.16,.081,.48,l.col,.75);
   facadeType(0,4,.63,title,size-.57,.93,'#fff4db',.81);
  }
  if(awning){
   for(let s of [-1,1]){
    let n=w*.373/9;
    for(let a=-4;a<=4;a++){
     let x=w*s*.255+a*n,k=a%2?col:number%4===2?'#ffd493':'#fff0c8';
     quad(pt(x-n*.51,3.44,.18),pt(x+n*.51,3.44,.18),pt(x+n*.51,2.77,2.37),pt(x-n*.51,2.77,2.37),k);
     quad(pt(x-n*.51,2.77,2.37),pt(x+n*.51,2.77,2.37),pt(x+n*.51,2.49,2.37),pt(x-n*.51,2.49,2.37),k,.88)
    }
    planted(s*w*.366,1.31,2.73,'#915439',!l.extra);
    if(!l.extra){
     propBounds(w*s*.204,2.74,2.65,1.06,.84);
     cylinder(w*s*.204,.03,2.74,.108,.78,'#423538',6);disc(w*s*.204,.83,2.74,.71,.71,'#e2cfaa',9);
     for(let j of [-1,1])box(w*s*.204+j*1.05,.08,2.73,.55,.431,.57,col)
    }
   }
  }
  if(kind==='D'){
   for(let s of [-1,1]){
    box(s*w*.418,.03,.42,.65,4.37,.86,'#454b59');if(!awning)planted(s*w*.371,1.98,3.75,'#62656a');
    box(s*w*.38,5.42,.38,1.43,6.46,.1,l.col,.12);box(s*w*.38,10.49,.463,1.44,.53,.09,'#fff1c2');
   }
   box(0,3.01,1.03,w*.47,.22,2.31,'#83a4ab');
  }else if(kind==='I'||q==='West Yards'){
   for(let s of [-1,1]){box(w*s*.459,.1,.17,.327,h-.1,.28,'#565761');box(w*s*.31,5,.22,2.5,.22,.47,'#fff4d5',2)}
   for(let j=0;j<6;j++){let a=w*.5*(j/3-.8);box(a,h-.65,.062,2.33,.47,.092,'#414d58')}
   for(let j=0;j<2;j++){let a=w*(.17+j*.079);cylinder(a,h,-d*.52,.88,8+j*3,'#575867',7,.64);cylinder(a,h+6.25+j*3,-d*.52,.74,1,'#d17b53',7)}
  }else if(!l.forecourt&&!l.private&&!awning){
   for(let s of [-1,1]){
    box(s*w*.096,.67,.19,.12,2.45,.22,'#d8c3a5');if(!l.extra)planted(s*w*.32,1.67,2.65,'#c1b2a0',up);
    if(t==='club'||t==='arcade'||t==='theater'){box(s*w*.394,.3,.43,.26,4.68,.49,'#fd8ee1',1);box(s*w*.394,4.98,.43,.26,.7,.49,'#86eaff',1)}
   }
  }
  if(t==='walt'){
   for(let s of [-1,1]){
    const xx=s*8.89;box(xx,.091,.37,9.8,3.57,.18,'#314050');
    for(let j=0;j<6;j++)box(xx,.3+j*.558,.483,9.8,.085,.108,'#707583');
    for(let j of [-1,1]){box(xx+j*5.1,.04,.48,.38,3.86,.42,'#d97437');box(xx+j*5.1,3.94,.48,.29,.17,.42,'#ffedb2',1)}
    for(let j=0;j<4;j++)flat(s*(3.48+j*4.09),.043,8.87,.116,8.03,'#f4e4bd');
    propBounds(15*s,14,.18,.18,7);box(15*s,0,14,.17,7.06,.17,'#e0cdad');box(15*s,3.56,14,.93,3.49,.226,'#ec7538');
    for(let j=0;j<3;j++)box(15*s,3.9+j*.329,14.15,.94,.086,.1,'#ffd491',.62);
   }
   box(0,5.18,.17,10.62,1.75,.6,'#ed7335');facadeType(0,6.03,.49,'AUTO LOT',9.35,1.07,'#282638',.18)
  }
 }
 tr()
}
function drawForecourt(l){
 const [brand,col,ink]=stationBrands[l.brand],white='#fff2d5',night='#203045';
 tr(l.x,l.z,l.v<0?PI:0);
 flat(0,.031,-4,37.6,28,'#74777a');flat(0,.038,-9.31,27.63,4.63,'#c9c1ae');
 for(let s of [-1,1]){
  const a=5.31*s;
  box(a,.035,0,1.71,.154,7.31,'#d6c6a5');box(a,.11,0,.6,4.93,.6,ink);box(a,3.63,0,.64,.43,.64,col,.25);
  for(let k of [-1,1]){
   let z=k*1.82;
   box(a,.18,z,.9,1.29,1.3,col);box(a,1,z,.93,1.08,1.24,white);
   box(a,1.27,z,.97,.553,.941,night);box(a,1.43,z,.982,.232,.647,'#78e7db',.78);
   box(a,2.06,z,.97,.233,1.42,ink);box(a,.575,z,.943,.26,1.36,ink);
   for(let b of [-1,1]){
    link([a+b*.41,1.02,z+.52],[a+b*.79,.43,z+.26],.042,night,.052,4);
    link([a+b*.79,.43,z+.26],[a+b*.58,1.67,z-.47],.051,night,.048,4)
   }
   cylinder(a,.17,k*3.07,.111,.92,'#e6b449',6);cylinder(a,.79,k*3.07,.116,.18,ink,6);
   flat(a+s*2.81,.04,k*2.72,.109,4.9,'#f3d494');
   box(a,4.9,k*2.6,4.11,.14,.38,white,1)
  }
  addSolid(l.x+a,l.z,1.63,7.32,4.9);
  propBounds(s*10.23,-8.21,.93,1.44,1.99);propBounds(12.54*s,-6,.16,.16,1.26);
  box(12.54*s,.04,-6,.16,1.24,.16,'#ebbd54');flat(13.3*s,.041,-4.13,.132,6.58,'#f4e3be');
 }
 box(0,5.04,0,21.83,.38,10.23,white);box(0,5.41,0,22.27,1.06,10.56,ink);box(0,6.44,0,22.27,.31,10.58,col,.63);
 box(0,4.957,0,21.83,.106,10.23,'#c1c6c0');
 for(let s of [-1,1]){box(s*7.5,5.91,5.3,6.31,.19,.051,col,1);flat(s*1.47,.036,7.46,.14,2.7,white)}
 facadeType(0,5.99,5.303,brand.toUpperCase(),7.74,.86,'#fffbec',1);
 const sign=l.u*l.v*14.81;
 box(sign,.062,6.06,.661,6.895,.72,ink);box(sign,3.311,6.06,4.21,4.48,.62,ink);box(sign,6.29,6.06,4.23,1.58,.66,col,.62);
 facadeType(sign,7.04,6.416,brand.toUpperCase(),3.8,.7,ink,.23);facadeType(sign,5.55,6.419,'GAS',3.15,.73,white,.95);facadeType(sign,4.29,6.419,'EV',2.18,.71,'#78efdd',1);
 box(sign,2.93,6.02,4.2,.41,.54,col,.76);addSolid(l.x+l.v*sign,l.z+l.v*6.06,.68,.76,7.78);
 for(let s of [-1,1]){box(s*10.23,.083,-8.21,.91,1.7,1.42,'#124251');box(s*10.23,1.69,-8.21,.92,.3,1.43,'#5addd1',.88);flat(s*10.23,.049,-4.41,3.8,5.73,'#45867c');flat(s*10.23,.061,-4.42,1.28,.26,white);flat(s*10.23,.063,-4.42,.26,1.25,white)}
 tr()
}
function drawStationPrices(){
 if(p.lot)return;
 for(const l of fuelStops){if(dist(p,l)>59||!visible(l,27))continue;
  tr(l.x,l.z,l.v<0?PI:0);const x=l.u*l.v*14.81;
  for(let [y,label,n,c] of [[5.55,'GAS',pumpRate(l),'#ffe784'],[4.29,'EV',pumpRate(l,true),'#81f4cf']]){
   box(x,y-.55,6.47,3.9,1.1,.05,'#182a36');facadeType(x-1.19,y,6.53,label,1.16,.43,c,1);facadeType(x+.64,y,6.53,n.toFixed(2),2.31,.72,c,1)
  }tr()
 }
}
function drawSignalLights(){
 for(const q of trafficHeads){if(abs(p.x-q.x)>67||abs(p.z-q.z)>67||!visible(q,7))continue;
  const phase=mod(Math.floor(worldTime/7)+q.i+q.j,2),late=mod(worldTime,7)>6.2;
  for(let b of [0,1]){tr(q.x,q.z,b*PI/2);let light=phase!==b?0:late?1:2;box(0,4.15-light*.327,.219,.24,.251,.249,['#ff6248','#ffbf30','#28e4ac'][light],1)}tr()
 }
}
function streetFurniture(i,j,k,x,z,r){
 const area=district(x,z),cost=areas[area]?.[1]||1,com=['S','D','X','H'].includes(k),work=k==='I'||area==='West Yards'||area==='Cannery Point';
 if(i===6&&(j===2||j===7))neighborhoodStop(j===2?L.orchard:L.terrace);
 tr();let hx=road(i),hz=road(j);
 if(com||work){
  const q={x:hx+7.87,z:hz+7.87,i,j};trafficHeads.push(q);tr(q.x,q.z);propBounds(0,0,.15,.15,4.6);box(0,-.13,0,.123,4.74,.123,'#373743');
  for(let b of [0,1]){tr(q.x,q.z,b*PI/2);box(0,3.32,.093,.437,1.28,.24,'#242939');for(let u=0;u<3;u++)box(0,4.13-u*.33,.208,.253,.27,.062,'#483f39')}
  tr();flat(x,-.029,hz+4.86,12,.27,'#d5d2c7');flat(hx+4.86,-.029,z,.27,12,'#d5d2c7');
 }
 if(k!=='B'){
  const q={x:hx+7.95,z:z+38};tr(q.x,q.z);propBounds(0,0,.11,.11,2.9);box(0,.02,0,.08,2.49,.08,'#7e8184');box(0,1.65,0,1.074,1.28,.09,'#e4e0d2');box(0,1.78,.066,.889,.934,.023,'#bc4d39');box(0,1.862,.091,.747,.758,.025,'#f3f1e4');facadeType(0,2.248,.11,String(localLimit(q)),.65,.44,'#262f38',.17);
  tr();for(let a of [-1,1]){
   for(let j=0;j<11;j++)flat(x+j*8.01-40,.024,z+a*48.3,.029,3.2,cost>1.04?'#969487':'#736c69');
   if(!work&&k==='R'&&cost>1.03){let g=x+a*41.72;flat(g,.035,z,5.7,11.31,'#637e47');tree3(g,z,7.7,r)}
  }
  if(com){for(let s of [-1,1]){tr(x+42*s,z-3*s);propBounds(0,0,1.08,.99,1.22);box(0,.02,0,1.03,1.09,.92,'#394b56');box(0,1.08,0,1.08,.141,.99,'#566776');box(0,.82,.48,.7,.16,.061,'#212330');tr()}}
 }
 if(k==='D'||k==='H'||k==='X'){
  for(let s of [-1,1]){
   const seatX=x+(k==='D'?31:16)*s;
   tr(seatX,z+43);planted(0,0,5.65,'#c6b59f',true);streetBench(0,.93,2.93,.76,-1);tr();
   palm3(seatX+4.3*s,z+42.91,8.9,r);
   if(k==='X'||k==='H'){
    tr(x+s*29,z+43.31);planted(0,0,5.92,'#b9a598');box(0,.09,0,.133,6.93,.133,'#494355');box(0,3.37,0,1.633,3.6,.19,k==='H'?'#367f84':'#22557a');box(0,3.51,.116,1.55,.28,.11,'#fcb65e');box(0,6.48,.116,1.55,.274,.116,'#ebe5c4');box(0,5.11,.139,1.13,.14,.115,'#efd7a2');box(0,4.59,.139,.15,1.137,.122,'#efe4ca');tr()
   }
  }
 }
 if(work){
  tr();for(let j=0;j<9;j++){flat(hx+r(-5,5),-.033,z+r(-42,42),r(.5,2.72),r(1,4.5),j%2?'#484957':'#393d49');flat(x+r(-39,39),.024,z+r(36,45),r(.75,3.6),r(.14,1.6),'#776f69')}
  if(k==='I'){
   for(let s of [-1,1]){propBounds(x+s*34,z+32,5.37,3.56,2.8);box(x+s*34,0,z+32,5.37,1.31,3.56,'#aa7851');box(x+s*34,1.33,z+32,4.31,1.46,3.21,'#bc8c63');for(let h=0;h<4;h++)flat(x+s*(h*4+8),.02,z+36,.146,12,'#ddbd74')}
   for(let offset of cargoRow){let X=x+offset;for(let f=0;f<7;f++)box(X+f*.94-2.84,.18,z+25.705,.056,2.47,.047,'#574541');box(X+1.9,1.64,z+25.771,1.56,.65,.073,'#ebe4be')}
  }
 }
 if(k==='P'){
  for(let s of [-1,1]){tr(x+s*26,z+5);planted(0,0,8.02,'#d4ba90',true);tr()}
  if(i===-2&&j===EDGE){
   tr(x,z-24);let edge='#466666';flat(0,.026,0,17,13,'#bba588');
   for(let side of [-1,1]){
    box(1.31*side,0,5.88,.153,4.33,.156,edge);
    for(let n=-3;n<=3;n++){
     if(n===0&&side>0)continue;
     box(n*2.61,0,side*5.88,.153,4.33,.156,edge);box(n*2.61,1.08,side*5.82,2.49,3,.1,n%2?'#7aafa1':'#789d96')
    }
    quad(pt(-8.4,4.3,side*6.16),pt(8.4,4.3,side*6.16),pt(8.4,6.77,0),pt(-8.4,6.77,0),'#83bfb1');
    for(let n=-3;n<=3;n++)link([n*2.61,4.4,side*6.14],[n*2.61,6.9,0],.088,edge,.068,4);
    box(side*4.77,0,5.88,7.08,1.08,.18,edge);box(side*8.23,0,0,.17,1.08,11.8,edge);
    addSolid(x+side*4.77,z-18.12,7.08,.18,4.33);box(side*8.23,1.08,0,.12,3,11.8,'#72948f');addSolid(x+side*8.23,z-24,.17,11.8,4.3)
   }
   box(0,0,-5.88,16.5,1.08,.18,edge);box(0,4.06,5.91,17,.59,.48,edge);box(0,3.44,6.16,8.91,.96,.19,'#274b45');facadeType(0,3.94,6.268,'CYPRESS',8.4,.75);tr();addSolid(x,z-29.88,16.5,.18,4.36)
  }
 }
 for(const l of places.filter(t=>t.i===i&&t.j===j&&t.id.startsWith('bus'))){
  const side=l.z>z?1:-1;tr(l.x,l.z-side*1.57,side===1?0:PI);
  propBounds(0,-.594,4.38,.68,2.63);propBounds(2.12,.183,.13,.13,3.82);
  for(let s of [-1,1])box(s*1.13,.02,-.52,.15,.31,.39,'#344c5d');
  for(let s of [-1,1])box(2.13*s,0,-.826,.12,2.53,.122,'#344c5d');
  box(0,.22,-.88,4.09,2.15,.069,'#54767f');box(0,2.47,-.33,4.78,.21,1.77,'#f49e43');box(0,2.413,-.19,3.91,.042,.25,'#ffc866',1);box(0,.267,-.516,2.84,.25,.491,'#a58563');box(2.12,0,.183,.115,3.55,.11,'#28374e');box(2.12,2.68,.183,1.02,1.14,.124,'#293858');facadeType(2.12,3.23,.257,'B',.76,.74,'#ffd678');tr()
 }
 tr()
}
function neighborhoodStop(l){
 const farm=l.id==='orchard',color=farm?'#28654a':'#33576c',paint='#fff0cb',wood='#b9794f';
 tr(l.x,l.z-4);flat(0,.043,0,12,9,'#c2ab8e');
 for(const s of [-1,1]){
  for(const a of [-1,1]){box(s*4.3,0,a*1.72,.18,3.52,.18,color);addSolid(l.x+s*4.3,l.z-4+a*1.72,.19,.19,3.52)}
  planted(5.1*s,.58,1.37,wood,true);
  box(s*2.18,.04,0,3.81,.93,1.44,wood);box(s*2.18,.97,0,3.92,.11,1.55,paint);addSolid(l.x+s*2.18,l.z-4,3.93,1.58,1.06);
  if(farm){
   for(let i=0;i<3;i++){let a=s*(.97+1.19*i);box(a,1.08,0,1.12,.22,1.17,'#805235');for(let k=0;k<6;k++)oval(a+(k%3-1)*.32,1.32,k<3?-.24:.24,.176,.187,.17,['#cd4736','#f39f38','#91b442'][i],6)}
  }else{
   for(const z of [-1.35,1.35]){
    box(s*2.18,.28,z,3.45,.18,.52,wood);propBounds(s*2.18,z,3.45,.52,.46);
    for(const a of [-1,1])box(s*2.18+a*1.28,.04,z,.14,.25,.44,wood)
   }
   cylinder(s*2.18,1.08,0,.194,.36,'#c06e53',7);oval(s*2.18,1.55,0,.3,.29,.3,'#46815b',7)
  }
 }
 for(let j=-7;j<=7;j++){
  const x=j*.69,c=j%2&&farm?paint:color;
  for(let s of [-1,1])quad(pt(x-.35,3.92,0),pt(x+.35,3.92,0),pt(x+.35,3.15,s*2.31),pt(x-.35,3.15,s*2.31),c)
 }
 box(0,2.62,2.32,10.32,.6,.19,color);facadeType(0,2.92,2.43,farm?'ORCHARD FRUIT':'SUNSET PAVILION',7.9,.48,paint);
 for(let i=0;i<6;i++)flat(0,.047,4.48+i*.93,4.7,.89,i%2?'#cbba9d':'#d5c3a5');
 for(const s of [-1,1]){
  if(farm){
   const x=7.22*s;disc(x,.043,3.82,1.17,1.17,'#84623e',10);cylinder(x,0,3.82,.18,2.7,wood,7,.115);
   oval(x,3.25,3.82,1.76,1.79,1.65,'#497947',8);oval(x+.38,4.1,3.58,1.26,1.32,1.31,'#65944e',8);
   for(let n=0;n<7;n++){let a=n*.47+.24;oval(x+cos(a)*1.65,3.12+sin(4*a)*.65,3.82+sin(a)*1.58,.121,.125,.121,'#ffaa40',6)}
   addSolid(l.x+x,l.z-.18,.32,.32,2.7)
  }else{
   planted(7.29*s,3.86,3.34,'#ad6549',true);
   link([s*4.27,2.63,2.32],[0,2.28,2.32],.022,color,.022,4);
   for(let n=0;n<5;n++){const u=.48+n*.846;oval(s*u,2.17+u*.082,2.32,.09,.14,.09,['#ffac66','#ffdb97','#64d4b6'][n%3],6)}
  }
 }
 tr()
}
function localFinish(l){
 if(l.id==='crest')return ['#c6b39e',1];
 if(l.id==='liveHall')return ['#593e50',6];
 if(!['loft','residence'].includes(l.template))return null;
 const price=localPrice(l.id);
 return price>=1.08?['#e2cfb6',l.seq%2?0:4]:price<.96?['#ac8879',2]:l.seq%2?['#93a29c',1]:['#b59886',3]
}
function avenueTrim(t,z,w,accent){
 const l=L[p.lot],name=({broadcast:'PALM FM',workshop:'WEST YARDS',exhibit:'MARISOL',outpost:'OUTFITTERS',forecourt:l.forecourt?stationBrands[l.brand][0].toUpperCase()+' MART':'',club:l.id==='liveHall'?'RIVET HALL':'',motel:l.id==='crest'?'THE CREST':''})[t];
 if(name){
  box(0,1.62,z+.09,4.9,1,.1,'#1f2b3b');box(0,1.61,z+.16,4.88,.066,.05,accent,.72);facadeType(0,2.14,z+.152,name,4.51,.48,'#fff4d3',.88);
  if(t==='broadcast'||t==='club')for(let s of [-1,1])for(let i=0;i<8;i++)box(s*(2.78+i*.45),.49,z+.15,.24,.69+abs(sin(worldTime*2+i*.45))*1.28,.1,i%2?accent:'#f5ac73',.46);
  if(t==='forecourt')for(let s of [-1,1]){box(s*4.72,2.36,z+.14,4.55,.34,.12,accent,.63);box(s*4.72,2.21,z+.14,4.55,.1,.12,'#ffefce')}
  return true
 }
 if(t!=='residence'&&t!=='loft')return false;
 const upscale=localPrice(l.id)>=1.08;
 box(0,.73,z,w,.06,.1,upscale?'#f6dfc6':'#7a6053');
 box(0,1.02,z,3.65,1.63,.08,upscale?'#9a6b39':'#574232');box(0,1.11,z+.06,3.47,1.45,.07,'#96bfc0');
 box(0,1.11,z+.11,3.48,.56,.06,'#3f6878');box(-.77,1.8,z+.11,.41,.42,.05,'#f8c56e');
 if(upscale)for(let x of [-2.28,2.28]){box(x,1.68,z+.14,.14,.66,.16,'#ffdfaa',.7);box(x,1.63,z+.14,.25,.08,.21,'#896b4d')}
 return true
}
