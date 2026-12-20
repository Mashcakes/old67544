// Fresh water is a walk-in surface, not an extension of the sea: no salt
// damage, buoys or offshore hazard checks. A deck slopes up at every edge.
function poolFor(q){
 if(!q||q.lot||q.ride)return null;
 const site=q.z<-1480?L.aquatics:q.x<-1480?L.canyonClub:null;
 return site&&abs(q.x-site.x)<18&&abs(q.z-site.z+13)<9?site:null
}
function poolDesk(){if(!p||p.ride||p.lot||poolFor(p))return null;return countyPools().find(l=>dist(p,l)<18)}
const openPool=l=>serviceOpen(l)&&G.weather!=='Rain';
function swimmingDepth(q){
 const site=poolFor(q);if(!site)return seaDistance(q);
 const ramp=Math.min(18-abs(q.x-site.x),9-abs(q.z-site.z+13));return cl(5.65*ramp,.01,6.29)
}
function poolBarrier(a,x,z){
 if(x>-1480&&z>-1480)return false;
 const site=poolFor({x,z});if(!site)return false;
 if(a!==p)return true;
 if(!openPool(site)||p.ward||needsCrutches(p)||p.bio.stamina<3){if(!poolFor(p)&&worldTime>(surf.notice||0)){toast(openPool(site)?'Rest before getting in.':'Pool closed · swim during dry opening hours.');surf.notice=worldTime+2.5}return !poolFor(p)}return false
}
function poolHint(){const lap=surf.pool?.lengths||0;return 'Swim · '+lap+' length'+(lap===1?'':'s')+' · '+Math.ceil(p.bio.stamina)+'% stamina · '+(surf.pool?.end?'Swim to the other wall':'Touch an end wall')}
function poolControls(){
 return [['e','Exit pool',()=>poolExit(true)],['r',surf.pool?.glide?'Swim freely':'Swim a length',glideLap]]
}
function poolExit(assist=false){
 const track=surf.pool,l=track?.l||poolFor(p);if(!l)return;
 if(assist){const x=cl(p.x,l.x-16.5,l.x+16.5);Object.assign(p,freeFoot({x,z:l.z-2.4}));p.a=0}
 if(track&&track.lengths){
  const min=Math.max(1,Math.round(track.elapsed/2)),best='swimPB_'+p.id;
  recordExercise('Pool · '+track.lengths+(track.lengths===1?' length':' lengths'),min/60,track.hard>track.elapsed*.33?3:2);wish('exercise');
  if(G.flags.biology)p.bio.fitness=cl(p.bio.fitness+Math.min(2.4,.23*track.lengths),0,100);
  changeNeed({fun:7,hygiene:-4});stress(-4);moodlet('energized','Finished a swim.',3,32,p,true);
  banner(track.lengths+' length'+(track.lengths>1?'s':'')+' · '+l.n,G.cool[best]?'Best length · '+(G.cool[best]/10).toFixed(1)+' s':'Pool workout');
 }
 resetSurf();walkTarget=null;hudTimer=0
}
function glideLap(){
 const l=poolFor(p),a=surf.pool;if(!l||!a)return;
 if(a.glide){a.glide=null;walkTarget=null;return}
 const to=a.end?-a.end:p.x>=l.x?-1:1;
 a.glide={x:l.x+16.92*to,z:cl(p.z,l.z-20.5,l.z-5.5)};walkTarget=a.glide;hudTimer=0
}
function startLap(l){
 if(!sightHere(l)||!openPool(l)||!fieldReady()||!canPlayOutside())return;
 closeAll();resetKeys();if(dialogue)endDialogue();forgetHello();
 const side=p.x>=l.x?1:-1;Object.assign(p,{x:l.x+16.92*side,z:l.z-5.5,a:-side*PI/2});camYaw=p.a;camPitch=.23;camHold=1.2;
 poolStep(0);glideLap()
}
function poolStep(dt){
 const l=poolFor(p);let t=surf.pool;
 if(!l){if(t){if(p.lot||p.ride||t.owner!==p)resetSurf();else poolExit(false)}return false}
 if(!t||t.owner!==p||t.l!==l){
  resetSurf();surf.wet=true;t=surf.pool={l,owner:p,end:0,lengths:0,elapsed:0,hard:0,x:p.x,z:p.z};hudTimer=0;toast('Swim between the end walls to count lengths.')
 }
 const b=p.bio,depth=swimmingDepth(p);
 if(!openPool(l)||b.stamina<=1||p.ward||needsCrutches(p)){poolExit(true);toast('Back on deck · '+(openPool(l)?'take a break':'pool closed'));return true}
 if(t.glide&&walkTarget!==t.glide)t.glide=null;
 jump=jumpV=0;b.wet=cl(b.wet+dt*32,0,100);
 const moved=Math.hypot(p.x-t.x,p.z-t.z),effort=(moved>.008?key.shift?3.15:1.58:.33)*(wetClothes(p.f)?.83:1.17)*(1-.0027*b.swim);
 t.x=p.x;t.z=p.z;t.elapsed+=dt;if(key.shift)t.hard+=dt;
 if(depth>5.9){b.stamina=cl(b.stamina-dt*effort,0,100);if(G.flags.biology)b.load=cl(b.load+dt*effort*.26,0,100);
  if(moved>.008){b.swim=cl(b.swim+moved*.039,0,100);skill('body',dt*.0045);if(G.flags.motives){p.need.water=cl(p.need.water-effort*.059*dt,0,100);p.need.fun=cl(p.need.fun+dt*.51,0,100)}}
 }
 const mark=abs(p.x-l.x)>16.53?Math.sign(p.x-l.x):0;
 if(mark&&mark!==t.end){
  if(t.end){const seconds=t.elapsed-t.start;t.lengths++;const pb='swimPB_'+p.id,best=G.cool[pb]||99999;
   if(seconds>4){G.cool[pb]=Math.min(best,Math.round(seconds*10));toast('Length '+t.lengths+' · '+seconds.toFixed(1)+' s'+(seconds*10<best?' · personal best':''),'var(--green)')}
   Sound.play('action');if(t.glide){walkTarget=null;t.glide=null}
  }
  t.start=t.elapsed;t.end=mark;hudTimer=0
 }
 return true
}
function swimKit(f,w,should,hip){
 const a=f.pal.accent,ink='#14334a',color=f.pal.shirt,k=f.look;
 if(k===73)for(let side of [-1,1])link([0,should-.137,-.19],[side*.131,should+.042,-.135],.041,a,.029,5);
 if(k===70||k===72){for(let i of [-1,1])link([i*.109,should+.07,-.102],[i*.173*w,hip-.042,-.124],.031,a,.045,6);box(0,should-.186,-.185,.089,.089,.012,a)}
 for(let i=0;i<(k===71?3:1);i++)box(0,hip+.047+i*.047,-.157,.393*w,.031,.045,i%2?ink:a);
 if(k===72)cylinder(0,should+.041,0,.144,.057,ink,9,.13);if(k===71)for(let s of [-1,1])box(s*.224*w,hip-.193,0,.035,.246,.119,color)
}
function poolGround(l){
 const {x,z}=l;tr(x,z);flat(0,.045,-11,86,50,'#d5b98d');flat(0,.06,-13,42,23,'#f7e7c7');flat(0,.078,-13,36,18,'#2da2b9');
 for(let k=0;k<6;k++){
  const v=-20.5+3*k;flat(0,.081,v,33.5,.103,'#18879f');for(let end of [-1,1])flat(16.77*end,.084,v,.13,1.24,'#266d88');
  if(k>0)for(let i=-11;i<11;i++)box(i*1.56+.78,.087,v-1.5,1.54,.056,.108,i%2?'#fc7762':'#ffedae')
 }
 for(const a of [-1,1]){
  for(let i=-2;i<=2;i++){box(a*18.5,.062,-13+i*3.5,.84,.08,1.3,'#81acb2')}
  for(let i=0;i<3;i++){
   const dx=a*29,z=-24+11*i;propBounds(dx,z,.2,.2,2.76);cylinder(dx,.04,z,.075,2.79,'#704538',6);cylinder(dx,2.74,z,3.2,.93,i%2?'#ee8754':'#247997',12,.16);oval(dx,3.73,z,.115,.143,.115,'#f6ebd7',7);
   for(let s of [-1,1]){box(dx+s*1.58,.06,z+1.19,1.19,.36,2.61,'#ece6c7');box(dx+s*1.58,.42,z+.27,1.19,.57,.59,i%2?'#f4ad63':'#87bdbc');propBounds(dx+s*1.58,z+1.19,1.24,2.69,1)}
  }
  for(let k=-1;k<=1;k++){const dx=a*(9+k*4);box(dx,.046,-29,3.36,2.9,4,'#f2deb7');propBounds(dx,-29,3.36,4,2.9);box(dx,.1,-26.97,2.3,2.42,.096,k===0?'#627993':'#fc9160');box(dx,2.86,-29,3.82,.31,4.51,'#426375')}
  streetBench(a*13.37,7.3,5.14,.74,1);planted(a*25,8.62,6.2,'#d18d55',true)
 }
 box(0,3.14,-29,24,1.94,.71,'#145364');facadeType(0,4.02,-28.62,l===L.aquatics?'PALM COUNTY':'SWIM CLUB',17.6,1.16,'#fdedb6',.57);
 for(let i=-1;i<=1;i+=2){box(i*32,.06,-33,.21,6.23,.27,'#42627b');box(i*32,6,-33,2.31,.62,.64,'#fff1bd',.89);propBounds(i*32,-33,.21,.27,6.3)}
 for(const side of [-1,1]){cylinder(19*side,.05,-24.31,.058,3.18,'#465d74',6);propBounds(side*19,-24.31,.12,.12,3.2)}
 box(0,3.05,-24.31,38,.033,.033,'#6c6f80');
 for(let i=0;i<=16;i++){const c=['#ef704e','#f9e5af','#5facca'][i%3];polygon([pt(i*2.2-18,3.05,-24.31),pt(i*2.2-17.21,2.33,-24.31),pt(i*2.2-16.42,3.05,-24.31)],c)}tr()
}
function deckLook(a){if(a.lot||!L[a.where]?.pool||dist(a,L[a.where])>32)return null;return {...a.f,look:70+DEF[a.id].i%4,shoes:5}}
function poolMotion(l){
 const t=worldTime;tr(l.x,l.z);
 for(let j=0;j<6;j++)for(let i=-7;i<=7;i++){
  const v=-20.5+3*j+sin(t*.6+i*1.79+j)*.83;flat(i*2.21+.45*cos(t*.94+j+i),.088,v,.64+.36*cos(t+i*4),.066,'#83d9dc')
 }
 tr();if(!openPool(l))return;
 if(poolFor(p)===l){
  tr(p.x,p.z,p.a);const stroke=t*3.3+walkPhase*.22;
  for(let i=0;i<10;i++){
   const u=mod(t*1.28+i/5,1),s=i%2?1:-1;
   flat(s*(.26+.29*u),.093,.11+u*(.58+runAnim),.14*(1-u),.082,'#a9e6ea');
   if(runAnim>.23){const wave=stroke+(s<0?PI:0)+i*.18;oval(s*(.39+i*.009),.088+.056*Math.max(0,cos(wave)),.27*sin(wave)-.51,.039,.049,.048,'#c5f6fa',4)}
  }tr()
 }
 const list=parkEnsemble();for(let j=0;j<3;j++){
  const u=t*(.127+j*.011)+j*3.77,x=l.x+15.94*sin(u),z=l.z-20.5+j*6;
  if(dist({x,z},p)<1.5)continue;
  const f={...list[j],look:j+70,shoes:5};humanoid(f,x,z,Math.atan2(cos(u),.094),u*4,.7,-1.178*f.height+sin(t*3+j)*.037,1,'swim',true)
 }
}
