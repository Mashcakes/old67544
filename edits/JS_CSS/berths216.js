const fits216=(c,a=unit216())=>CAR[c.type].l<=a.deep*2-1.87&&CAR[c.type].h<2.91&&CAR[c.type].w<(a.pitch||3.5)-.68;
const across216=(n,i)=>i-(n-1)*.5;
// Berths hold vehicle IDs, never copies. Old saves get assignments once.
// Removing a car leaves its stall empty, not a new car in the same spot.
function bays212(){
 const g=G.grid114,a=unit216(),s=g.stalls216??=[],fleet=G.cars.filter(stored212),taken=new Set(),rows=[];
 if(!g.depot216)g.depot216=[];
 if(s.length>a.count){g.depot216.push(...s.splice(a.count))}
 const take=(i,c)=>{
  taken.add(c.id);s[i]=c.id;
  rows.push({x:across216(a.count,i)*a.pitch,z:.03,c,i,w:CAR[c.type].w/2+.08,d:CAR[c.type].l/2+.025})
 };
 for(let i=0;i<a.count;i++){
  const c=fleet.find(q=>q.id===s[i]);
  if(c&&!taken.has(c.id)&&fits216(c,a))take(i,c);else s[i]=0
 }
 if(!rows.length&&!g.depot216.length){
  const idx=fleet.findIndex(c=>c.id===(g.plug212||g.bay212));if(idx>0)fleet.unshift(...fleet.splice(idx,1))
 }
 const pool=[];
 for(const c of fleet)if(!taken.has(c.id)){
  const i=s.indexOf(0);
  if(i<0||g.depot216.includes(c.id)||!fits216(c,a))pool.push(c.id);else take(i,c)
 }
 g.depot216=pool;
 if(g.plug212&&!taken.has(g.plug212))g.plug212=0;
 return rows.sort((a,b)=>a.i-b.i)
}
function berth216(c){return stored212(c)&&bays212().find(b=>b.c===c)}
function remote216(c){return stored212(c)&&!berth216(c)}
function location216(c){const b=berth216(c);return b?'Bay 0'+(1+b.i):'Motor pool'+(fits216(c)?'':' · Oversize')}
function end216(back){return {x:0,z:(back?-1:1)*(unit216().deep-.577)}}
function obstacle212(x,z,r){
 const {half:w,deep:d}=unit216();
 if(abs(x)>w-.117-r||abs(z)>d-.128-r)return true;
 if(z< -d+.632+r&&abs(x)>w-1.486-r)return true;
 return bays212().some(v=>gap212(v,{x,z})<r)
}
function release216(c){
 const g=G.grid114;if(g.plug212===c.id)g.plug212=0;
 g.stalls216=g.stalls216?.map(id=>id===c.id?0:id)||[];
 g.depot216=g.depot216?.filter(id=>id!==c.id)||[]
}
function openPool216(c,drive=null){
 if(!stored212(c)||inOtherUse(c)||call163(c)||p.ride||p.q.length||!canTravel()||!inHome70()&&!atShutter70())return toast('Return to your home garage to arrange a transfer.');
 if(drive!==null){
  const home=homeLot();
  return confirmBox('Request curb delivery?',CAR[c.type].n+' is at the motor pool. A driver can bring it to a clear curb in 15 minutes. No charge. Your home bays stay as they are.',()=>{
   back();if(!remote216(c)||homeLot()!==home||!curb168(c))return toast('No clear curb for delivery.');
   guardTime(.25,()=>{if(!remote216(c)||p.ride||p.q.length||homeLot()!==home)return;advance(.25);if(!G.over&&homeLot()===home)leaveGarage70(c,drive,true)})
  },'Request delivery')
 }
 show('pool216',{id:c.id})
}
V.pool216=o=>{
 const a=unit216(),c=G.cars.find(c=>c.id===o.id),bs=bays212();if(!remote216(c))return V.homeGarage();
 const title=CAR[c.type].n,pass=fits216(c),enabled=v=>!v||!call163(v)&&!inOtherUse(v)&&!connected212(v);
 function move(i,old){
  const valid=()=>!G.over&&!p.ride&&!p.q.length&&canTravel()&&unit216().name===a.name&&remote216(c)&&enabled(c)&&enabled(old)&&bs.length<=a.count&&bays212().find(b=>b.i===i)?.c===old;
  if(!valid()||!pass)return;
  guardTime(.25,()=>{
   if(!valid())return;advance(.25);if(!valid())return;
   release216(c);if(old)G.grid114.depot216.push(old.id);
   G.grid114.stalls216[i]=c.id;focusBay212(c);saveTimer=38;back();redraw(true);toast(title+' · Bay 0'+(i+1),'var(--green)')
  })
 }
 const options=pass?Array.from({length:a.count},(_,i)=>{
  const old=bs.find(b=>b.i===i)?.c;
  return tile('car','Bay 0'+(i+1),!old?'Empty · bring here':connected212(old)?'Unplug the charger first':!enabled(old)?'In use':'Swap with '+CAR[old.type].n,()=>move(i,old),'',!enabled(old))
 }).join(''):'';
 return panel('Motor pool',title,`<p>${pass?'Choose a bay. The transfer takes 15 minutes. Any car already in that space goes to the motor pool.':'Too large for your home garage. Request curb delivery instead.'}</p><div class="stack">${options}</div>`,btn('Back',back)+btn('Curb delivery',()=>openPool216(c,false),'primary'),'narrow','car')
};
function slotLine216(){
 const a=unit216(),b=bays212(),extra=G.grid114.depot216.length;
 return `<div class="slot216">${Array.from({length:a.count},(_,i)=>{const c=b.find(t=>t.i===i)?.c;return `<span><strong>0${i+1}</strong> ${c?esc(CAR[c.type].n):'Empty'}</span>`}).join('')}</div><small>${a.shared?'Assigned bays':a.doors+' '+(a.doors===1?'door':'doors')} · ${b.length}/${a.count} occupied${extra?' · '+extra+' off-site':''}</small>`
}
