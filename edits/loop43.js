// Public posts have an address and simulated creation time. Replies are
// delivered by the same clock as visits, so waiting never rolls a new feed.
function follow43(id=p.id){return web43().follow[id]??=[]}
function quiet43(){return web43().quiet[p.id]??=[]}
const handle43=a=>'@'+a.f.name.toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,19)+(a===p?'':a.id.slice(-1));
const safeAuthor43=a=>a?.f&&!a.dead&&(a===p||(!silenced(a)&&!a.noContact&&!relation(a.id).muted&&!(relation(a.id).giveSpace>now())&&!quiet43().includes(a.id)));
const friendsOf43=(a,id=p.id)=>!!a&&a.id!==id&&relation(a.id,id).met&&relation(a.id,id).trust>=12;
const since43=t=>{const h=Math.max(0,now()-t);return h<.02?'now':h<1?Math.max(1,Math.floor(h*60))+'m':h<24?Math.floor(h)+'h':Math.floor(h/24)+'d'};
function loopClock43(){
 const w=web43(),last=Math.floor(now()*8);if(!p||last===w.last)return;w.last=last;
 w.posts=w.posts.filter(t=>!t.story||t.at+24>now());
 for(const v of w.pending){
  if(v.at>now())continue;
  const t=w.posts.find(t=>t.id===v.id),a=G.people[v.by];if(!t||!a||!G.people[v.to]||a.dead||a.noContact||a.ward||detained(a)||!safeAuthor43(a)||v.to!==p.id||!G.flags.socialEvents)continue;
  if(v.line){t.replies.push({by:a.id,body:v.line,at:v.at});t.replies=t.replies.slice(-10)}else if(!t.likes.includes(a.id))t.likes.push(a.id);
  const reply=v.line?'replied: '+v.line:t.story?'liked your story':'liked your post';
  w.notices.push({by:a.id,body:reply,at:v.at});w.unread=Math.min(99,w.unread+1);
  if(friendsOf43(a)&&v.line){changeRel(a,1);changeNeed({social:2})}
 }
 w.notices=w.notices.slice(-20);w.pending=w.pending.filter(v=>v.at>now()&&w.posts.some(t=>t.id===v.id))
}
function localPost43(a,i,t){
 const w=web43(),r=rng((G.seed+Math.imul(i+51,8931009)+a.f.name.charCodeAt(0)*211)>>>0);r();
 const like=pickSeed(r,a.f.likes.length?a.f.likes:['Music','Food','Sports']),d=DEF[a.id];
 const interests={Sports:['stadium','Is anyone going to the home game? I’ve got an extra seat. 🏈'],Music:['liveHall','Still humming that encore. Who else stayed until the lights came on?'],Dance:['club','Trying a new routine tonight. I keep missing the last turn.'],Art:['backlot','Scouting locations for a little film I want to shoot on Saturday.'],Cars:['quayCourse','Clean run today. Doing it again next weekend if the weather holds.'],Cooking:['diner','I need that pancake recipe. Anyone know the secret?'],Games:['arcade','New high score! Bet I can’t do it again.'],Books:['library','Finished the last chapter on my lunch break. No spoilers here.'],Wellness:['aquatics','Taking it easy this week. Just a couple of lengths.']};
 const other=[['pier','The gulls stole half my fries. I still love this place.'],['park','Picnic at the park this weekend? I’ll bring the lemonade.'],['cafe','One iced coffee and I can finally face the inbox.'],['boathouse','My favorite way to spend a day off. Who wants to join next time?'],['sundown','Best seats at the drive-in? I vote front row on the lawn.'],['boardCourt','That last rally was wild. I wish I’d filmed it.']];
 const pair=d?.student&&enrolled()&&r()<.38?pickSeed(r,[['commons','Study group before class. I saved a table by the window.'],['unionHall43','First week in the new building and I still take the wrong stairs.'],['stadium','Anyone bringing a cooler to the tailgate?']]):r()<.6&&interests[like]?interests[like]:pickSeed(r,other);
 const otherPeople=people().filter(b=>b!==a&&b!==p&&safeAuthor43(b)&&DEF[b.id]);const peer=otherPeople.length?pickSeed(r,otherPeople):null;
 const v={by:a.id,at:t,id:'n'+i,place:pair[0],body:pair[1],story:i%4===1,likes:[],replies:[]};
 if(peer&&r()<.6)v.likes.push(peer.id);if(peer&&r()<.35&&t+.24<now())v.replies.push({by:peer.id,at:t+.24,body:pickSeed(r,['We should catch up soon!','I was there yesterday.','Wait, how did I miss this?','I’ll text you after my shift.'])});return v
}
function feed43(){
 const list=web43().posts.slice(),members=people().filter(a=>!!DEF[a.id]&&!G.house.includes(a.id)&&!guarded(a));if(!members.length)return list;
 for(let i=Math.floor(now()*.78);i>=Math.max(-18,Math.floor(now()*.78)-26);i--){
  const a=members[mod(i*5+Math.floor(i/5)+G.seed,members.length)];if(list.some(t=>t.id==='n'+i)||!safeAuthor43(a))continue;
  const t=localPost43(a,i,i/.78);if(!t.story||t.at+24>now())list.push(t)
 }
 return list.filter(t=>safeAuthor43(G.people[t.by])&&(t.by===p.id||!t.friends||friendsOf43(G.people[t.by]))).sort((a,b)=>b.at-a.at)
}
function keepPost43(t){const w=web43();if(!w.posts.includes(t)){w.posts.push(t);if(w.posts.length>38)w.posts.shift()}saveTimer=38}
function notifyLater43(t,a,reply=false){
 const w=web43();if(!a||a===p||!safeAuthor43(a)||w.pending.some(v=>v.by===a.id&&v.id===t.id)||t.replies.some(v=>v.by===a.id&&v.at>=t.at&&t.by===p.id))return;
 const loc=L[t.place]?.n||'town',r=relation(a.id),friend=r.met&&r.trust>=12,active=a.f.personality[1]>5;
 const lines=t.by!==p.id?['Thanks for chiming in!','Yeah, I was thinking the same thing.','Tell me more when we catch up.']:friend?['How did it go? I want to hear all about it.',active?'Let’s get everyone together soon.':'Glad you’re doing well.','I still remember our last time out.']:['Thanks for sharing!',t.photo?'Great shot!':'I can relate to this.',t.place?'I love '+loc+'.':'This made my day.'];
 w.pending.push({id:t.id,by:a.id,to:p.id,line:reply?pick(lines):'',at:now()+rnd(.18,active?1.1:3.5)});w.pending=w.pending.slice(-36)
}
function publish43(o){
 const w=web43(),body=$('loopBody43')?.value.trim().slice(0,200)||'';
 if(!body&&!o.photo&&!o.share)return toast('Write something or add a photo.');
 if(w.posts.some(t=>t.by===p.id&&now()-t.at<.075))return toast('Give it a few city minutes before posting again.');
 const t={id:'p'+(++w.serial),by:p.id,body,at:now(),place:o.place||'',photo:o.photo||'',story:!!o.story,friends:!!o.friends,share:o.share||'',likes:[],replies:[]};
 keepPost43(t);const cast=people().filter(a=>a!==p&&safeAuthor43(a)&&!guarded(a)&&(!t.friends||friendsOf43(a))&&!unavailable(a)).sort((a,b)=>relation(b.id).trust-relation(a.id).trust);
 if(G.flags.socialEvents){if(cast[0])notifyLater43(t,cast[0],true);for(const a of cast.slice(1,8))if(Math.random()<.32+.045*w.credits)notifyLater43(t,a,Math.random()<.23)}
 if(G.cool['loop_'+p.id]!==G.day){G.cool['loop_'+p.id]=G.day;skill('social',.09);changeNeed({fun:3})}
 replace('loop',{pc:o.pc});toast(t.story?'Story shared for 24 hours':'Posted to Loop')
}
function face43(a){const initials=a.f.name.split(' ').filter(Boolean).map(v=>v[0]).join('').slice(0,2);return `<i class="face43" style="--avatar:${isColor(a.f.pal.shirt)?a.f.pal.shirt:'#44648e'}">${esc(initials)}</i>`}
function loopFollow43(a){if(a===p)return '';const on=follow43().includes(a.id);return btn(on?'Following':'Follow',()=>mark43(follow43(),a.id,48),'small '+(on?'':'selected'))}
function loopAuthor43(a,pc){return `<button class="author43" ${action(()=>show('loopProfile',{id:a.id,pc}))}>${face43(a)}<span><b>${esc(a.f.name)}</b><small>${esc(handle43(a))}</small></span></button>`}
function loopCard43(t,pc,details=false){
 const a=G.people[t.by],me=a===p,loc=L[t.place],photo=t.photo&&net36().album.find(v=>v.caption===t.photo),liked=t.likes.includes(p.id),story=t.story;
 let b=`<article class="post43"><header>${loopAuthor43(a,pc)}<small>${since43(t.at)}</small>${loopFollow43(a)}</header>`;
 b+=(story?tag('Story · '+Math.ceil(24+t.at-now())+'h','purple'):'')+(t.friends?tag('Friends','good'):'')+`<p>${esc(t.body)}</p>`;
 if(t.share)b+=`<blockquote>${esc(t.share)}</blockquote>`;
 if(photo)b+=`<img class="postpicture43" src="${photo.photo}" alt="${esc(t.photo)}">`;
 if(loc&&publicStop(loc))b+=`<button class="geotag43" ${action(()=>openMap(loc.id))}>${ic('pin',13)} ${esc(loc.n)}</button>`;
 b+=`<div class="posttools43">${btn((liked?'Liked':'Like')+' '+t.likes.length,()=>{keepPost43(t);if(liked)t.likes.splice(t.likes.indexOf(p.id),1);else t.likes.push(p.id);redraw(true)},'small '+(liked?'loved43':''),false,'heart')}`;
 if(!details)b+=btn('Reply '+t.replies.length,()=>show('thread43',{post:t,pc}),'small',false,'chat');
 if(me)b+=btn('Delete',()=>confirmBox('Delete post?','This also removes replies.',()=>{const w=web43();w.posts=w.posts.filter(v=>v!==t);w.pending=w.pending.filter(v=>v.id!==t.id);back();if(current()?.id==='thread43')back();saveTimer=39},'Delete'),'small');
 else if(!t.friends&&!story)b+=btn('Repost',()=>show('post43',{share:handle43(a)+' · '+t.body.slice(0,74),pc}),'small',false,'right');
 b+='</div>';
 for(const c of t.replies.slice(details?0:-1)){const m=G.people[c.by];if(safeAuthor43(m))b+=`<div class="reply43"><b>${esc(shortName(m))}</b> ${esc(c.body)} <small>${since43(c.at)}</small></div>`}
 return b+'</article>'
}
V.loop=o=>{
 const w=web43(),tab=o.tab||'feed',posts=feed43();let b=`<div class="loop43"><div class="loopbar43"><strong>loop<span>.</span></strong>${btn('Create post',()=>show('post43',{pc:o.pc}),'small primary',false,'chat')}</div>`;
 b+=tabs({feed:'For you',friends:'Following',news:'Activity'+(w.unread?' '+w.unread:''),people:'People'},tab,k=>{o.tab=k;if(k==='news')w.unread=0;redraw()});
 if(tab==='news')b+=w.notices.slice().reverse().map(n=>safeAuthor43(G.people[n.by])?tile('heart',esc(G.people[n.by].f.name),esc(n.body)+' · '+since43(n.at),()=>show('loopProfile',{id:n.by,pc:o.pc})): '').join('')||'<p>Replies and reactions arrive as city time passes.</p>';
 else if(tab==='people')b+=`<div class="stack">${people().filter(a=>safeAuthor43(a)&&!guarded(a)).sort((a,b)=>Number(!follow43().includes(a.id))-Number(!follow43().includes(b.id))).map(a=>`<div class="person43">${loopAuthor43(a,o.pc)}${loopFollow43(a)}</div>`).join('')}</div>`;
 else{
  const list=posts.filter(t=>tab==='feed'||follow43().includes(t.by)||t.by===p.id),stories=list.filter(t=>t.story);
  b+=`<div class="stories43"><button ${action(()=>show('post43',{pc:o.pc,story:true}))}><i>+</i>Story</button>${stories.map(t=>`<button ${action(()=>show('thread43',{post:t,pc:o.pc}))}>${face43(G.people[t.by])}${esc(shortName(G.people[t.by]))}</button>`).join('')}</div>`;
  b+=`<div class="posts43">${list.filter(t=>!t.story).slice(0,o.more?32:10).map(t=>loopCard43(t,o.pc)).join('')||'<p>Follow someone in People to see their posts here.</p>'}</div>`;
  if(!o.more&&list.filter(t=>!t.story).length>10)b+=btn('Earlier posts',()=>{o.more=true;redraw(true)},'fill')
 }
 return panel('Loop','Palmera · Simulated residents only',b+'</div>',btn('Back',back)+btn('My profile',()=>show('loopProfile',{id:p.id,pc:o.pc}),'grow',false,'user')+btn('Inbox',()=>show('messages'),'grow',false,'mail'),o.pc?'desktop43 loop-page43':'narrow loop-page43','chat')
};
V.loopProfile=o=>{
 const a=G.people[o.id],me=a===p,w=web43();if(!safeAuthor43(a))return panel('Unavailable','','<p>This account is not available.</p>',btn('Back',back));
 const posts=feed43().filter(t=>t.by===o.id),bio=w.names[a.id]||DEF[a.id]?.role||'Living in Palmera';
 let b=`<div class="profile43">${face43(a)}<h2>${esc(a.f.name)}</h2><p>${esc(handle43(a))} · ${esc(bio)}</p>${loopFollow43(a)}</div>`;
 if(me){const fans=new Set(posts.flatMap(t=>[...t.likes,...t.replies.map(c=>c.by)]).filter(id=>id!==p.id));b+=`<div class="stats">${stat('Following',follow43().length)}${stat('Engaged',fans.size)}${stat('Credits',w.credits)}</div>`+input('Bio',w.names[p.id]||'',v=>{w.names[p.id]=v.trim();saveTimer=39},96)+btn('Update profile',()=>{redraw(true);toast('Profile saved')},'fill small');
 if(quiet43().length)b+='<h3>Muted</h3>'+quiet43().filter(id=>G.people[id]).map(id=>btn('Unmute '+esc(G.people[id].f.name),()=>mark43(quiet43(),id),'small')).join('')
 }else{b+='<div class="actions">'+(canSend(a)?btn('Message',()=>show('contact',{id:a.id}),'grow',false,'chat'):'')+btn('Mute account',()=>{quiet43().push(a.id);follow43().splice(0,follow43().length,...follow43().filter(id=>id!==a.id));back()},'grow')+'</div>'}
 b+='<h3>Recent posts</h3>'+posts.map(t=>loopCard43(t,o.pc)).join('');return panel('Profile','Loop',b,btn('Back',back),'narrow','user')
};
V.post43=o=>{
 const photos=net36().album,loc=L[p.lot]||nearestPlace(13),here=loc&&!loc.private&&publicStop(loc);
 const keep=()=>{o.body=$('loopBody43').value};
 let b=loopAuthor43(p,o.pc)+`<textarea class="compose43" id="loopBody43" aria-label="Post text" maxlength="200" rows="4" placeholder="What's happening in Palmera?">${esc(o.body||'')}</textarea>`;
 if(o.share)b+=`<blockquote>${esc(o.share)}</blockquote>`;
 b+=toggle('Story · expires in 24 hours',!!o.story,v=>o.story=v)+toggle('Friends only · met and 12+ trust',!!o.friends,v=>o.friends=v);
 if(here)b+=toggle('Tag '+esc(loc.n),!!o.place,v=>o.place=v?loc.id:'');
 if(photos.length)b+='<h3>Attach from Camera</h3><div class="attach43">'+photos.map(t=>`<button aria-label="${esc(t.caption)}" aria-pressed="${o.photo===t.caption}" ${action(()=>{keep();o.photo=o.photo===t.caption?'':t.caption;redraw(true)})}><img src="${t.photo}" alt=""></button>`).join('')+'</div>';
 b+='<p>Only in your saved city. Deleting a picture from Camera also removes it from your posts.</p>';
 return panel('New post','Loop',b,btn('Cancel',back)+btn('Share',()=>publish43(o),'grow primary'),'narrow','chat')
};
V.thread43=o=>{
 const t=o.post,a=G.people[t.by];if(!safeAuthor43(a))return panel('Unavailable','','',btn('Back',back));
 return panel('Conversation','Loop',loopCard43(t,o.pc,true)+'<textarea class="compose43" id="reply43" aria-label="Reply text" rows="2" maxlength="160" placeholder="Write a reply…"></textarea>',btn('Back',back)+btn('Reply',()=>{const body=$('reply43').value.trim();if(!body)return toast('Write a reply first.');t.replies.push({at:now(),by:p.id,body});t.replies=t.replies.slice(-10);keepPost43(t);if(G.flags.socialEvents&&G.cool['reply_'+a.id]!==G.day){notifyLater43(t,a,true);G.cool['reply_'+a.id]=G.day}redraw(true)},'primary grow'),'narrow','chat')
};
