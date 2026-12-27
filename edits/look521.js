const sight521=new WeakMap();
function updateSearch(dt=0){
 const t=G.local.trail;if(!t)return;
 let seen=false;
 const check=a=>{
  if(match510(a,t,true)){sight521.set(a,t);seen=true}
  else sight521.delete(a)
 };
 if(!p.lot)for(const c of police)if(!c.vacant&&!disabled425(c))check(c);
 for(const o of G.officers)if(!o.down&&!o.done&&!(o.emerging>0)&&o.lot===p.lot)check(o);
 t.link521=seen;
 if(seen||G.surrender){
  Object.assign(t,coords(outside()),{lot:p.lot,floor521:p.lot?coords(p):null,deck88:car()?.deck88||0,when:now(),lost:0});
 }else{
  t.lost=Math.max(0,now()-t.when,(t.lost||0)+callTime(dt));
  if(t.lost>=callTime(1.2))t.break510=true
 }
}
