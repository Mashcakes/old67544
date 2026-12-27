const floor521=(lot,t)=>lot&&t&&own(L,lot)&&Number.isFinite(t.x)&&Number.isFinite(t.z)&&abs(t.x)<12&&abs(t.z)<12?coords(t):null;
function otherCall521(e,official){
 if(!e.player||!official.length||e.charge||e.citation||e.carId||watching||official.some(s=>!s.unit||s.person))return;
 // A patrol may have seen a commotion but missed the face. A caller who
 // really had a view still has to complete their own call, in real time.
 return e.statements.find(s=>!s.unit&&s.call&&s.person&&!s.failed&&!s.remote&&!callerBusy(callerFor(s)))
}
function amend521(e,person,outfit){
 const l=G.local,b=l.bolos.find(b=>b.id===e.id);
 if(!b)return false;
 if(!person||b.person||!identified510(e))return true;
 Object.assign(b,{person,outfit,cleared:'',until:Math.max(b.until,now()+24*(e.level+1))});
 if(l.trail?.id===b.id)Object.assign(l.trail,{person,outfit,cleared:''});
 // This is more information, not another offense, a second score change,
 // or a fresh fix on where the person is now.
 recordIdentification(b);refreshBulletins();hudTimer=0;saveTimer=38;return true
}
