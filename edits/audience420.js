// Always resolve both ends using the stored ids. The resident holding the
// phone when the clock advances need not be involved in the conversation.
function audience420(t,from,to){
 return !!(t&&from?.f&&to?.f&&from!==to&&(t.by===from.id||t.by===to.id)&&contact417(from,to)&&allowed417(t,from)&&allowed417(t,to))
}
function reader420(t,id){const a=G.people[id];return safeAuthor43(a)&&allowed417(t,a)}
function online420(o){
 const u=client305(o);
 return u.pc?usable300(u)&&!u.data.off370&&link230(u)!=='Offline':signal305()
}
function shared420(m,a){const t=link305(m);return !!t&&allowed417(t,a)}
function notice420(t,from,to,reply,at){
 if(!G.house.includes(to?.id)||!audience420(t,from,to))return;
 const w=web43();
 // With the clock paused, two messages can have the same author and time.
 // Keep one preview pointing at the latest message, not two identical rows.
 if(reply)w.notices=w.notices.filter(v=>!(v.post===t.id&&v.by===from.id&&v.to===to.id&&v.at===at&&v.body==='replied'));
 w.notices.push({by:from.id,to:to.id,post:t.id,body:reply?'replied':'liked',at,seen:false});
 if(w.notices.length>64)w.notices.splice(0,w.notices.length-64);
 saveTimer=38
}
// Build previews from the actual surviving reaction. Old saves stored the
// reply in the alert too; never fall back to that copy after eviction.
function noticeText420(v,t){
 if(!v.post)return 'reacted to an earlier post';
 if(!t)return '';
 if(v.body==='replied'||v.body.startsWith('replied:')){
  const r=t.replies.findLast(r=>r.by===v.by&&Math.abs(r.at-v.at)<1e-5);
  return r?'replied: '+r.body:''
 }
 return !t.likes.includes(v.by)?'':t.story?'liked your story':t.board417?'found your post helpful':'liked your post'
}
function notices417(){
 const w=web43();return w.notices.filter(v=>{
  if(v.to!==p.id||v.at>now()||!safeAuthor43(G.people[v.by]))return false;
  if(!v.post)return true;
  const t=lookup418(v.post);return audience420(t,G.people[v.by],p)&&!!noticeText420(v,t)
 })
}
const unread417=()=>notices417().filter(v=>!v.seen).length;
function like420(t){
 if(!allowed417(t))return redraw();
 keepPost43(t);const i=t.likes.indexOf(p.id),w=web43();
 if(i<0){t.likes.push(p.id);notice420(t,p,G.people[t.by],false,now())}
 else{
  t.likes.splice(i,1);
  w.notices=w.notices.filter(v=>!(v.post===t.id&&v.by===p.id&&v.body==='liked'))
 }
 redraw(true)
}
function loopClock43(){
 const w=web43(),last=Math.floor(now()*8);if(!p||last===w.last)return;w.last=last;
 w.posts=w.posts.filter(t=>!t.story||t.at+24>now());
 digest417();
 const waiting=[];
 for(const v of w.pending){
  const t=lookup418(v.id),a=G.people[v.by],b=G.people[v.to];
  if(!audience420(t,a,b)||G.house.includes(a.id)||v.line&&!canReply417(t,a))continue;
  if(v.at>now()){waiting.push(v);continue}
  if(!G.flags.socialEvents||now()-v.at>=24)continue;
  if(a.down||a.ward||a.ride||a.inCare||callerBusy(a)||detained(a)||wait322(a,v)){
   waiting.push(v);continue
  }
  const at=now(),line=v.line?response417(t,a,!v.organic,b):'';
  if(!react417(t,a,line,at))continue;
  if(!v.organic){
   notice420(t,a,b,!!line,at);
   if(b===p&&friendsOf43(a)&&line){changeRel(a,1);changeNeed({social:2})}
  }
 }
 w.pending=waiting
}