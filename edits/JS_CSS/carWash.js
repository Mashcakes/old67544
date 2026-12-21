const washOptions=[['Quick rinse',9,5,0,'Exterior wash'],['Wash & wax',19,8,36,'Slows dirt buildup for 36 hours'],['Full detail',36,12,72,'Clean interior and exterior · 72-hour wax']];
function washStructure(l){
 tr(l.x,l.z);flat(0,.047,0,9.6,41.1,'#495667');flat(0,.053,0,5.6,13.54,'#456e80');
 for(const s of [-1,1]){
  flat(s*1.9,.065,0,.113,22,'#b3e6fe');
  for(const t of [-1,1]){
   propBounds(s*3,t*5.67,.56,.6,4.38);box(s*3,0,t*5.67,.56,4.54,.61,'#256ab3');box(s*3,.37,t*5.67,.62,.27,.66,'#fff5cc',.86);
   box(s*3,2.37,t*5.67,.62,1.47,.67,'#5bd7fc',.92)
  }
  box(0,3.91,s*5.67,6.5,.98,.68,'#154979');box(0,3.83,s*5.67,6.59,.078,.69,'#76dfff',.94);
  for(let i=-2;i<=2;i++)flat(0,.068,2*i,.94,.13,'#b9e7f0');
  box(s*3,.18,0,.28,.31,11.83,'#225e9e');propBounds(s*3,0,.3,11.6,.49);box(s*3,4,0,.24,.34,11.71,'#3069b4')
 }
 for(const yaw of [0,PI]){tr(l.x,l.z,yaw);facadeType(0,4.39,6.023,'CAR WASH',5.47,.662,'#f7f8ec',.98)}tr()
}
const inBay=(l,c)=>l?.wash&&c&&abs(l.x-c.x)<1.62&&abs(l.z-c.z)<3.93&&abs(sin(c.a))<.51;
function canRinse(l,c){return !washJob&&inBay(l,c)&&!lightRide(c)&&c.own&&!p.lot&&!inSalt(c)&&atWheel()&&!G.heat&&!playerStop()&&!G.task?.time&&!G.accident&&abs(c.s)<.42}
V.wash=o=>{
 const c=car(),l=L[o.id]?.wash?L[o.id]:c&&nearWash(c);let hint=!c?'Drive your vehicle into a blue wash bay.':lightRide(c)?'Use a hand wash on this ride.':!c.own?'Bring your own vehicle.':!inBay(l,c)?'Line up with the blue lane. Stop midway between the arches.':abs(c.s)>.4?'Stop the engine by braking to a complete stop.':'Keep the vehicle still during the cycle.';
 const options=washOptions.map(([title,cost,,wax,sub],i)=>tile(i===0?'rain':'spark',title,sub,()=>startWash(l,c,i),tag(money(cost),'gold'),!canRinse(l,c)||G.cash<cost)).join('');
 return panel(l?.n||'Car washes',money(G.cash)+' · 24 hours',`<div class="note">${hint}</div>${c?bar('Exterior',100-rig(c).dust)+bar('Cabin',storageFor(c).clean):''}<div class="stack">${options}</div><h3>Find a wash bay</h3><div class="stack">${[...washBays].sort((a,b)=>dist(a,outside())-dist(b,outside())).map(q=>tile('pin',q.n,Math.round(dist(q,outside()))+' m · '+district(q.x,q.z),()=>openMap(q.id))).join('')}</div>`,btn('Back',back,'fill'),'narrow','rain')
};
function startWash(l,c,i){if(!canRinse(l,c)||G.cash<washOptions[i][1])return;closeAll();resetKeys();cruiseOff();c.s=0;washJob={l,c,i,time:0,duration:washOptions[i][2]};hudTimer=0}
function cancelWash(){washJob=null;hudTimer=0;toast('Wash cancelled · no charge')}
function finishWash(){
 const w=washJob;if(!w)return;if(w.c!==car()||G.heat||!inBay(w.l,w.c))return cancelWash();
 const [title,price,,wax]=washOptions[w.i];washJob=null;hudTimer=0;if(!spend(price,title))return;
 const d=rig(w.c);d.wax=Math.max(d.wax,now()+wax);d.dust=0;if(w.i===2)storageFor(w.c).clean=100;
 changeNeed({comfort:11});advance([.08,.17,.33][w.i]);banner(title,'Complete · '+money(price));saveTimer=38
}
function washProgress(c,dt,fw,lr){if(!washJob||washJob.c!==c||Math.max(abs(fw),abs(lr))>.3||G.heat||G.accident)return cancelWash();c.s=0;washJob.time+=dt;if(washJob.time>=washJob.duration)finishWash()}
function washMeter(){const w=washJob;if(!w)return;const t=w.time/w.duration;$('speed').innerHTML='<strong>'+Math.round(100*t)+'%</strong><div>'+['Pre-rinse','Foam','Rinse','Dry'][cl(Math.floor(t*4),0,3)]+'</div>'+meter(100*t,'#63c6fe')}
function bayCamera(){if(!washJob||car()!==washJob.c)return false;const w=washJob;camera({...w.c,y:.99},w.c.a+1.41+.41*sin(w.time*.4),.41,Math.max(10,8*H/W),1.85);return true}
function washSpray(w){
 const t=w.time/w.duration,z=-3.4*cos(t*TAU*2);tr(w.c.x,w.c.z,w.c.a);
 box(0,3.22,z,5.18,.21,.49,'#e9fbff',.92);
 for(const s of [-1,1]){
  const side=CAR[w.c.type].w*.5+.36;
  cylinder(s*side,.36,z,.417,2.42,'#3da2da',9);
  for(let k=0;k<9;k++){const a=w.time*6+TAU*k/9;box(s*side+.42*sin(a),.36,z+.42*cos(a),.138,2.49,.15,k%2?'#f6f1d9':'#6bd9ed')}
  if(t<.79)for(let k=0;k<28;k++){const a=mod(worldTime*2.43+k*.39,1);box(s*(.5+cos(k*9)*.4),3.13-a*2.27,z+sin(k*17.53)*.6,.037,.174,.044,'#a1d7fa',.86)}
 }tr()
}