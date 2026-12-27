// These three encounters involve a person already making physical contact.
// A verbal demand, a dispute about money and a retreating person do not.
const physical530=s=>!!s&&!s.driverCar&&['shove','grab','cargo'].includes(s.style);
function clear530(a,b){
 // Test the reach between the two people. A person standing behind the
 // recipient (e.g. the teller behind a customer) is not in the way.
 const bystanders=[],dx=b.x-a.x,dz=b.z-a.z;
 for(const group of [people(),p.lot?guests:walkers,G.officers,[responseWalker]])for(const v of group){
  if(!v||v===a||v===b||v.gone||v.ride||v.dead||sceneLot(v)!==p.lot)continue;
  if(abs(v.x-a.x)<2.3&&abs(v.z-a.z)<2.3&&(v.x-b.x)*dx+(v.z-b.z)*dz<0)bystanders.push(v)
 }
 return clear520(a,b,bystanders,.38)
}
function ready530(s){
 if(!physical530(s)||s.target!==p.id||s.speaking112||p.armed||p.ride||p.down||strike515||G.heat||p.bio.stamina<5||jump>.04)return null;
 const a=s.actor,h=contact515(a,knownActor(a)?'person':'walker',.215);
 return h&&clear530(p,a)?h:null
}
function active530(a){
 const s=scene,e=s?.event;
 return !!(s?.contact530&&s.actor===a&&s.stage==='take'&&s.age<.94&&e?.physical530&&e.target===p.id&&e.actorKey===personKey(a)&&!e.defended530&&!e.resolved&&!detained(a)&&sceneLot(a)===p.lot&&!a.down&&!a.gone&&!a.dead&&!p.ride&&dist(a,p)<1.53&&lane515(a,a,false))
}
function guardStep530(h){
 const yaw=h.yaw,lead=ad(p.a,yaw)<0?-1:1,step=cl(h.d-h.radius-p.f.height*.797,0,.215);
 p.a=p.gestureYaw=yaw;p.lastMove=worldTime;p.bio.stamina=Math.max(0,p.bio.stamina-5);walkTarget=null;
 strike515={owner:p,city:G,lot:p.lot,k:'fists',hit:h,guard530:h.a,yaw,lead,step,travel:0,at:worldTime,touch:.215,done:false,length:.74};
 Sound.play('swing')
}
function separate530(a){
 const s=scene;s.contact530=false;s.event.defended530=true;
 // No second assault, caller, relationship penalty, or change to unrelated
 // warrants. A second hit or a different target still uses result515.
 a.motion=a.moving=0;a.react='hands';a.reactUntil=worldTime+1.27;a.memory='I’ll leave you alone.';a.a=angle(a,p);
 flinch515={city:G,a,lot:p.lot,yaw:angle(p,a),at:worldTime,moved:0,dir:strike515?.lead||1};
 if(!strike515?.guard530)hurtCivilian(a,12);
 Sound.play('action');saveTimer=38;hudTimer=0
}
function apart530(a,r){
 return r.giveSpace>now()&&G.local.log.some(e=>e.physical530&&e.target===p.id&&e.actorKey===personKey(a)&&e.apart530===r.giveSpace)
}
