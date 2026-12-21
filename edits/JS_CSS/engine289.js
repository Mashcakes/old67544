// Downtown pumper on the emergency chassis. Crew and hose positions use
// the engine's actual curb side, independent of the current camera.
function pumper289(c,simple){
 const red='#bd3038',white='#f1edda',dark='#262f3b',metal='#96a9ae';
 tr(c.x,c.z,c.a,-vehicleDrop(c));
 flat(0,.021,0,2.31,5.82,'#333440');box(0,.31,0,2.07,.51,5.62,dark);
 box(0,.66,0,2.12,.62,5.59,red);box(0,1.22,-1.72,2.1,1.12,2.13,white);
 box(0,1.41,-2.8,1.93,.79,.043,'#234455');box(0,1.41,-2.84,.063,.79,.04,white);
 box(0,1.24,1.06,2.11,1.06,3.44,red);box(0,1.82,2.755,1.92,.41,.093,white);
 box(0,.78,-2.828,1.17,.41,.081,metal);box(0,.412,-2.83,2.11,.17,.1,white);
 for(const s of [-1,1]){
  for(const z of [-1.63,1.787]){box(.95*s,.079,z,.245,.64,.81,dark);if(!simple)link([1.02*s,.393,z],[1.105*s,.393,z],.218,metal,.218,10)}
  box(s*1.061,1.4,-1.72,.04,.79,1.79,'#284655');box(s*1.079,1.4,-1.38,.04,.79,.067,white);
  box(s*1.069,.977,0,.045,.105,5.49,'#ffcf5c',.34);
  for(let j=0;j<3;j++){
   box(s*1.064,1.206,.015+j*1.044,.045,.917,.94,metal);
   if(!simple)for(let n=1;n<=5;n++)box(s*1.096,1.21+n*.155,.02+j*1.044,.015,.015,.928,'#607485')
  }
  box(.651*s,2.325,.63,.068,.115,4.42,white);box(.811*s,.893,-2.823,.244,.185,.072,'#fff4d5',1);
  box(.834*s,.758,2.819,.27,.422,.081,c.braking?'#ff424a':red,c.braking?1:.3);
  const flash=!calm95.matches&&sin(realTime*9.1)*s>0&&G.fire289?.call?.phase!==5;
  box(.559*s,2.354,-2.05,.868,.165,.316,flash?'#ffedca':'#fa393e',flash?1:.43)
 }
 if(!simple){
  for(let j=0;j<11;j++)box(0,2.35,-1.5+j*.414,1.297,.046,.054,metal);
  for(let j=0;j<4;j++)box(0,.792+j*.106,-2.876,1.02,.055,.041,dark);
  facadeType(0,2.175,2.815,'ENGINE 4',1.75,.275,red,.88);
  for(const s of [-1,1]){tr(c.x,c.z,c.a+s*PI/2,-vehicleDrop(c));facadeType(s*1.665,1.356,1.106,'PFR 4',1.35,.252,dark,.8)}
 }
 tr()
}
function plume289(q,h,strength,inside=false,practice=false){
 const t=calm95.matches?.25:worldTime;tr(q.x,q.z,0,h);
 for(let j=0;j<6;j++){
  const a=j*2.39,b=.29+.071*sin(t*3+a),x=b*cos(a),z=b*sin(a),v=mod(t*.52+j/6,1);
  if(!practice){const w=.329*strength,y=.25+strength*(.8+.41*cos(t*6.6+a));tapered(x,0,z,w,y,w,.023,.037,j%2?'#ff722b':'#ffcc50',1,.079*sin(a+t),0)}
  const m=(.22+.319*v)*strength;
  oval(x+.41*v,.37+v*(inside?1.36:2.91),z+.13*v,m,m*1.27,m,practice?'#aebbc3':v<.46?'#49454b':'#69636b',6,.02)
 }
 tr()
}
function roomFire289(){const q=G.fire289.call,f=appliance289(q);if(f&&q.phase<4)plume289(furnPos(f),.72,q.phase===3?Math.max(.19,1-q.age/15):.87,true)}
function firefighter289(v,index,pt,dir,move){
 const key='fire'+index;
 if(!v[key]){
  const f=extra136(index+11);v[key]={...f,look:1,hair:0,frames:0,jewel:0,height:1,pal:{...f.pal,pants:'#252f38',shirt:'#263639',accent:'#ffcc58',shoes:'#25242c'}}
 }
 humanoid(v[key],pt.x,pt.z,dir,worldTime*8,move?.59:0,.062,1,move?'':'listen');
 tr(pt.x,pt.z,dir,.062);cylinder(0,1.72,0,.194,.04,'#efb435',10);cylinder(0,1.751,0,.158,.121,'#f4bf48',10);box(0,1.759,-.161,.099,.094,.028,'#fff4cc');
 box(0,1.027,0,.514,.056,.341,'#d9e651',.73);box(0,1.31,0,.539,.042,.319,'#d9e651',.74);box(0,.972,.206,.264,.423,.14,'#393f42');tr()
}
function scene289(){
 const q=G.fire289.call;if(!q||q.phase===5||dist(p,q)>114)return;
 const drill=q.kind==='drill',c=car289(q),at=c?localPoint(c,0,CAR[c.type].l*.323):q,h=c?.hp===0?.845:.19;
 if(q.phase<4)plume289(at,h,q.phase===3?cl(1.4-q.age*.093,.16,1):.79,false,drill);
 tr();
 if(drill){
  const pad=pad289();ring(pad.x,.093,pad.z,1.62,.225,q.counted?'#84ebbb':'#5ee4ff',24,.95);flat(q.x,.107,q.z,1.19,1.04,'#34404a');
  for(const u of [-1,1])for(const t of [-1,1]){const x=q.x+u*1.78,z=q.z+t*.868;box(x,.07,z,.39,.056,.39,'#36373c');tapered(x,.12,z,.284,.517,.284,.054,.054,'#ff6a30');box(x,.343,z,.192,.089,.192,'#ffefc9')}
 }
 const v=crew289;if(!v||q.phase<3)return;
 const engine=v.c,start=localPoint(engine,1.49,-.51),length=dist(start,at),progress=cl(q.phase===4?1-q.age/5:q.age/5,0,1);
 const t=progress*cl(1-3.94/Math.max(length,1),0,.92),end={x:mix(start.x,at.x,t),z:mix(start.z,at.z,t)};
 const stand=freeFoot(end,.335),dir=angle(stand,at),second=freeFoot(localPoint(engine,1.52,-2.05),.327);
 firefighter289(v,0,stand,dir,progress>0&&progress<1);firefighter289(v,1,second,angle(second,stand),false);
 const nozzle=localPoint({...stand,a:dir},.14,.47),s=[start.x,.13,start.z],b=[nozzle.x,1.09,nozzle.z],m=[mix(start.x,stand.x,.86),.115,mix(start.z,stand.z,.86)];
 link(s,m,.052,'#ddae67');link(m,b,.046,'#cca557');
 if(q.phase===3&&progress>=1){let a=b;for(let i=1;i<=8;i++){
  const u=i/8,d=[mix(b[0],at.x,u),mix(1.09,h+.26,u)+sin(u*PI)*.57,mix(b[2],at.z,u)];link(a,d,.031+i*.005,'#aedef0',.036+i*.006,6,.68);a=d
 }}tr()
}
