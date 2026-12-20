let farewell133=null;
function sceneLine133(active){
 if(!playing||!G||!p||G.over||document.hidden||royalGate.open)return null;
 const say=(scope,channel,line,f,emotion='',distance=1,slot='')=>line&&hear132(channel)?{scope,channel,line,f,emotion,distance,slot}:null;
 if(!active){
  const u=current(),o=u?.arg;
  if(o&&['talk','ambient','hello'].includes(u.id)){
   const a=u.id==='hello'?o.a:u.id==='talk'?G.people[o.id]:(o.indoor?guests:walkers)[o.i];
   const text=o.line||$('panel').querySelector('.speech')?.textContent;
   return a&&say(u,'dialogue',text,a.f,'talk')
  }
  return null
 }
 if(!rate||watching)return null;
 const m=isBroadcast43(),q=p.q[0],v=q?.live;
 if(m){
  if(m.waiting||!m.actors?.length||!Number.isFinite(m.at))return null;
  const ch=m.air100?'live':m.series?'series':'film';if(!hear132(ch))return null;
  const c=cue43(m);return say(m,ch,c.line,m.actors[c.i],c.emotion,.93,c.beat)
 }
 const match=liveMatch();if(match){
  const s=match.slice;if(!s||match.speed>1.25||!s.done)return null;
  return say(match,'sport',s.pitch?.label||s.play.text,{name:'Ellis',register109:2},s.play.points?'excited':'focused',.83,s.index)
 }
 const d=dialogue;
 if(d){const a=d.said?p:d.a;return say(d,d.said?'player':'dialogue',d.said||d.line,a.f,d.said?'':d.tone,d.phone?.83:1,d.round)}
 if(farewell133?.until>worldTime&&!q)return say(farewell133,'dialogue',farewell133.line,farewell133.actor.f,'wave',.79);
 if(q?.elapsed&&v){
  if(!hear132('activity')||v.waitingPlan||v.bout53||v.pulse128)return null;
  const cue=liveCaption(q);if(!cue||typeof cue[1]!=='string')return null;
  const speaker=v.staff?.f||G.people[v.partner||v.id]?.f||people().find(a=>a.f.name===cue[0]||shortName(a)===cue[0])?.f||{name:cue[0]};
  return say(q,'activity',cue[1],speaker,v.training?'excited':'',.91)
 }
 if(incoming?.ready)return say(incoming,'nearby',incoming.line,incoming.a.f,'wave',.81);
 const b=friendBanner;
 if(b?.words&&b.end>worldTime&&b.a.lot===p.lot){
  const i=peerIndex65(b),actor=i===1?b.b:b.a,r=dist(actor,p);
  if(r<8.5&&(!p.ride||abs(car()?.s||0)<2))return say(b,'nearby',b.words[i],actor.f,b.warm?'happy':'',cl(.86-r*.079,.18,.84),i)
 }
 return null
}