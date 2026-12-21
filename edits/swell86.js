// Moving banks of water and anchored habitat cells. Motion is independent of
// the camera, so turning around cannot create extra boats or split a school.
const hash86=(cell,salt)=>{let n=Math.imul(cell^G.seed,1174042793)^Math.imul(salt+1931,1597334677);n=Math.imul(n^(n>>>16),-2048144789);return ((n^(n>>>13))>>>0)/4294967296};
function finRoutes86(east){
 const center=east?p.z:p.x,t=worldTime,list=[];
 for(let j=Math.floor((center-221)/306);j<=Math.floor((center+220)/306);j++){
  const k=j*3+Number(east),n=hash86(k,63);if(n>.56)continue;
  const time=t*.054+n*37,off=(j+.21+hash86(k,71)*.56)*306+46*sin(time),depth=51+hash86(k,68)*28+3*cos(time*1.51),up=sin(t*.18+177*n);
  if(off>420||off<WORLD_MIN||up<-.36)continue;
  list.push({...surfBand(east,off,depth),a:(east?PI:PI/2)+(cos(time)<0?PI:0)+.22*sin(time*1.51),up:cl((up+.36)*1.71,0,1)})
 }return list
}
function bayBoat86(q,a,n,kind){
 const t=worldTime,paint=['#d6553c','#335276','#eee6cf','#117d83','#e3b257'][n%5];
 if(!kind)return sailboat(q,a,n);
 tr(q.x,q.z,a,.135+.115*sin(t*1.75+n),.83+(n%6)*.093);
 const ferry=kind===2,work=kind===1,w=ferry?4.8:work?3.2:2.12,l=ferry?14:work?8.95:5.48,h=ferry?1.52:.87;
 const hull=(y,scale)=>[[-.5,.49],[.5,.49],[.5,-.21],[.34,-.38],[0,-.53],[-.34,-.38],[-.5,-.21]].map(([x,z])=>pt(x*w*scale,y,z*l*scale));
 const b=hull(-.18,.79),u=hull(h*.68,1),a1=hull(h*.93,1);
 for(let i=0;i<b.length;i++){const j=(i+1)%b.length;quad(b[i],b[j],u[j],u[i],paint,.88+(i%3)*.055);quad(u[i],u[j],a1[j],a1[i],'#f9ecd7')}
 polygon(a1,'#cfb99e');
 if(work||ferry){
  const cab=ferry?.61:.37;
  box(0,h*.91,-l*.068,w*.82,.68,cab*l,'#f3ecdc');box(0,h*.93+.68,-l*.068,w*.8,.91,cab*l,'#234359');box(0,h*.93+1.59,-l*.068,w*.87,.19,cab*l+.29,'#fff5e0');
  for(let s of [-1,1])for(let i=0;i<6;i++)box(s*w*.401,h*.93+.68,-l*.068+cab*l*(i/5-.5),.07,.92,.106,'#f0ecdf');
  if(ferry){box(0,h+1.61,0,w*.57,.39,l*.39,paint);box(0,h+1.96,.17*l,.53,1.32,1.14,'#323e52')}
  else{box(0,h+1.68,0,.067,2.5,.067,'#484859');box(0,h+3.15,0,1.2,.074,.13,'#d9e4e0');for(const side of [-1,1])box(side*.57,.84,2.6,.97,.53,1.4,'#91734c')}
 }else{box(0,.88,-.21,1.54,.71,.13,'#7db8cb');box(0,.82,1.23,1.66,.39,1.29,'#fae8ce');box(0,.22,2.8,.48,.74,.46,'#374651')}
 for(const s of [-1,1])for(let i=0;i<4;i++){
  const z=l*(.29+i*.137),x=(.39+i*.127)*w*s;
  quad(pt(x,-.018,z),pt(x+s*.45,-.016,z),pt(x+s*(.86+.15*sin(t+i)),-.04,z+l*.18),pt(x+s*.47,-.021,z+l*.18),'#c8e5da',.95,.33)
 }tr()
}
function vessels86(e,t,center){
 // Three differently paced sea lanes, with empty stretches between routes.
 for(let lane=0;lane<3;lane++){
  const width=[258,396,625][lane],dir=lane===1?1:-1,v=[1.13,4.81,2.17][lane]*dir,travel=t*v;
  const base=Math.floor((center-travel)/width);
  for(let j=base-1;j<=base+1;j++){
   const n=j*8+lane+Number(e)*3,seed=hash86(n,41),kind=lane===2?2:lane===1?3:seed>.47?1:0;
   const off=(j+.12+.76*hash86(n,87))*width+travel,depth=77+lane*49+28*seed+8*cos(t*.036+seed*11);
   if(off>443||off<WORLD_MIN-154)continue;
   const q=toSea(e,off,WATER_EDGE+depth);
   if(visible(q,16))bayBoat86(q,(e?PI:PI/2)+(dir<0?PI:0)+.076*cos(seed*11+t*.036),Math.floor(seed*619),kind)
  }
 }
}
function swash86(east,center,time,tide){
 const min=Math.max(WORLD_MIN-3,center-97),max=Math.min(WATER_EDGE,center+97);
 const size=glReady?2.39:4.94,t=tide.swell,direction=tide.level;
 const radial=cl((seaward(p)-349)/60,0,1);
 const pick=(x,d,y)=>{const q=surfBand(east,x,d);return [q.x,y,q.z]};
 const wave=(x,j)=>{
  const n=j-Math.floor(time*2.49/15.4),step=(j*15.4-mod(time*2.49,15.4))-.63*sin(x*.214+time*.41)-1.16*cos(x*.109);
  const size=t*(.63+.34*cos(n*7.6+x*.108)+.17*sin(n*3.7+x*.31));
  const height=.041+Math.max(.041,size)*.369*easeBody(portion(step,0,7))*(1-easeBody(portion(step,15,55)))*radial;
  return {foot:pick(x,step-1.1,.012),back:pick(x,step+2.7,.011),lip:pick(x,step,height),foam:pick(x,step+.12+.3*height,height-.003),size,step}
 };
 const lap=x=>.32-.55*direction+sin(time*1.15+x*.32)*.59+.21*sin(time*1.74-x*.18);
 const span=glReady?4:2;
 for(let i=Math.floor(min/size);i<max/size;i++){
  const x=i*size,y=Math.min(WATER_EDGE,x+size),q=surfBand(east,x,24);
  if(!visible(q,33))continue;
  const lo=lap(x),hi=lap(y);
  quad(pick(x,lo,.039),pick(y,hi,.039),pick(y,hi+.18+.08*sin(time+y),.034),pick(x,lo+.18+.08*sin(time+x),.034),'#fff8e5',1,.43);
  if(i%2===0)quad(pick(x,lo+.31,.031),pick(y,hi+.57,.033),pick(y,hi+.64,.03),pick(x,lo+.48,.031),'#c6f4e9',1,.35);
  for(let j=1;j<=span;j++){
   const a=wave(x,j),b=wave(y,j);if(a.step<1.3&&b.step<1.3)continue;
   const deep=a.step>24;
   quad(a.foot,b.foot,b.lip,a.lip,deep?'#248eaa':'#24b1b7',.98+Math.min(.11,a.size*.06),.22);
   quad(a.lip,b.lip,b.back,a.back,deep?'#2d94a6':'#4cc2be',1,.27);
   if(a.size>.67+(deep?.43:0))quad(a.lip,b.lip,b.foam,a.foam,deep?'#98d7d4':'#ecfff8',1,.42)
  }
  for(let j=0;j<(glReady?7:2);j++){
   const f=i*91.11+j*7.23,k=.54+.45*sin(time*1.4-f),p0=surfBand(east,x+.72*sin(time*.81+f),3+mod(f*2.82,77)+sin(time+f*4)*.5);
   flat(p0.x,.024,p0.z,east?.06:k*1.87,east?k*1.87:.06,j%2?'#72bfce':'#ddfcf8',.24)
  }
 }
}
function surface86(time){
 const tide=tide85();tr();
 for(const east of [true,false]){
  const n=east?p.x:p.z,center=east?p.z:p.x;if(n<(glReady?167:335)||center>518)continue;
  vessels86(east,time,center);
  for(let j=Math.floor((center-111)/159);j<=Math.floor((center+100)/159);j++){
   const u=j*159+hash86(j,east?43:34)*115;
   for(let k=0;k<1+hash86(j,17)*3;k++){
    const t=time*.17+u+k*.38,q=toSea(east,u+22*cos(t),460+22*sin(t)+3*k);if(u<416&&visible(q,9))gull(q.x,8.8+k*1.2+sin(t*2),q.z,east?t+PI:t+PI/2,time+k*2.5)
   }
  }
  if(n<338)continue;tr();swash86(east,center,time,tide);
  for(let k=Math.floor((center-155)/14);k<=Math.ceil((center+155)/14);k++){
   if(k*14>=450||k*14<WORLD_MIN)continue;const q=surfBand(east,k*14,SWIM_LINE+.21*sin(time*.63+k));if(!visible(q,3))continue;
   tr(q.x,q.z,0,.154+.11*sin(time*2.19+k));tapered(0,-.21,0,.63,.39,.63,.416,.416,'#ffaf18',.56);cylinder(0,.18,0,.208,.15,'#fff5e0',9,.167,.48);cylinder(0,.33,0,.174,.23,'#ffab1f',9,.11,.56)
  }
  for(const q of finRoutes86(east))if(visible(q,5))oceanFin(q,q.a,time,dist(q,p)<13);
  tr()
 }
}
function drawBoard86(){
 const r=surf.ride86,a=r?p.a:camYaw,t=worldTime,h=.097+.068*sin(t*2.21)+(r?.24:0);
 tr(p.x,p.z,a,h);disc(0,.026,0,.427,1.57,'#ff7c3e',18,.22);disc(0,.051,0,.383,1.47,'#ffe7b2',16,.29);
 for(const s of [-1,1]){flat(.073*s,.059,0,.082,2.72,'#ed673a');if(r)quad(pt(s*.36,0,.42),pt(s*.41,0,1.34),pt(s*(.89+.18*cos(t*6)),0,3.1),pt(s*1.13,0,2.7),'#e2f3ea',1,.42)}
 humanoid(p.f,p.x,p.z,a+(r?.78:0),t*1.77,r?.16:0,h+(r?.049:.36),1,r?'surf86':'seat');tr()
}