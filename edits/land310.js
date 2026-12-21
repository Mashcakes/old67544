// A coastal basin. The ridges rise inland, not above the open ocean.
function drawRange310(g,state,horizon,top){
 const {sunset,shower,mist}=state,x=CAM.eye[0],z=CAM.eye[2],blur=cl(.89-.47*mist-.31*shower,.12,.93);
 for(let j=0;j<3;j++){
  const reach=cl((-.3*z-.23*x+350)/1610,0,1);
  const c=blend(blend(fog,top,.22+j*.132),j===2?'#534265':'#cb7162',sunset*.38*(1-shower));
  g.fillStyle=cssRGB(c,blur);g.beginPath();g.moveTo(0,horizon+14);
  for(let px=0;px<=W+6;px+=6){
   const u=(px-W*.5)/CAM.scale,a=CAM.a+Math.atan(u*cos(CAM.b)),b=a+(.000094*x*cos(a)+.000088*z*sin(a))*(1+j*.26);
   const land=cl(.35+.9*cos(a)-.8*sin(a),0,1),rise=land*land;
   const h=(.079+.082*reach)*(1-.245*j),teeth=.59+.146*sin(8*b+3*j)+.129*cos(13*b+j)+.074*cos(22*b-j)+.047*sin(61*b+3*j)+.019*cos(141*b);
   g.lineTo(px,horizon-CAM.scale*(.002+rise*h*teeth)*Math.sqrt(1+u*u))
  }
  g.lineTo(W,horizon+14);g.closePath();g.fill()
 }
}
function headland310(l,old){
 const a=old?0:-PI/2,t=alongCoast(l),start=toSea(!old,t,438.39),r=rng(old?171279:191307);
 tr(start.x,start.z,a);
 const length=39.76;
 // Put native plant drifts on the shoulder and leave a continuous aisle.
 for(const side of [-1,1]){
  for(let k=0;k<15;k++){
   const x=side*r(6,29),z=r(9,39),m=pt(x,0,z);
   if(seaDistance({x:m[0],z:m[2]})>-3.2)continue;
   const w=r(1.6,3.4);
   disc(x,.021,z,w*1.43,w,'#b7a46e',8);tapered(x,.018,z,w*1.98,r(.31,1.22),w*1.56,w*.72,w*.61,k%3?'#a6a269':'#a5ad77');propBounds(x,z,w*1.2,w,1);
   for(let j=0;j<8;j++){
    const b=x+r(-.93,.93),q=z+r(-.8,.8);tapered(b,.19,q,.35,r(.66,1.39),.32,.031,.028,j%3?old?'#79844c':'#658565':'#b3ba66',0,.32)
   }
  }
 }
 // Former platform vs. contemporary timber access walk.
 flat(0,.029,19.9,3.34,length,old?'#594c46':'#805845');
 for(let j=0;j<80;j++)flat(0,.039,.249+j*.497,3.24,.476,j%3?old?'#97734f':'#c59b6b':old?'#ac835b':'#be925e');
 if(old)for(const x of [-.81,.81]){flat(x,.054,19.9,.102,length,'#585352');flat(x-.014,.055,19.9,.047,length,'#ceba9e')}
 for(const s of [-1,1]){
  for(let i=0;i<6;i++){
   const z=6.1+3.9*i;box(s*1.77,.02,z,.13,.88,.13,'#5e4d45');propBounds(s*1.77,z,.11,.11,.83);
   if(i<5)box(s*1.77,.715,z+1.95,.06,.091,3.9,'#9b7756')
  }
  box(s*1.77,.14,5.99,.625,1.22,.148,'#356454');box(s*1.77,1.188,5.9,.476,.079,.04,'#ffe19f');
  flat(s*3,.036,32,3.18,6.2,old?'#ac825a':'#bc9567');
  if(s>0)streetBench(3.34,32.81,2.02,.6)
 }
 const lamp='#ffbe68';
 if(old){
  box(-3.28,.045,32,1.27,.42,1.25,'#61534e');propBounds(-3.28,32,1.25,1.26,7.31);
  cylinder(-3.28,.42,32,.18,6.72,'#434652',8,.118);
  for(let i=0;i<7;i++)box(-3.28,1.23+i*.458,32,.53,.052,.084,'#6e7069');
  cylinder(-3.28,6.97,32,.28,.221,'#383640',8);box(-2.62,6.21,32,2.4,.43,.12,'#be4f32');box(-1.73,6.214,32,.19,.43,.135,'#fff0ce');
  box(-3.28,5.49,32,1.06,1.31,.21,'#383f46');oval(-3.3,5.91,31.86,.285,.286,.09,lamp,10,.88)
 }else{
  for(const s of [-1,1]){box(-3.3+s*.89,.037,32,.138,3.56,.14,'#775644');propBounds(-3.3+s*.89,32,.14,.14,3.61)}
  for(let k=0;k<5;k++)box(-3.3,1.671+k*.236,32,1.9,.196,.087,'#a87650');
  box(-3.3,3.37,32,2.44,.166,1.86,'#24655f');
  for(let i=0;i<3;i++){
   const x=-3.81+i*.47;oval(x,3.77,31.76,.121,.24,.18,'#223e4c',7);oval(x+.02,3.97,31.72,.095,.107,.105,'#28414b',6);box(x+.116,3.955,31.72,.13,.038,.06,lamp)
  }
 }
 const q=pt(-2.32,0,3);tr(q[0],q[2],a+PI);
 for(const s of [-1,1]){box(s*.67,.053,0,.095,1.98,.103,'#745a46');propBounds(s*.67,0,.093,.105,1.92)}
 box(0,1.147,0,1.79,.853,.14,'#254d4c');box(0,1.993,0,1.87,.075,.18,lamp);
 facadeType(0,1.61,.084,l.site310[4],1.51,.301,'#ffebbf',.22);tr()
}
function arcade310(l,market){
 const hues=market?['#df793d','#528883','#dfae59']:['#376d72','#ad4160','#5a6b9b'];
 for(const side of [-1,1]){
  for(let k=0;k<3;k++){
   const z=(k-1)*11+side*3.42,x=l.x+side*4.15,front=hues[(k+(side+1))%3];
   tr(x,l.z+z,side*PI/2);
   for(const u of [-1,1]){box(u*1.271,.066,0,.083,2.48,.087,'#364448');propBounds(u*1.271,0,.083,.09,2.44)}
   tapered(0,2.39,0,3.34,.822,2.94,2.5,.19,front);
   for(let b=0;b<9;b++)box((b-4)*.37,2.13,1.398,.367,.31,.12,b%2?'#f9d89f':front);
   box(0,.071,.37,2.56,.886,.74,'#835239');propBounds(0,.37,2.54,.733,1.24);box(0,.917,.37,2.75,.091,.844,'#d7b283');
   for(let j=0;j<5;j++){
    const u=(j-2)*.486;
    if(market){box(u,1.006,.36,.435,.16,.6,'#a17147');for(let v=0;v<4;v++)oval(u+.091*(v%2?1:-1),1.18,.21+.29*(v>1),.134,.115,.13,['#fd8443','#ecbd57','#79a04f'][j%3],5)}
    else{box(u,1.011,.38,.403,.58,.071,'#fff1cb');box(u,1.08,.42,.31,.418,.03,hues[(k+j)%3]);box(u-.053,1.13,.451,.14,.233,.015,'#f0ac79')}
   }
   box(0,1.56,-1.02,2.18,.593,.08,front);facadeType(0,1.866,-.965,l.site310[4],1.83,.281,'#fef3de',.12)
  }
  for(let k=0;k<4;k++){
   const z=side*(5.4+7.6*k);tr(l.x,l.z+z);
   for(const s of [-1,1]){box(s*5.38,.021,0,.092,5.65,.092,'#354147');propBounds(s*5.38,0,.1,.1,5.66)}
   let last=[-5.38,5.64,0];for(let j=1;j<=18;j++){
    const next=[5.38*(j/9-1),5.64-1.327*sin(PI*j/18),0];link(last,next,.018,'#353e4e',.018,4);
    if(j%2)box(next[0],next[1]-.23,0,.125,.233,.132,'#ffcf71',1);
    else if(j<18)polygon([pt(last[0],last[1],0),pt(next[0],next[1],0),pt(next[0]-.3,next[1]-.55,0)],hues[j%3],1,.35);
    last=next
   }
  }
 }
 tr();
}
function parks310(){
 for(const l of stops310){
  if(l.coast)headland310(l,l===L.dunes310);else arcade310(l,l===L.forge310);
  chunks.push({x:l.x,z:l.z,m:finishMesh()})
 }
}
// Background workers are local extras, never a second instance of a
// scheduled resident. Take the shutters down only during trading hours.
function streetLife310(){
 if(!p||p.lot)return;
 for(const l of stops310){
  if(abs(p.x-l.x)>60||abs(p.z-l.z)>60||!visible(l,22))continue;
  const [day,,time]=l.site310,open=serviceOpen(l),program=G.flags.socialEvents&&day===mod(G.day-1,7)&&G.h>=time-.18&&G.h<time+l.sight.duration+.15;
  const person=(x,z,a,n,pose)=>{
   const b={x,z};if(dist(b,p)<.81||!canStand(b,.29)||people().some(v=>!v.ride&&!v.gone&&!v.lot&&dist(v,b)<.62))return;
   humanoid(extra136(1+mod(G.day*3+l.i+5*n,37)),x,z,a,worldTime*2+n,0,walkHeight126(x,z)+.034,1,pose,true)
  };
  if(l.coast){
   if(!program)continue;
   const a=l===L.dunes310?PI:PI/2;
   for(let j=0;j<5;j++){
    const b=localPoint({...l,a},(j%2?-1:1)*(j?.98:1.74),j?j*.83-1.16:3.15);
    person(b.x,b.z,a+(j?(j%2?.41:-.51):PI),7+j,j?j===2?'photo':'listen':'talk')
   }
   continue
  }
  for(const s of [-1,1])for(let k=0;k<3;k++){
   const x=l.x+s*4.15,z=l.z+(k-1)*11+s*3.42,a=-s*PI/2,i=k+(s>0?3:0);
   if(!open){
    tr(x,z,-a);box(0,.091,.36,2.77,2.219,1.19,'#394955');
    for(let j=0;j<9;j++)box(0,.17+j*.23,.973,2.76,.072,.05,'#546473');
    box(0,1.08,1.06,.45,.06,.064,'#cccdc1');continue
   }
   person(x+s*.46,z+.19,a,i,program||k===1?'talk':'listen');
   if(G.flags.streetLife&&(program||mod(i+G.day,3)===0&&G.weather!=='Rain'))person(x-s*1.47,z-.16,-a,7+i,k===2?'wave':'listen')
  }
  tr()
 }
}