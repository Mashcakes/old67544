let bay658=null;
const names658={paint:['Tessa Respray','Paint, wheels and speed parts'],service:['Palmera Service','Harbor workshop · service and repair']};
const lifts701=[-8.75,8.75];
function workshop701(l,face){
 const {x,z,w,d}=l.bounds,h=d*.5,u=w*.5,custom=l.id==='paint',ink=custom?'#183943':'#253a58',rib=custom?'#f4d9ad':'#dbe5e7',stripe=custom?'#dc6547':'#efae40',shade=custom?'#59918a':'#49698a',wall=custom?'#c1b6a3':'#9eacb9';
 const yaw=face<0?PI:0,shop=l.bay701={x,z,face,yaw,ink,stripe,rib,doors:[]};
 const hit=(a,b,W,D,H=5)=>addSolid(x+a*face,z+b*face,W,D,H);
 tr(x,z,yaw);
 // An open floor with three actual openings: two rolling shutters and reception.
 flat(0,.011,0,w,d,'#777a7a');flat(0,.009,h+6,w-1,12.1,custom?'#787575':'#727a80');
 for(let i=-8;i<=8;i++)flat(i*2,.013,0,.022,d,'#575e63');
 for(let j=-4;j<=4;j++)flat(0,.014,j*2,w,.022,'#51585d');
 const block=(a,b,W,D,H,col)=>{box(a,0,b,W,H,D,col);return hit(a,b,W,D,H)};
 block(0,-h+.15,w,.3,6.7,wall);
 box(0,.02,-h+.34,w,1.4,.11,ink);box(0,1.48,-h+.37,w,.16,.09,stripe,.1);
 box(0,6.48,0,w+.4,.36,d+.44,ink);box(0,6.8,h+.01,w+.52,.23,.64,stripe);
 box(0,4.72,h-.15,w,1.92,.42,ink);box(0,4.68,h+.16,w,.14,.18,rib);
 const letter=custom?'TESSA RESPRAY':'PALMERA SERVICE';
 facadeType(0,5.77,h+.091,letter,16.2,1.02,rib,.54,true);
 for(const s of [-1,1]){
  const a=8.75*s;
  block(s*(u-.16),0,.32,d,6.54,wall);box(s*(u-.37),1.44,0,.09,.22,d,stripe,.22);
  block(s*(u+12.75)/2,h-.14,u-12.75,.36,4.78,custom?'#b95340':shade);
  block(3.13*s,h-.14,3.24,.36,4.78,wall);
  for(const q of [-1,1]){
   box(a+q*3.92,0,h-.21,.24,4.8,.58,ink);
   box(a+q*3.78,0,h+.14,.16,4.68,.13,rib);
   const X=a+q*4.22;
   cylinder(X,0,h+.72,.104,1.18,stripe,9);cylinder(X,.77,h+.72,.11,.14,rib,9);cylinder(X,.87,h+.72,.111,.044,ink,9);hit(X,h+.72,.22,.22,1.18);
   // The painted guide continues onto the shop floor; sides of the ramp are solid.
   flat(a+q*1.96,.023,4.64,.096,19,stripe);flat(a+q*2.115,.024,-.58,.045,8.72,rib);
   const post=a+q*2.83;
   block(post,-1,.36,.46,3.65,shade);box(post,0,-1,.56,.14,.77,ink);
   box(post,1.27,-.76,.265,.62,.064,ink);box(post,1.46,-.72,.07,.086,.04,'#c8eda2',.9);box(post,3.43,-1,.39,.27,.5,stripe);
   for(let j=0;j<5;j++)box(post,.19+.175*j,-.756,.367,.058,.015,j%2?ink:stripe);
   for(let j=0;j<5;j++)flat(a+q*1.99,.026,h+1.27+j*1.47,.16,.76,rib);
   box(a+q*2.6,4.97,-1,.08,.08,14.38,ink);box(a+q*2.6,4.91,-1,.136,.085,12.28,'#fff3cf',.92)
  }
  box(a,3.65,-1,5.98,.32,.39,shade);box(a,3.67,-.791,1.72,.255,.05,ink);facadeType(a,3.8,-.761,'LIFT 0'+(s<0?1:2),1.32,.17,rib,.61);
  // Surround the doors with enamel sign panels, a number and status light.
  box(a,4.07,h+.28,7.98,.64,.44,shade);facadeType(a,4.39,h+.52,s<0?'01   /   DRIVE IN':'02   /   DRIVE IN',5.63,.385,'#fff7e4',.62);
  for(let j=-1;j<=1;j++){box(a+2.64*j,4.83,h+.56,2.23,.13,1.13,ink);box(a+2.64*j,4.797,h+.91,1.96,.043,.092,'#ffe6af',.92)}
  if(custom){
   for(let j=0;j<6;j++)for(let k=0;k<2;k++)box(s*(10.8+.93*j),4.97+.88*k,h+.092,.93,.88,.066,(j+k)%2?rib:ink);
   for(let i=0;i<9;i++)box(s*(13.4+i*.485),.42,h+.085,.16,3.71,.13,i%3?ink:rib);
   box(a,6.84,-2,6.6,.67,4.6,shade);box(a,7.45,-2,6.98,.25,4.95,ink)
  }else{
   for(let j=0;j<8;j++)box(s*(9.8+j*.93),5.26,h+.12,.76,.89,.07,'#74929f',.17);
   for(let i=0;i<11;i++)box(s*(13.58+i*.394),.09,h+.06,.047,4.59,.052,ink);
   box(s*15.55,1.38,h+.099,4.98,.41,.048,stripe);box(a,6.83,-3.14,3.3,1.26,2.69,'#7d8b91');
   for(let i=0;i<5;i++)box(a,7.06+i*.181,-1.78,2.66,.104,.064,ink)
  }
  // Painted wheel tracks, rubber mats, stop bar and tall rear wall graphics.
  flat(a,.018,-.56,3.77,8.54,'#555d60');for(let i of [-1,1])flat(a+i*.85,.021,-.56,.37,7.68,'#3a4248');
  flat(a,.024,-4.78,3.92,.22,stripe);flat(a,.024,3.56,3.9,.094,rib);
  for(let j=0;j<3;j++)for(let i of [-1,1])for(let n=0;n<6;n++)flat(a+i*(n*.093+.048),.024,11.5+1.65*j+n*.081,.153,.17,'#e9d6a7');
  box(a,2.04,-h+.37,10.9,3.31,.065,ink);box(a,2.31,-h+.42,9.65,.085,.056,stripe);
  facadeType(a,4.25,-h+.435,custom?'TESSA':'HARBOR',8.13,1.34,rib,.56,true);
  facadeType(a,2.98,-h+.436,s<0?custom?'COLOR STUDIO':'ALIGNMENT':custom?'PERFORMANCE':'SERVICE',7.1,.41,custom?'#7cd6c7':'#fed088',.49);
  for(let j=-1;j<2;j++){
   const i=a+2.34*j;block(i,-7.81,2.24,.82,1.03,custom?'#a83e31':'#37567c');box(i,1.01,-7.8,2.29,.089,.91,'#34363e');
   for(let k=0;k<4;k++)box(i,.196+k*.225,-7.38,2,.041,.044,'#c1cad0');
   for(let k=-2;k<=2;k++){
    cylinder(i+k*.333,1.11,-7.82,.126,k%2?.319:.24,[rib,shade,stripe,'#48515b','#926860'][k+2],9);
    cylinder(i+k*.333,k%2?1.421:1.341,-7.82,.128,.026,'#c6cace',9)
   }
  }
  // Tire racks and a bench with task light. Fixtures take real floor space.
  for(let j=0;j<3;j++){
   const i=s*15.35,b=2.65-j*3.51;block(i,b,1.41,3.38,.174,ink);
   for(let k=0;k<3;k++){
    const y=k*.87+.176;
    for(let m of [-1,0,1]){cylinder(i,y,b+m*.985,.443,.28,'#20262b',14);cylinder(i,y+.28,b+m*.985,.371,.06,'#354149',12);cylinder(i,y+.349,b+m*.985,.216,.017,'#131d22',12)}
    box(i,y+.672,b,1.5,.065,3.4,shade)
   }
   for(let n of [-1,1])box(i-s*.706,.045,b+n*1.673,.095,3.032,.09,stripe)
  }
  // A sliding gate shares the city's broad phase. It ceases to obstruct only
  // once there is room, and a vehicle straddling it keeps the curtain raised.
  const gate=hit(a,h-.245,7.72,.17,4.1);gate.gate701=true;
  shop.doors.push({x:x+a*face,z:z+face*(h-.245),gate,open:0,local:a,front:h-.245});
  box(1.49*s,0,h-.21,.13,3.13,.33,ink);box(s*3.02,.85,h+.06,2.8,2.22,.059,'#37505f');box(s*3.02,1.75,h+.11,2.8,.072,.061,rib);
  for(let k=0;k<5;k++)box(s*3.12,1.03+k*.419,h+.11,2.5,.037,.05,'#69838a');
  box(a,5.13,-1,1.4,.219,14,shade)
 }
 box(0,3.13,h-.15,3.1,1.61,.4,ink);facadeType(0,3.84,h+.08,'RECEPTION',2.65,.36,rib,.53);
 block(0,4.82,4.2,1,1.14,ink);box(0,1.14,4.82,4.4,.098,1.18,rib);box(0,.4,5.336,4.03,.224,.062,stripe);
 box(.84,1.24,4.94,.28,.38,.15,ink);box(.84,1.48,4.94,.8,.51,.15,'#292833');box(-.94,1.24,4.85,.54,.1,.54,shade);
 for(let j=-1;j<2;j++){
  box(0,6.13,j*5,w-.54,.29,.225,ink);
  for(let i of [-1,1])box(i*4.52,5.77,j*5,.17,.351,.21,shade)
 }
 tr();citySigns.push({x,z:z+face*(h+.64),y:7.95,n:l.n,col:l.col,id:l.id})
}
function lane701(q){
 if(!q||q.removed||q.stored||q.lot||q.deck88)return;
 for(const id of shops646){
  const l=L[id],b=l?.bay701;if(!b||abs(q.x-b.x)>18.46||abs(q.z-b.z)>26)continue;
  const x=(q.x-b.x)*b.face,z=(q.z-b.z)*b.face;if(z< -9.5)return;
  const lane=x<0?1:2,dx=x-lifts701[lane-1],dy=z+.58,d=CAR[q.type],angle=abs(sin(q.a||0));
  const set=!!d&&abs(dx)<1.34&&abs(dy)<2.67&&angle<.51&&abs(dx)+angle*d.l*.5+d.w*.5<2.59&&d.h<3.68&&d.l<7.8;
  return {id,l,b,lane,x,z,dx,dy,set,door:b.doors[lane-1]}
 }
}
const inside701=c=>{const r=lane701(c);return !!r&&r.z<9.65};
const shop658=c=>lane701(c)?.id||shops646.find(id=>dist(L[id].entry,c)<26)||'paint';
function tick658(dt){
 for(const id of shops646){
  const l=L[id],b=l.bay701;if(!b)continue;
  const near=abs(p.x-b.x)<40&&abs(p.z-b.z)<40;
  if(!near&&!b.awake)continue;
  b.awake=near;
  for(const d of b.doors){
   const gap=dist(p,d),inside=(p.z-b.z)*b.face<9.6;
   const arrival=!p.lot&&gap<(p.ride?18.6:8.5)&&(inside||serviceOpen(l));
   const parked=G.cars.some(c=>!c.deck88&&!c.removed&&!c.stored&&abs(c.x-d.x)<4.28&&abs(c.z-d.z)<CAR[c.type].l*.5+.47&&(d.open>.48||(c.z-d.z)*b.face<CAR[c.type].l*.44));
   const held=abs(p.x-d.x)<4.45&&abs(p.z-d.z)<4.7&&!p.lot&&(inside||d.open>.49);
   const occupied=G.cars.some(c=>!c.deck88&&!c.removed&&!c.stored&&!c.ai&&abs(c.x-d.x)<4.1&&(c.z-d.z)*b.face<0&&(c.z-d.z)*b.face> -18);
   const to=arrival||parked||held||occupied?1:0;
   if(d.last!==G.seed){d.last=G.seed;d.open=(held||parked||occupied)?1:0}
   if(d.open!==to){const t=d.open;d.open=cl(t+(to?dt/1.84:-dt/2.53),0,1);if(t===1||t===0){if(gap<17)Sound.play('enter221')}}
   d.gate.gap701=d.open*4.24;d.gate.h=d.open>.46?0:4.1
  }
 }
}
function aperture701(d,shop,open){
 const {local:x,front:z}=d,k=d.open;
 box(x,3.99,z,7.8,.75,.16,shop.ink);
 for(let j=0;j<10;j++){
  const y=k*4.24+j*.41;
  if(y>=4.105)continue;
  box(x,y,z,7.64,.401,.142,j===0?shop.ink:'#8d9ba4');
  box(x,y+.321,z,7.65,.052,.166,'#bdc5c5');
  if(j===4)for(let i=-2;i<=2;i++)box(x+i*1.46,y+.031,z,1.31,.3,.184,'#263947')
 }
 box(x+3.976,2.31,z+.632,.284,.67,.151,shop.ink);
 for(let i=0;i<2;i++)box(x+3.976,2.38+.269*i,z+.716,.187,.182,.049,open&&k>.48?i?'#318070':'#99fccc':i?'#ff795b':'#3b4d4b',.97)
}
function draw701(){
 for(const id of shops646){const l=L[id],b=l.bay701;if(!b||!visible(b,25)||dist(p,b)>152)continue;
  tr(b.x,b.z,b.yaw);for(const d of b.doors)aperture701(d,b,serviceOpen(l));tr()
 }
}
function apron701(c,dt){
 const a=lane701(c);if(!a||a.z>16||a.z>9&&abs(a.dx)>4.25)return;
 // Keep all steering, pedal and reversing inputs live. At apron speeds roll
 // gently up to the stripe and stop before the rear workbench.
 const sign=Math.sign(c.s),inward=cos(c.a)*a.b.face*sign;
 const cap=a.z>9?3.28:a.z>3?2.71:1.82;
 const end=inward>.61&&a.z<1.1&&abs(a.dx)<2.06?Math.max(0,(a.z+1.15)*1.45):cap;
 const limit=Math.min(end,cap);
 if(dt)c.s=sign*Math.min(abs(c.s),Math.max(limit,abs(c.s)-dt*10.5));
 else if(abs(c.s)<cap+.95)c.s=sign*Math.min(abs(c.s),limit);
 if(!dt&&a.z<4&&abs(c.s)<.054)c.s=0;
 if(driving?.id===c.id&&driving.speed)cruiseOff()
}
function camera701(q,view){
 const a=lane701(q);if(!a||a.z>12.4&&!view)return false;
 const c=q!==p,yaw=view?view.yaw:camYaw,high=camMode===2&&!view;
 const d=c?CAR[q.type]:null,vert=view?cl(view.pitch,.041,.587):high?.61:cl(camPitch,.051,c?.314:.404);
 const level=view?d.h*.49:c?d.h*.57:1.04;
 const target={x:q.x,y:level,z:q.z},wanted=view?(4.18+d.l*.48)*view.zoom:c?high?8.6:6.25:4.53;
 let gap=wanted;
 for(let i=.38;i<wanted;i+=.135){
  const x=q.x-sin(yaw)*i*cos(vert),z=q.z+cos(yaw)*i*cos(vert),y=level+sin(vert)*i;
  if(y>4.42||solid(x,z,.216,Math.max(0,y-.128))){gap=Math.max(.44,i-.17);break}
 }
 const scale=view?cl((H-225)/H,.43,.74)*cl(W/(H*.86),.52,1):cl(W/(H*.77),.61,1);
 const focal=view?cl(Math.min(2.46*scale,W/H*2.49)*Math.min(1,gap/5.64),.52,1.73):cl(1.55*scale*Math.min(1,gap/(c?5.7:2.56)),.76,1.72);
 if(view)target.y=d.h*.46-gap/focal*cl(218/H,.22,.46);
 camera(target,yaw,vert,gap,focal);return true
}
function view701(c){return {c,yaw:c.a+PI-.65,pitch:H>W?.397:.275,zoom:H>W?1.18:1}}
function open658(c,tab='paint'){
 if(!c||!shop647(c))return toast(c?refuse646(c):'Park at a service bay first.');
 if(isOpenRide(c))return openGarage();
 if(car()===c){cruiseOff();c.s=0;c.slip=0;c.braking=true;resetKeys()}
 bay658=view701(c);show('bay658',{id:c.id,tab,bay:true})
}
function prompt658(list){
 if(p.lot||p.q.length||exchange||G.heat||G.rideJob||G.surrender||inFacility()||p.down||dialogue)return;
 const c=car(),near=lane701(c||p);if(!near||near.z>18.8||c&&!atWheel())return;
 const a=c||waiting647(),zone=a&&lane701(a);
 if(c&&abs(c.s)>.37)return;
 if(!a&&near.z>11.8)return;
 let title,action;
 if(a&&zone?.set&&shop647(a)){
  title='Bay '+zone.lane+' · '+(zone.id==='paint'?'Customize':'Service');action=()=>open658(a,zone.id==='paint'?'paint':'service')
 }else if(c){
  title=serviceOpen(near.l)?abs(near.dx)>1.44?'Line up with a bay':near.z<2.1?'Park straight on the lift':'Drive onto the lift':'Shop closed';action=()=>show('reception701',{id:near.id})
 }else if(abs(near.x)<4.6&&near.z>1.8){title='Service desk';action=()=>show('reception701',{id:near.id})}
 else return;
 for(let i=list.length-1;i>=0;i--)if(list[i][0]==='e')list.splice(i,1);
 list.unshift(['e',title,action])
}
V.reception701=o=>{
 const l=L[o.id],n=names658[o.id],ready=waiting647();
 const body=`<div class="desk701"><b>${esc(n[1])}</b><p>Drive through either shutter. Follow the painted arrows and stop with the lift posts beside your doors. Use Interact to see an estimate.</p></div>`+
 l.bay701.doors.map((d,i)=>{
  const found=G.cars.find(c=>{const a=lane701(c);return a?.id===o.id&&a.lane===i+1&&a.z<9.3});
  return `<div class="listrow"><b>Bay 0${i+1}</b><span>${found?esc(CAR[found.type].n):serviceOpen(l)?'Available':'Closed'}</span></div>`
 }).join('')+(ready?`<div class="stack">${tile('tool','Service desk','Estimate, parts and build sheet',openGarage)}</div>`:'')+(!serviceOpen(l)?waitForOpening(l):'');
 return panel(n[0],hoursLabel(l),body,btn('Back',back,'grow')+(ready?btn('Inspect car',()=>open658(ready),'primary grow',false,'car'):''),'narrow','tool')
};
function debug701(c,quick){
 const a=lane701(c);return group371('Workshop bays',a?names658[a.id][0]+' · Bay '+a.lane+' · '+(a.set?'On lift':'Outside marks'):'Use a workshop waypoint and drive between the posts.',
 action371(...shops646.map(id=>btn(names658[id][0],()=>pinLocation(L[id]),'small',!phone361(),'pin')))+
 (a?timeFact('Shutter',Math.round(a.door.open*100)+'% open')+action371(btn('Inspect car',()=>open658(c),'small',!shop647(c),'tool')):''))
}
