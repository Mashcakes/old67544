// Camera offset is relative to the rolling car. Smooth the offset, not the
// car's velocity. Follow an escort to intake rather than filming an empty bay.
function focus430(v,stop){
 const s=v.detail416,w=v.booking&&tripsToStation.get(v.booking)?.walk427,o=returning384.get(v);
 const subject=stop?.driver||s?.driver||w?.passenger||o?.road428&&o||(s?.left?s.e:s?.car)||v;
 const gap=dist(subject,v),walking=!!(w||o?.road428||s?.driver);
 const mixBy=stop?.68:walking?cl(.49+gap*.027,.49,.89):cl((24-gap)/22,0,.64);
 const last=reel.focus430,dt=last?Math.max(0,worldTime-last.at):0;
 const k=!last||stop||dt>1?1:1-Math.exp(-dt*5.5);
 const dx=mix(last?.dx||0,(subject.x-v.x)*mixBy,k),dz=mix(last?.dz||0,(subject.z-v.z)*mixBy,k);
 const close=mix(last?.close||0,walking||s?.officer?1:0,k);
 reel.focus430={dx,dz,close,at:worldTime};return {x:v.x+dx,z:v.z+dz,close}
}
function line430(s){
 if(s.unit&&disabled425(s.unit))return 'Dispatch, we need another car.';
 if(s.guard426)return 'I can take over from here.';
 if(s.board423)return 'Watch your head.';
 if(s.driver)return s.exited<1.19?'Please step out.':'Walk with me, please.';
 if(s.transfer426)return 'I’m here for the transfer.';
 if(s.left)return 'Which way did they go?';
 if(!s.check)return 'Please give us room.';
 if(s.check<2.7)return s.speaker?'What did you see?':'Tell me what happened.';
 return 'License and registration, please.'
}
// Only use the actual call and assigned vehicle. No names, plate numbers,
// medical details or predictions about the eventual hearing on the feed.
function radio430(){
 const el=$('radio430'),v=reel.follow;
 if(!reel.free||reel.shot!==1||!opt.bubbles||!v?.patrol||v.removed){el.hidden=true;return}
 const t=tripsToStation.get(v.booking),o=returning384.get(v);
 const s=v.detail416||[...G.responses416.values()].find(q=>q.guard426?.c===v||q.transfer426?.c===v);
 let place='',note='';
 if(s?.e.reported){
  place=s.street425||s.e.area;
  note=s.e.status;
  if(s.guard426?.c===v)note='Waiting for a second unit';
  else if(disabled425(v))note='Requesting another unit';
  else if(!s.officer)note=s.transfer426?'Assisting a stopped unit':s.relieved425?'Responding as backup':'Responding to a collision';
  else if(!s.check&&!s.driver)note='Officer on scene'
 }else if(t?.event427){
  place='Central Station';note=t.walk427?t.event427.status:'Transport in progress'
 }else if(o?.road428){
  place=street286(v);note=o.until423>worldTime?o.receipt423:'Returning to the cruiser'
 }else if(onBeat(v)&&worldTime-reel.since430<5){
  place=district(v.x,v.z);note=street286(v)
 }
 if(!note){el.hidden=true;return}
 const put=(id,text)=>{const n=$(id);if(n.textContent!==text)n.textContent=text};
 put('unit430','Unit '+v.id);put('area430',place);put('note430',note);el.hidden=false
}