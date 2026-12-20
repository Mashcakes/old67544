function driveLane67(l){
 const {side,x,first,last}=l.lane=lane67(l),b=l.bounds;
 tr();flat(x,.043,b.z,4.86,b.d+5.4,'#4f5055');
 for(let j of [-1,1])flat(x+2.28*j,.052,b.z,.09,b.d+5.4,'#eac77c');
 for(let k of [-12,0,12]){const z=b.z+k;flat(x,.057,z,.17,1.64,'#ece6d4');for(const j of [-1,1])link([x,.071,z-.85*side],[x+j*.55,.071,z-.22*side],.084,'#ece6d4',.084,4)}
 for(const [i,s] of [first,last].entries()){
  const q=b.x+side*(b.w/2+(i?.04:.64)),col=i?'#3d8775':l.col;
  tr(q,s.z,-side*PI/2);propBounds(0,0,i?3.25:2.16,.62,3.1);
  if(!i){box(0,.02,0,.38,2.71,.34,'#3f4048');box(0,.79,0,2.01,1.87,.4,'#272532');box(0,1.01,.217,1.8,1.43,.04,'#fff6c6',.42);
   for(let j=0;j<3;j++){box(-.53,1.13+.428*j,.26,.48,.294,.033,[l.col,'#ad8438','#319476'][j]);for(let a=0;a<2;a++)box(.251,1.19+.428*j+a*.117,.261,.87-.226*a,.041,.028,'#49414b')}
  }else{box(0,.92,0,3.21,1.65,.24,'#343442');box(0,1.04,.15,2.9,1.37,.052,'#e4b781',.39);for(let j of [-1,1])box(j*.95,1.03,.26,.83,1.41,.042,'#759598');box(0,.98,.31,3.21,.077,.7,'#ebe0c8');box(0,3.2,.6,4,.19,1.52,l.col)}
  box(0,2.57,.14,2.46,.58,.33,col);facadeType(0,2.86,.324,i?'2 PICKUP':'1 ORDER',2.08,.327,'#fff6dc',.75)
 }
 tr()
}
function driveMarkers67(c){
 for(const l of localStops67){if(!l.quick||dist(c,l)>65)continue;const has=ticket67()?.lot===l.id,target=has?l.lane.last:l.lane.first;
  tr();ring(target.x,.081,target.z,1.52,.128,has?'#75edbe':'#ffbf64',25,1)
 }
}
function windowLabels67(c){
 for(const l of localStops67){if(!l.quick||dist(c,l)>46)continue;const has=ticket67()?.lot===l.id,q=has?l.lane.last:l.lane.first;
  if(clearLine(c,q,.14))screenLabel(q,2.81,l.n,has?'#75edbe':'#ffcf72',has?'2 · Pay & collect':'1 · Order here',()=>show('window67',{id:l.id}),31)
 }
}
function mallCourt67(l){
 const x=center(l.i),z=center(l.j);tr(x,z);flat(0,.044,0,9.4,88,'#bc9980');flat(0,.05,0,86,8.2,'#d0b69f');
 for(let s of [-1,1]){
  for(let j=-6;j<=6;j++){box(s*3.87,.058,6*j,.17,3.76,.21,'#3e5048');propBounds(s*3.87,6*j,.17,.21,3.8);if(s===1)box(0,3.8,j*6,8.34,.18,.46,'#425b54')}
  box(s*3.86,3.87,0,.28,.35,74,'#576a5f');
  for(let n of [-3,-2,2,3]){const X=s*3.42;box(X,.052,n*8.27,1.17,.58,3.43,'#73564b');propBounds(X,n*8.27,1.17,3.43,.73);box(X,.62,n*8.27,1.134,.37,3.26,'#59856b')}
  tr(x,z+s*38,s<0?PI:0);box(0,3.11,0,9.81,1.39,.51,'#314f45');facadeType(0,3.8,.29,'CANYON WALK',8.72,.87,'#f9dfad',.72);tr(x,z)
 }
 tr()
}
function quarterMap67(g,s,big,x,z,rad){
 if(s<.68||x>-450+rad&&z>-1120+rad)return;
 g.save();for(const l of localStops67){const b=l.bounds;if(abs(x-b.x)>rad+55||abs(z-b.z)>rad+55)continue;
  if(l.quick){const t=l.lane;g.fillStyle='#ce8944';g.fillRect(t.x-2.03,b.z-b.d*.5-2,4.06,b.d+4);for(let j=0;j<2;j++){const u=j?t.last:t.first;g.fillStyle=j?'#7deec1':'#ffde79';g.beginPath();g.arc(u.x,u.z,2.16,0,TAU);g.fill()}}
  else if(l.court67){g.fillStyle=l.col;g.fillRect(b.x-b.w*.5,b.z-b.d*.5,b.w,b.d);if(l.id==='addr1013'){g.fillStyle='#dbb897';g.fillRect(center(l.i)-4,center(l.j)-38,8,76);g.fillRect(center(l.i)-39,center(l.j)-3,78,6)}}
 }g.restore()
}