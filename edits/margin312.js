// Surveyed street ends, in street order from the north-west corner. Most
// roads end in a T, not in a work zone. Retain actual road closures at cuts.
const end312=(i,west)=>(west?[1,2,1,1,3,1,0,1,1,3,1,2,0,1,1,2,3,1,1]:[1,0,1,2,1,1,3,1,0,3,1,1,2,1,3,1,2,1,1])[i-EDGE];
const rail312=(i,west)=>i>=7||i<-4||west&&i<0||!west&&i>3;
function waypoint312(q){
 const b={x:cl(q.x,WORLD_MIN+7,OUTER_LIMIT-1),z:cl(q.z,WORLD_MIN+7,OUTER_LIMIT-1),n:'Custom waypoint',id:''};
 if(seaDistance(b)<=0)return b;
 // Destination taps over open water end at the coastal walk, not in the bay.
 return {x:Math.min(sandLine-1.94,b.x),z:Math.min(sandLine-1.94,b.z),n:'Coastal walk',id:''}
}
function terminal312(type,west,i){
 const stone=type===3,gate=type===2;
 flat(0,-.043,1.95,15.86,4.9,'#b9afa0');flat(0,-.029,4.356,15.88,.23,'#e4d7bb');
 if(!gate)for(let s=-2;s<=2;s++)flat(3.204*s,-.028,2.11,.039,4.24,'#928d83');
 if(stone){
  box(0,-.06,.036,15.87,1.16,.61,'#9a8669');box(0,1.07,.04,15.99,.125,.71,'#dcc49b');
  for(let x of [-6,-2,2,6])box(x,-.03,.23,.59,1.38,.68,'#776957')
 }else{
  for(let i=-4;i<=4;i++)box(i*1.91,-.06,.016,.134,1.11,.16,gate?'#324b42':'#6b6356');
  for(const y of [.469,.834])box(0,y,.114,15.89,.162,.157,gate?'#446355':'#a8a79a')
 }
 if(gate){
  for(const s of [-1,1])link([.12*s,.47,.2],[7.6*s,1.05,.2],.067,'#365349');
  box(0,.57,.216,2.61,.589,.046,'#f1e9d5');facadeType(0,.866,.25,'SERVICE GATE',2.32,.245,'#543931',.04);
  flat(0,-.016,1.32,12.52,.22,'#eee6dc');return
 }
 // Standard double-headed T arrow, readable both day and night.
 const x=west?-1.67:1.67;
 box(x,0,.46,.079,2.32,.079,'#716e68');box(x,1.71,.46,1.68,.856,.106,'#f8bc2c',.47);
 box(x,2.047,.524,1.06,.181,.026,'#383539');
 for(let s of [-1,1])polygon([pt(x+s*.394,1.814,.549),pt(x+s*.753,2.139,.549),pt(x+s*.394,2.458,.549)],'#383539');
 if(i!==9)for(let s of [-1,1])box(6.97*s,.736,.231,.34,.165,.124,'#ffeaa1',.65)
}
function margin312(i,west,off,dir,u){
 const r=rng(614177+i*241+(west?1983:31621)),low=rail312(i,west),field=west?i>=-8&&i<=-6:i===4||i===5;
 const beach=i>=8,earth=beach?'#ccb791':field?'#a5a068':low?'#828958':'#9e835e';
 const fields=west?[-8,-5]:[4,6];
 const hill=(t,d)=>{
  const k=t+off,bank=cl((438-k)/91,0,1);
  const grade=cl(Math.min(k-road(fields[0])+36,road(fields[1])-k+36)/36,0,1);
  const rise=12+5*sin(k*.018+(west?.8:2.2))+2.8*cos(k*.052+d*.045)+2.1*sin(d*.13-k*.085)+d*.129;
  return -.19+bank*(1-Math.exp(-d/27))*mix(rise,5.6+2*cos(k*.042),grade)
 };
 // Continuous datum beneath the culvert and across chunk seams, with trees
 // set on the slope, never on the pavement. The corner runs out into rocks.
 const mesh=(t,d)=>pt(t*dir,hill(t,d),.11-d);
 const a=i===EDGE?-14:0,b=i===9?u:SPAN,n=Math.ceil((b-a)/8.4);
 const depth=[0,3.7,10,21,36,61,99];
 for(let j=0;j<n;j++)for(let k=1;k<depth.length;k++){
  let t=mix(a,b,j/n),v=mix(a,b,(j+1)/n),d=depth[k-1],f=depth[k];
  const A=mesh(t,d),B=mesh(v,d),C=mesh(v,f),D=mesh(t,f),col=k<3?earth:k>4?'#607c59':field?'#a5a36e':'#758550';
  polygon([A,B,C],col,r(.91,1.034));polygon([A,C,D],col,r(.88,1.032))
 }
 for(let t=7.86;t<u;t+=3.56){
  const w=Math.min(3.56,u-t),x=dir*(t+.5*w);
  if(low){
   box(x,-.038,-.283,.163,1.082,.173,'#765f4c');
   for(const y of [.37,.806])box(x,y,-.183,w+.024,.15,.12,field?'#c3a276':'#aeb1a4');
   if(!field&&Math.floor(t)%3===0)box(x,.862,-.104,.159,.091,.065,'#efdfb6',.52)
  }else{
   box(x,-.05,-.277,w+.02,1.697,.51,'#947e67');box(x,1.633,-.25,w+.02,.144,.62,'#cec0a6');
   if(Math.floor(t)%2)box(x,-.03,-.085,.344,1.897,.36,'#8b735d')
  }
 }
 if(i===9){for(let n=0;n<12;n++)tapered(dir*r(2,13),-.11,-r(2.9,7),r(1.4,3.2),r(.6,1.66),3.12,1.1,1.25,'#867968');return}
 const count=field?39:beach?9:21;
 for(let j=0;j<count;j++){
  const t=field?8*(j%13)+8:r(1,SPAN-1),d=field?7+9.6*Math.floor(j/13):r(5.44,48);
  const x=dir*t,h=field?r(3.3,4.25):r(4.44,13),y=hill(t,d)-.39;
  if(!end312(i,west)&&t<12||!end312(i+1,west)&&t>SPAN-12)continue;
  cylinder(x,y-1.9,-d,.177,h*.69+1.9,'#65503d',5,.122);
  if(field){
   tapered(x,y+h*.393,-d,h*1.17,h*.52,h*.95,h*.91,h*.89,'#45653d',0,.21);
   tapered(x+.21,y+h*.911,-d,h*.91,h*.234,h*.89,h*.49,h*.53,'#6b8b47')
  }else if(beach||j%4===1){
   tapered(x,y+h*.56,-d,h*.68,h*.376,h*.73,h*.84,h*.84,'#466a4d');
   tapered(x,y+h*.935,-d,h*.84,h*.21,h*.84,h*.379,h*.51,'#708e56')
  }else for(let k=0;k<3;k++)cylinder(x,y+h*(.24+.19*k),-d,h*(.24-.043*k),h*.424,['#2c5746','#37654e','#487858'][k],7,.144)
 }
}
