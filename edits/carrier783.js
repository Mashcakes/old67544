function carriers783(){
 if(watching||!G.municipal?.parking)return;
 const busy=new Set(),book=parkingBook();
 for(const t of jobs163()){
  const r=runs783.get(t);if(!r||t.hold)continue;
  busy.add(t.run783.n);const c=r.rig;
  if(dist(c,p)<166&&visible(c,7))carrier783(c,r);
  if(r.car?.freight783&&dist(p,r.car)<167&&visible(r.car,6))vehicle(r.car,dist(p,r.car)>48)
 }
 const idle=idle783.get(book)||[];idle783.set(book,idle);
 for(let n=0;n<bases783.length;n++){
  if(busy.has(n))continue;
  const saved=book.posts783?.[n];if(dist(p,saved?end783(saved)?.here||L[bases783[n]]:L[bases783[n]])>163)continue;
  const post=end783(stand783(n));if(!post||!visible(post.here,7))continue;
  const v=idle[n]??=rig783(n);Object.assign(v,post.here);
  if(!G.cars.some(a=>!a.removed&&dist(v,a)<6.8&&overlap(boundsFor(v),boundsFor(a))))carrier783(v,null)
 }
}
// Cab-over rollback: a six-wheel chassis, hydraulic rails, amber beacon,
// winch, removable wheel straps and a bed at the actual car's sill height.
function carrier783(c,r){
 const h=c.deck88?carLevel88(c):lift126(c.x,c.z),steel='#353b46',silver='#bac6c9',tire='#1f242b',near=dist(c,p)<44,light=!!r&&mod(worldTime*2,1)<.46;
 tr(c.x,c.z,c.a,h);flat(0,.021,0,2.55,8.56,'#373940');
 box(0,.43,.01,1.74,.27,8.17,steel);box(0,.64,-2.93,2.32,.86,2.49,c.col);
 tapered(0,1.49,-2.91,2.26,.98,2.28,2.1,1.98,'#304956',0,0,.095);
 box(0,2.43,-2.82,2.26,.145,2.06,c.col);box(0,2.61,-2.29,1.69,.074,.38,steel);
 box(0,.63,-4.182,1.51,.633,.089,steel);box(0,.366,-4.23,2.32,.21,.18,silver);
 box(0,.713,1.24,2.38,.21,5.928,steel);box(0,.923,1.24,2.335,.04,5.96,silver);
 box(0,.9,-1.668,2.3,1.51,.122,steel);box(0,1.124,-1.55,1.24,.32,.138,silver);
 for(const side of [-1,1]){
  for(const z of [-2.98,1.81,3.26]){
   link([side*.69,.44,z],[side*1.172,.44,z],.436,tire,.436,near?14:8);
   link([side*1.17,.44,z],[side*1.195,.44,z],.254,silver,.254,near?11:7);
   if(near)link([side*1.196,.44,z],[side*1.214,.44,z],.134,steel,.134,8)
  }
  box(side*1.054,1.36,-3.873,.081,1.137,.106,c.col);box(side*1.077,1.4,-2.03,.119,1.086,.25,c.col);
  box(side*1.17,.749,1.26,.095,.177,5.96,c.col);box(side*1.169,1.12,-2.866,.044,.128,2.36,'#f6dfa0');
  box(side*.973,.75,-4.201,.321,.218,.116,'#fef5c3',night>.4?.93:.25);
  box(side*.936,.583,4.24,.362,.164,.091,'#eb5749',c.braking?.85:.3);
  box(side*.568,2.675,-2.29,.486,.16,.303,r?'#ffac27':'#b88235',r&&(side===1)===light?1:.16);
  if(near){
   box(side*1.314,1.866,-3.54,.15,.47,.19,steel);box(side*1.198,1.79,-3.54,.3,.052,.06,silver);
   box(side*1.174,.82,-.22,.151,.076,1.29,steel);
   for(let j=0;j<9;j++)box(side*1.23,.779,-1.37+j*.644,.03,.085,.324,j%2?'#ed6041':'#f3e8d9');
   if(r?.winch>.92)for(const z of [-.31,2.65])box(side*1.029,.958,z,.1,.076,.71,'#e69825')
  }
 }
 if(near){
  for(let i=-2;i<=2;i++)box(0,.94+.107*i,-4.243,1.352,.031,.034,silver);
  for(const dir of [-1,1]){tr(c.x,c.z,c.a+dir*PI*.5,h);facadeType(-dir*2.8,1.29,1.177,'RECOVERY',1.5,.155,'#f9f1cf',.12)}
 }
 if(r?.car&&r.winch>0&&r.winch<1){
  const q=r.car,hook=localPoint(c,0,1.56);tr();link([hook.x,h+1.53,hook.z],[q.x,q.lift783+.43,q.z],.031,'#564743',.031,5)
 }
 tr()
}
