// Debug · social media. Loop and Blockline share one feed, so one page covers
// both. Every action goes through the feed's own rules: a like or a reply is
// only made by a resident who is allowed to see the post, and the notice is
// filed by the same function a real reaction uses. No follower count is
// invented; Listeners below is the existing artist record.
function likes466(t){
 let n=0;
 for(const a of people())if(a!==p&&!G.house.includes(a.id)&&open417(a)&&allowed417(t,a)&&react417(t,a,'',now())){notice420(t,a,p,false,now());n++}
 toast(n?n+' resident'+(n>1?'s':'')+' liked it':'Nobody else is allowed to see this post, or they already liked it.')
}
function hurry466(){
 const w=web43(),at=now();let n=0;
 for(const v of w.pending)if(v.at>at){v.at=at;n++}
 w.last=-1;loopClock43();
 toast(n?n+' waiting reaction'+(n>1?'s':'')+' due now · busy residents still answer later':'Nothing is waiting.')
}
function sweep466(){
 const w=web43(),pins=new Set(Object.values(social417().profiles).flatMap(a=>a.saved));
 const gone=new Set(w.posts.filter(t=>t.id[0]==='e'&&!pins.has(t.id)).map(t=>t.id));
 w.posts=w.posts.filter(t=>!gone.has(t.id));w.pending=w.pending.filter(v=>!gone.has(v.id));w.notices=w.notices.filter(v=>!gone.has(v.post));
 toast(gone.size?gone.size+' resident posts cleared · saved posts kept':'No resident posts to clear.')
}
function social466(o,{quick}){
 const w=web43(),me=p.id,mine=w.posts.filter(t=>t.by===me&&!t.story),latest=mine.at(-1),acct=account417(),list=follow43();
 const unseen=w.notices.filter(v=>v.to===me&&!v.seen).length,auto=w.posts.filter(t=>t.id[0]==='e').length,waiting=w.pending.filter(v=>v.at>now()).length;
 const cast=people().filter(a=>a!==p&&!guarded(a)&&safeAuthor43(a));
 let h=group371('Feed',`${w.posts.length} posts · ${mine.length} by ${esc(shortName(p))} · ${auto} from residents · ${w.pending.length} reactions queued (${waiting} not yet due) · ${unseen} unread notices.`+(G.flags.socialEvents?'':' Social events are off under World, so residents are not posting or reacting.'),
  action371(quick('Run the city digest',()=>{social417().last='';digest417()},'file',!ready417()),quick('Deliver waiting reactions',hurry466,'clock',!w.pending.length||!G.flags.socialEvents),quick('Clear resident posts',sweep466,'close',!auto))+
  toggle('Residents post and react',!!G.flags.socialEvents,v=>{G.flags.socialEvents=v;saveTimer=39;redraw(true)}));
 h+=group371('My latest post',latest?`“${esc(latest.body.slice(0,90)||'Photo')}${latest.body.length>90?'…':''}” · ${latest.friends?'Friends only':'Public'} · ${latest.likes.length} likes · ${latest.replies.length} replies.`:'This resident has not posted yet. Write one in Loop first.',
  latest?action371(quick('Likes from everyone allowed',()=>likes466(latest),'heart'),quick('Clear its reactions',()=>{latest.likes=[];latest.replies=[];w.notices=w.notices.filter(v=>v.post!==latest.id);w.pending=w.pending.filter(v=>v.id!==latest.id)},'close',!latest.likes.length&&!latest.replies.length)):'');
 h+=group371('Following & notices',`Following ${list.length} of ${cast.length} accounts (48 at most) · ${acct.saved.length} saved · ${acct.hidden.length} hidden.`,
  action371(quick('Follow everyone',()=>{for(const a of cast)if(list.length<48&&!list.includes(a.id))list.push(a.id)},'plus',list.length>=Math.min(48,cast.length)),quick('Unfollow all',()=>{list.length=0},'close',!list.length),quick('Mark notices read',()=>{for(const v of w.notices)if(v.to===me)v.seen=true},'check',!unseen),quick('Show hidden posts again',()=>{acct.hidden=[]},'eye',!acct.hidden.length),quick('Forget viewed',()=>{acct.viewed=[]},'clock',!acct.viewed.length)));
 const a=artist49();
 h+=group371('Audience','Listeners belong to the artist career in Studio. Reputation is the city-wide standing other systems read.',pack371(a,[['fans','Listeners',1e6]])+pack371(G,[['rep','Reputation',100,-100]]));
 return h
}
