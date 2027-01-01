// Identity is the same id, model and plate used by earlier saved pairings.
// A saved pairing, explicit disconnection, wire and projected display are
// separate. In particular, losing the driver's seat never deletes a pair.
function links672(x){
 const keys=v=>[...new Set(arr(v).filter(k=>typeof k==='string'&&/^\d+:\d+:.{1,38}$/.test(k)))].slice(0,64);
 const paired287=keys(x?.paired287);
 return {paired287,paused672:keys(x?.paused672).filter(k=>paired287.includes(k)),cord672:keys([x?.cord672])[0]||''}
}
const known672=(a,c)=>!!(c&&a?.paired287?.includes(key287(c)));
const wireless672=(a,c)=>known672(a,c)&&!a.paused672?.includes(key287(c));
const port672=c=>!!(c&&c===car()&&atWheel()&&!c.removed&&!isOpenRide(c)&&!c.flooded);
const cord672=(a,c)=>!!(a?.cord672&&a.mount&&c&&a===mapUnit160()&&a.found121<=now()&&a.cord672===key287(c)&&port672(c));
const linkable287=c=>port672(c)&&powerCar397(c)&&phone361();
function linked287(c=car()){
 if(!linkable287(c))return false;
 const a=mapUnit160();return cord672(a,c)||wireless672(a,c)
}
function checkLead672(){
 const a=mapUnit160();if(!a?.cord672||exchange)return;
 if(!cord672(a,car()))a.cord672=''
}
function refresh672(){
 hudTimer=radar139.next=$('radar').next389=0;saveTimer=39;bell287='';
 Sound.play('select221');Sound.sync();redraw(true)
}
function cable672(c,a){
 if(!port672(c)||abs(c.s)>=.35||a!==mapUnit160()||a.found121>now()||!a.mount)return;
 if(p.q[0]?.live?.port397)return toast('Disconnect the current charger first.');
 const on=!cord672(a,c);a.cord672=on?key287(c):'';
 if(on){a.cell397.portable=false;a.cell397.autoUSB=true}
 refresh672()
}
function pair672(c,a){
 if(!linkable287(c)||abs(c.s)>=.35||a!==mapUnit160())return;
 if(!known672(a,c)&&a.paired287.length>=64)return toast('Forget an old car before pairing another.');
 const k=key287(c);a.paired287=[...new Set([...a.paired287,k])];
 a.paused672=(a.paused672||[]).filter(v=>v!==k);refresh672()
}
function disconnect672(a,c){
 if(!c||c!==car()||a!==mapUnit160())return;
 if(cord672(a,c))a.cord672='';
 if(wireless672(a,c))a.paused672=[...(a.paused672||[]),key287(c)];
 refresh672()
}
function forget287(a,c){
 if(a!==mapUnit160()||car()&&abs(car().s)>=.35)return;
 const k=typeof c==='string'?c:key287(c);
 a.paired287=(a.paired287||[]).filter(v=>v!==k);a.paused672=(a.paused672||[]).filter(v=>v!==k);
 refresh672()
}
