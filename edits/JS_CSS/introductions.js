// Exchanging numbers promotes the actual passerby. Saved acquaintances are
// attached only when starting that save, so previewing slots never mutates play.
function introData(w,k,g,old=false){
 let f=old?profile(g.people[w.id].f):profile(w.f),id=old?w.id:'local'+k,i=regularCount+k;
 let t=old?w:{work:pick(['diner','foundry','outfit','vista','cantina','bank','market','stacks','gym']),hang:p.lot&&serviceOpen(L[p.lot])&&!L[p.lot].private&&p.lot!=='home'?p.lot:findLocation(p),home:pick(['home','tidal','north']),source:w.source||'',wid:w.wid};
 const location=(x,v)=>own(L,x)&&!L[x].extra?x:v,work=location(t.work,'foundry'),hang=location(t.hang,'cafe');
 return {id,n:f.name,model:f,i,work,hang,home:location(t.home,'home'),intro:true,role:'Local · '+L[work].n,start:9,end:16,shirt:f.pal.shirt,hair:f.hair,trust:11,fav:f.likes.includes('Cooking')?'fruit':'coffee',line:'It’s good to see you again. How’s your week?',tip:'I’m usually at '+L[hang].n+' after work.',source:text(t.source,'',52),wid:int(t.wid,-1,-1,139)}
}
function attachIntro(d){if(!own(DEF,d.id)){residentDefs.push(d);DEF[d.id]=d}}
function restoreAcquaintances(g,raw){
 for(let x of arr(raw.intros).filter(Boolean).slice(0,16)){
  let k=g.intros.length,id='local'+k;if(x.id!==id||!raw.people?.[id]?.f)continue;
  g.people[id]=actor(id,profile(raw.people[id].f),1,true);g.intros.push(introData(x,k,g,true))
 }
}
function beginConversations(){
 for(let d of residentDefs.splice(regularCount))delete DEF[d.id];
 for(let d of G.intros){attachIntro(d);let w=walkers.find(a=>a.wid===d.wid);if(w)w.gone=true}
 incoming=null;lastHello='';conversationWait=3.7;chatScan=0;friendsScan=8;calendarScan=1;doorContext='';idleChat=0;friendBanner=null;
 if(!G.socialNext)G.socialNext=now()+1.8;
 $('incoming').hidden=true;
}
function addNeighbor(w){
 if(w.id&&G.people[w.id])return w;
 if(G.intros.length>=16)return null;
 let d=introData(w,G.intros.length,G);attachIntro(d);G.intros.push(d);
 let a=actor(d.id,d.model,G.day,true);G.people[a.id]=a;Object.assign(a,coords(w),{a:w.a,where:'',lot:p.lot,visit:now()+1.33,anchor:coords(w),nextMove:worldTime+2,flavor:'New acquaintance'});
 if(p.lot)guests=guests.filter(x=>x!==w);else w.gone=true;
 let r=relation(a.id);r.met=true;r.memories=1;r.nextHello=now()+.5;r.last=now();r.talks=1;
 msg(a.f.name,'Here’s my number! I’m usually at '+L[d.hang].n+' after 16:00.');return a
}
function numberOption(w){if(w.role==='Staff'||w.guestWalker||w.gone||G.intros.length>=16||w.memory)return '';
 return btn('Exchange numbers',()=>{
  if(w.noContact||Math.random()>.27+w.f.personality[1]*.032+affinity(w)*.003){w.noContact=true;toast('“I’d rather keep my number private. Take care.”');return}
  let a=addNeighbor(w);if(!a)return;closeAll();show('talk',{id:a.id,tab:'chat',line:'I’m glad we met. Send me a message sometime.'})
 },'fill',!w.exchanges||w.noContact,'phone')
}
function socialData(r){return {justFriends:!!r.justFriends,giveSpace:num(r.giveSpace),nextHello:num(r.nextHello),talks:int(r.talks),saw:num(r.saw),reported:!!r.reported,lastMeet:num(r.lastMeet),asked:num(r.asked),missed:int(r.missed),topic:text(r.topic,'',80),started:int(r.started)}}