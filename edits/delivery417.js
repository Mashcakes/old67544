function feed43(includeBoard=false){
 digest417();const list=web43().posts.slice(),members=people().filter(a=>!!DEF[a.id]&&!a.id.startsWith('guard')&&!G.house.includes(a.id)&&!guarded(a));
 if(members.length)for(let i=Math.floor(now()*.78);i>=Math.max(-18,Math.floor(now()*.78)-26);i--){
  const a=members[mod(i*5+Math.floor(i/5)+G.seed,members.length)];if(list.some(t=>t.id==='n'+i)||!safeAuthor43(a))continue;
  const t=localPost43(a,i,i/.78);if(!t.story||t.at+24>now())list.push(t)
 }
 return list.filter(t=>(includeBoard||!t.board417)&&allowed417(t)&&safeAuthor43(G.people[t.by])).sort((a,b)=>b.at-a.at)
}
function keepPost43(t){
 const w=web43(),list=w.posts,previous=list.find(v=>v.id===t.id);
 if(!previous)list.push(t);else if(previous!==t)Object.assign(previous,t);
 const group=v=>v.id[0]==='e';
 if(group(t)&&list.filter(group).length>48){
  const pins=new Set(Object.values(social417().profiles).flatMap(a=>a.saved));
  const i=list.findIndex(v=>v!==t&&group(v)&&!pins.has(v.id));list.splice(i<0?list.findIndex(group):i,1)
 }
 if(list.filter(v=>!group(v)).length>38){const i=list.findIndex(v=>v.id[0]==='n'&&!account417().saved.includes(v.id));list.splice(i<0?list.findIndex(v=>!group(v)):i,1)}
 saveTimer=38
}
function compose417(o){
 const limit417=valid(o.limit417,['all','friends','off'],'all'),ref417=o.ref417||'';
 if(!o.board417)return {limit417,ref417};
 return {board417:true,limit417,source417:{via:'neighbor',topic:o.topic417||'ask',area:o.area417||district417(outside()),headline:'',line:'',when:now(),day:G.day}}
}
function response417(t,b,answer,recipient=p){
 const a=G.people[t.by],source=t.source417,author=b===a,friend=friend417(b,answer?recipient:a),body=foldText(t.body),topic=source?.topic;
 const peer=source?.fellow===b.id,local=t.place&&b.where===t.place&&!b.ride&&(b.lot===t.place||!b.lot&&dist(b,L[t.place]||b)<16);
 const active=b.f.personality[1]>5,friendWord=answer?'you':'them';
 let lines;
 if(topic==='city'){
  if(author)lines=source.via==='saw'?[friend?'I’m okay. Thanks for checking on me.':'I can only speak to the part I saw.','I’m not sharing pictures of anyone involved.']:['I only have the Daily Palm update.','If they run a correction, I’ll check back.'];
  else if(source.via==='saw')lines=friend?['Glad you’re safe. Call me later?','Take a breather. You don’t owe anyone details.']:['Thanks for leaving names out.','Appreciate the heads-up.'];
  else lines=['Where can I see the latest update?','Thanks for linking the source.','I’ll check the Daily Palm before I head out.']
 }else if(topic==='sports'&&source.via==='desk'){
  lines=author?['I’m going off the sports desk’s story.','I linked the Daily Palm piece above.']:['Thanks for sharing the article.','I’ll keep an eye on GameDay.']
 }else if(topic==='sports'){
  lines=author?source.via==='team'?['I need a day to recover before watching the tape.','We’ll go over it in practice.']:['I’m going back to GameDay for the highlights.','I only caught the score. What did you think?']:source.via==='team'&&friend?['Proud of you for showing up.','How do you feel after that one?']:b.f.likes.includes('Sports')?['I want to see the whole game, not just the score.','Who was your player of the game?']:['Thanks for the score!','When’s the next game?']
 }else if(topic==='prices'){
  lines=author?['That was the listed price when I posted. Double-check before going.','It’s the shelf tag, before any personal discount.']:local?['I’m nearby. I can check the shelf.']:['Is that before rewards?','Adding it to the grocery list. Thanks!','How long is that price good for?']
 }else if(topic==='screen')lines=author?[friend?'Come over and we’ll watch it together?':'No spoilers, please.','It’s on Beacon. I haven’t rated it yet.']:friend?['Save it for movie night!','Wait for me before you start.']:['I’ll check out the trailer first.','Going on my watchlist.','Is it included or do I need Beacon+?'];
 else if(topic==='music')lines=author?['Look up the title on Soundwave.','I’m rooting for more local releases.']:b.f.likes.includes('Music')?['I’ve got space on my local playlist.','Local artists deserve more airplay.']:['How do I find it?','Saving this for the commute.'];
 else if(topic==='shows'&&t.board417)lines=['Is there a cover charge?','What time should we get there?','Is this open to everyone?'];
 else if(topic==='shows')lines=author?source.via==='stage'?['Yes, I was there for the set.','Hoping they book another one soon.']:['I’m going off the listing. Check After Hours for the time.']:friend?['Next time let’s make a night of it.']:['Do they post the lineup in advance?','Putting this venue on my list.'];
 else if(source?.fellow)lines=peer?['Same here. We should do that again.']:author?['Keeping the rest between us, but thanks.']:['Glad you got some time together.'];
 else if(t.board417){
  const near=inZone417(b,t),place=L[t.place];
  const store=topic==='ask'&&/price|cheap|cost|grocer|market|discount/.test(body)&&sites366().find(l=>place418(l.id)&&zone417(t)===district417(l)&&serviceOpen(l)&&l.retail357.feature&&stock(l.id,l.retail357.feature)>0);
  if(store){const k=store.retail357.feature;lines=['The price board showed '+ITEMS[k][0].toLowerCase()+' for '+money(publicPrice366(store,k))+' at '+store.n+'. I’d check stock first.']}
  else if(topic==='ask'&&/game|playing|kickoff|score|match/.test(body)){
   const id=leagueIds.find(id=>district417(L[id])===zone417(t)),f=id&&dayFixture(id);
   lines=!f?['Try GameDay. The listings have a map for each venue.']:gamePhase(f)==='final'?[f.names.join(' vs ')+': '+boxScore(f).score.join('–')+' final on GameDay.']:['GameDay lists '+f.names.join(' vs ')+' at '+usClock44(f.hour)+' today.']
  }else lines=topic==='ask'?(near?['I’m in the area. What time are you thinking?',place?'Is this about '+place.n+'?':'Can you narrow it down to a cross street?']:['I’m not in that neighborhood. Anyone nearby know?']):[near?'Appreciate the heads-up for the neighborhood.':'Thanks for posting this.']
 }else if(author)lines=friend?['Let’s talk about it when we catch up.','I’ll text you after my shift.']:['Thanks for chiming in!','Yeah, I was thinking the same thing.','Tell me more when we catch up.'];
 else if(t.photo)lines=friend?['You’ve got such a good eye for these.','Send me this one?']:['Great shot!','Love the framing.'];
 else if(/price|cheap|cost|grocer/.test(body))lines=['Did you check the price board on Blockline?','Is that with a discount?'];
 else if(/soccer|game|team|score|football|pitch|hoops/.test(body))lines=['Check GameDay for the schedule.','Which team are you backing?'];
 else if(/show|playlist|song|music/.test(body))lines=['Send me a link on Soundwave?','What kind of music?'];
 else if(/sad|rough|lost|hurt|awful|scared|help|alone/.test(body))lines=friend?['I’m here for you. Can I call?','I’ll check in privately.']:['Hope things get a little easier.'];
 else if(t.place&&L[t.place])lines=[local?'I’m near '+L[t.place].n+' too.':'Is '+L[t.place].n+' busy today?','How was '+L[t.place].n+'?'];
 else lines=friend?['How did it go? I want to hear all about it.',active?'Let’s get everyone together soon.':'Glad you’re doing well.','Let’s catch up soon.']:['Thanks for sharing!','I can relate to this.','This made my day.'];
 return choice417(t.id+':'+b.id+':'+friendWord+':'+t.replies.length,lines)
}
function notifyLater43(t,a,reply=false){
 const w=web43();if(!a||a===p||!safeAuthor43(a)||!allowed417(t,a)||w.pending.some(v=>v.by===a.id&&v.id===t.id&&v.to===p.id)||t.replies.some(v=>v.by===a.id&&v.at>=t.at&&t.by===p.id))return;
 const line=reply&&canReply417(t,a)?response417(t,a,true):'';
 if(!line&&t.by===a.id)return;
 w.pending.push({id:t.id,by:a.id,to:p.id,line,at:now()+rnd(.18,a.f.personality[1]>5?1.1:3.5)});w.pending=w.pending.slice(-36)
}
function react417(t,a,line,at){
 if(!allowed417(t,a)||line&&!canReply417(t,a))return false;
 if(line){t.replies.push({by:a.id,body:line,at});t.replies=t.replies.slice(-10)}
 else if(!t.likes.includes(a.id))t.likes.push(a.id);else return false;
 return true
}
function notices417(){
 const w=web43();return w.notices.filter(v=>v.to===p.id&&safeAuthor43(G.people[v.by])&&(!v.post||allowed417(w.posts.find(t=>t.id===v.post))))
}
const unread417=()=>notices417().filter(v=>!v.seen).length;
function loopClock43(){
 const w=web43(),last=Math.floor(now()*8);if(!p||last===w.last)return;w.last=last;
 w.posts=w.posts.filter(t=>!t.story||t.at+24>now());
 digest417();
 for(const v of w.pending){
  if(v.at>now()||!G.flags.socialEvents)continue;
  const t=w.posts.find(t=>t.id===v.id),a=G.people[v.by],b=G.people[v.to];
  if(!a?.f||!b?.f||!t||a.down||a.ward||a.ride||a.inCare||callerBusy(a)||detained(a)||G.house.includes(a.id)||!contact417(a,b)||!allowed417(t,b)||!allowed417(t,a))continue;
  // Do not send a claim of being nearby or an intimate answer after the
  // resident has left, lost access or changed relationships while waiting.
  if(v.line&&t.source417){v.line=response417(t,a,!v.organic,b);v.at=now()}
  if(!react417(t,a,v.line,v.at))continue;
  if(!v.organic){
   const reply=v.line?'replied: '+v.line:t.story?'liked your story':t.board417?'found your post helpful':'liked your post';
   w.notices.push({by:a.id,to:b.id,post:t.id,body:reply,at:v.at,seen:false});
   if(v.to===p.id&&friendsOf43(a)&&v.line){changeRel(a,1);changeNeed({social:2})}
  }
 }
 w.notices=w.notices.slice(-64);w.pending=w.pending.filter(v=>v.at>now()&&w.posts.some(t=>t.id===v.id));w.unread=unread417()
}