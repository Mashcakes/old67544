function cot316(f,b,h,raised,t,inside,rest){
 const y=h+.57*raised;
 if(raised>.025){
  tr(b.x,b.z,b.a,h);const base=.57*raised;
  box(0,base-.054,0,.69,.094,2.023,'#536575');box(0,base+.042,0,.674,.094,1.999,'#b4dadb');
  box(0,base+.136,-.757,.544,.062,.411,'#e2f1eb');
  for(const s of [-1,1]){
   box(s*.339,base-.034,0,.04,.08,2.046,'#eeb53c');
   if(!inside)for(const j of [-1,1]){link([s*.26,.084,j*.758],[s*.26,base,-j*.58],.028,'#92aab4',.028,5);oval(s*.26,.086,j*.773,.042,.081,.086,'#2d333b',6)}
   box(s*.355,base+.221,0,.04,.044,1.39,'#b4bdc5');for(const j of [-1,1])box(s*.355,base,j*.63,.04,.245,.04,'#b4bdc5')
  }
 }
 const pose={tilt:-PI/2,roll:0,bend:0,drop:0,eyesShut:rest,u:.5,t,sit:1,action:'rest',ease:1};
 const size=cl(.993/f.height,.84,1);
 humanoid(f,b.x,b.z,b.a+PI,t*.71,0,y+.219-.86*f.height*size+.105*raised,size,'rest',false,pose);
 if(raised>.93){
  tr(b.x,b.z,b.a,y);tapered(0,.152,.249,.664,.266,1.282,.485,1.245,'#467896');
  box(0,.412,-.316,.489,.049,.118,'#d9e5db');
  for(const z of [.051,.595]){box(0,.419,z,.524,.026,.081,'#272f36');box(.077,.441,z,.113,.018,.097,'#adafb2')}
 }
}
function rescueMesh201(){
 for(const v of runs201.values()){
  const {q,c,a}=v;if(q.phase===3||a!==p&&dist(p,q)>86&&dist(p,c)>80)continue;
  const t=q.age,b=patient201(v),h=walkHeight126(b.x,b.z),f=a.f||a.driver||v.r.face||extra136(6),u=t/stageTime316(v);
  const raised=q.phase===1?easeBody(portion(u,.76,1)):q.phase>1?1:0;
  const slide=q.phase===2?easeBody(portion(u,.778,.985)):q.phase===4?1-easeBody(portion(u,.01,.195)):0;
  cot316(f,b,h+.401*slide,raised,t,slide>.2,q.phase<1);
  if(q.phase===0)continue;
  for(let i=0;i<2;i++){
   const side=i?1:-1,stand=localPoint(b,.772*side,i?.36:-.33),start=localPoint(c,1.826,i?1.27:-1.84),approach=q.phase===1?easeBody(portion(u,0,.58)):1;
   const pos={x:mix(start.x,stand.x,approach),z:mix(start.z,stand.z,approach)};
   if(slide>0){const st=localPoint(c,side*1.421,i?-2.96:.97);pos.x=mix(pos.x,st.x,slide);pos.z=mix(pos.z,st.z,slide)}
   const heading=approach<.96?angle(pos,stand):angle(pos,b),walk=q.phase>1?.6:sin(approach*PI)*.83;
   humanoid(v.crew[i],pos.x,pos.z,heading,t*8+i,walk,walkHeight126(pos.x,pos.z),1,approach<.95?'':'reach',false,{bend:0,drop:0,roll:0,tilt:approach<.95?0:.493-.35*raised,u:.5,t,action:'reach',ease:1})
  }
  if(q.phase===1&&u>.56){
   tr(b.x,b.z,b.a,h);box(.59,0,.088,.33,.292,.515,'#255060');box(.59,.103,.088,.363,.048,.531,'#f2b24e');box(.59,.274,.088,.171,.065,.058,'#202d37')
  }
 }
 tr()
}
