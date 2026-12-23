// Loop, Blockline and Rover share one set of post IDs. A removed original,
// expired story or account that has gone private cannot live on as a share.
function lookup418(id){return web43().posts.find(t=>t.id===id)}
const public418=t=>!!t&&!t.friends&&!t.story&&!t.source417?.fellow&&allowed417(t)&&safeAuthor43(G.people[t.by]);
function place418(id){const l=own(L,id)&&L[id];return l&&!l.private&&publicStop(l)&&!['home','clinic','station','county'].includes(id)?l:null}
const unavailable418=()=>panel('Post unavailable','',`<p>It may have expired, been removed or changed audience.</p>`,btn('Back',back),'narrow','chat');
function tap418(label,fn,cls='',icon='',title='',active=null,off=false){
 return `<button type="button" class="${cls}" ${action(fn)} ${off?'disabled':''} ${title?`title="${esc(title)}" aria-label="${esc(title)}"`:''} ${active==null?'':`aria-pressed="${!!active}"`}>${icon?glyph305(icon,19):''}${label}</button>`
}
const face43=a=>face305(a);
function loopFollow43(a){
 if(a===p)return '';
 const on=follow43().includes(a.id);return tap418(on?'Following':'Follow',()=>mark43(follow43(),a.id,48),'follow418','','',on)
}
function person418(a,pc,sub=''){
 return tap418(face43(a)+`<span><b>${esc(a.f.name)}</b><small>${esc(sub||handle43(a))}</small></span>`,()=>show('loopProfile',{id:a.id,pc}),'by418')
}
function frame418(o,title,body,foot='',tools='',board=false){
 const u=client305(o),issue=power305(u);if(issue)return issue;
 if(u.pc&&link230(u)==='Offline'){
  title=board?'Blockline':'Loop';body=empty418('Computer offline','Connect to refresh the feed or send a reply.','signal')+tap418('Check connection',()=>redraw(),'primary418')+tap418('Computer settings',()=>show('system83',{pc:true}),'soft418');tools=foot=''
 }
 return frame305(u,(board?'block419 ':'')+'loop418 form317',bar317(u,title,tools)+`<div class="scroll305"><div class="paper418">${body}</div></div>`+foot)
}
function empty418(title,sub,icon='chat'){return `<div class="empty418">${glyph305(icon,27)}<b>${esc(title)}</b><small>${esc(sub)}</small></div>`}
function switch418(o,key){if(o.tab===key){const el=$('panel').querySelector('.scroll305');if(el)el.scrollTop=0;return}Object.assign(o,{tab:key,offset317:0,more418:0,tools418:'',query418:'',topic418:''});redraw()}
function nav418(o,items){
 return '<nav class="bottom418">'+items.map(([key,label,icon,fn,count])=>tap418(`<span>${label}</span>${count?`<i>${count}</i>`:''}`,fn||(()=>switch418(o,key)),key==='create'?'new418':'',icon,key==='create'?'Create post':label,key!=='create'&&key===o.tab)).join('')+'</nav>'
}
function tabs418(items,key,go){return '<div class="tabs418">'+Object.entries(items).map(([id,label])=>tap418(label,()=>go(id),'','','',key===id)).join('')+'</div>'}
function saved418(t){
 const a=account417().saved;keepPost43(t);mark43(a,t.id,48);toast(a.includes(t.id)?'Post saved':'Removed from saved posts')
}
function peek418(t,pc,board=false){
 if(!allowed417(t))return toast('This post is no longer available.');
 if(t.story){const a=account417();a.viewed=[t.id,...a.viewed.filter(id=>id!==t.id)].slice(0,48);saveTimer=38}
 show('thread43',{post:t,pc,board417:board||t.board417})
}
function remove418(t){confirmBox('Delete post?','The conversation will be removed from both apps.',()=>{
 const w=web43();w.posts=w.posts.filter(v=>v.id!==t.id);w.pending=w.pending.filter(v=>v.id!==t.id);w.notices=w.notices.filter(n=>n.post!==t.id);
 back();if(current()?.id==='thread43')back();saveTimer=39
},'Delete')}
function source418(t,pc){
 const s=t.source417;if(!s||t.friends||s.via==='neighbor')return '';
 const loc=place418(t.place),day=s.day||dayOf417(t.at),time=short227(day)+' · '+usClock44(s.when??t.at);
 let open=()=>visitNet43('local',pc),deck=bylines417[s.via]||'Palmera',theme='news',art='',line=s.line||'',title=s.headline;
 if(s.via==='air'&&s.key?.startsWith('n')&&available189(s.key)){
  const f=episode69(s.key);theme='poster';art=`<span class="art418" style="background:${f.d[4]}">${print69(f)}</span>`;
  line=s.line+(f.premium?' · Beacon+':'');open=()=>show('program43',{key:s.key,device:pc?'pc':'phone',pc})
 }else if(s.via==='tag'&&loc){
  theme='price';deck='Blockline · '+loc.n;title=s.headline;line=esc(time);
  art=`<em>${esc(s.line)}</em><svg viewBox="0 0 80 70" aria-hidden="true"><path d="M10 10h60v18H10z" fill="#ffd28a"/><path d="M18 33h44v32H18z" fill="#d69760"/><path d="M21 38h15v27H21zm19 0h19v16H40z" fill="#174d4e"/><path d="M10 13h60l7 17H3Z" fill="#fff2c8"/><path d="M10 13h8l-5 17H3zm17 0h9l-1 17H24zm17 0h9l3 17H45zm18 0h8l7 17H67z" fill="#f47d4d"/><path d="M8 65h66" stroke="#eef5db" stroke-width="3"/></svg>`;
  open=()=>openBoard419(pc,{tab:'prices',item419:s.key,focus419:loc.id})
 }else if((s.via==='final'||s.via==='team')&&own(leagueDefs,s.key)){
  theme='result';deck=(s.via==='team'?'Team':'GameDay')+' · '+leagueDefs[s.key].name+' · '+short227(day);line='Final';art=`<em>${esc(s.line)}</em>`;
  open=()=>pc||appOn('GameDay')?show('gameDay',{id:s.key,pc,page:day===G.day&&s.via==='final'?'today':'results',hand369:!pc}):visitNet43('game',pc)
 }else if(s.via==='radio'){
  theme='show';art=ic('music',32);open=()=>netLink43('music',pc)
 }else if(s.via==='bill'||s.via==='stage'){
  theme='show';art=ic('calendar',30);open=()=>s.via==='stage'&&loc?openMap(loc.id):visitNet43('life',pc)
 }else{deck='The Daily Palm · '+time;art=ic('file',25)}
 return tap418(`${art}<span><small>${esc(deck)}</small><b>${esc(title)}</b><span>${esc(line)}</span></span>`+glyph305('right',14),open,'src418 '+theme+'418','',deck+' · '+title)
}
function original418(t,pc){
 if(!t.share)return '';
 if(!t.ref417)return `<blockquote>${esc(t.share)}</blockquote>`;
 const ref=lookup418(t.ref417);
 return public418(ref)?tap418(`<b>${esc(handle43(G.people[ref.by]))}</b> ${esc(ref.body||ref.photo||ref.share)}`,()=>peek418(ref,pc),'quote418'):'<blockquote>Original post unavailable</blockquote>'
}
function loopCard43(t,pc=false,details=false,board=false){
 if(!allowed417(t))return '';
 const a=G.people[t.by],me=a===p,loc=place418(t.place),s=t.source417,photo=t.photo&&net36().album.find(v=>v.caption===t.photo),liked=t.likes.includes(p.id),saved=account417().saved.includes(t.id),o=current().arg;
 const replies=t.replies.filter(r=>safeAuthor43(G.people[r.by])),id=t.id,expand=o.tools418===id,life=t.story?Math.ceil(t.at+24-now())+'h left':'',audience=t.friends?'Friends only':s?.via==='saw'?'Eyewitness':s?.via==='stage'?'At the show':s?.via==='team'?'Team member':t.board417?topics417[s?.topic]||'Neighbor':'';
 const line=[board&&s?.area||handle43(a),since43(t.at),life].filter(Boolean).join(' · ');
 let b=`<article class="item418${t.story?' story418':''}"><header>${person418(a,pc,line)}${board?'':loopFollow43(a)}${tap418('',()=>{o.tools418=expand?'':id;redraw(true)},'more418','dot','Post options',expand)}</header>`;
 if(expand){
  const hide=()=>{account417().hidden.unshift(id);account417().hidden.length=Math.min(account417().hidden.length,48);saveTimer=38;o.tools418='';if(details)back();else redraw(true);toast('Hidden · Undo in My profile')};
  const mute=()=>mute418(a);
  b+='<div class="opts418">'+(me?tap418('Delete',()=>remove418(t),'danger418'):tap418('Hide post',hide)+tap418('Mute '+esc(shortName(a)),mute))+(public418(t)?tap418('Send to…',()=>{keepPost43(t);show('share418',{id:t.id,pc})}):'')+'</div>'
 }
 if(audience)b+=`<strong class="label418">${esc(audience)}</strong>`;
 if(t.body)b+=`<p>${esc(t.body)}</p>`;
 b+=original418(t,pc);
 if(photo)b+=`<img alt="${esc(t.photo)}" src="${photo.photo}">`;
 b+=source418(t,pc);
 if(loc)b+=tap418(esc(loc.n),()=>openMap(loc.id),'map418','pin');
 const like=()=>{keepPost43(t);if(liked)t.likes.splice(t.likes.indexOf(p.id),1);else t.likes.push(p.id);redraw(true)};
 const reactions=t.likes.filter(k=>safeAuthor43(G.people[k])).length;
 b+='<div class="actions418">'+tap418((board?'Helpful ':'')+reactions,like,'like418',board?'check':'heart',(board?'Helpful':liked?'Liked':'Like')+' '+reactions,liked);
 if(!details)b+=tap418(''+replies.length,()=>peek418(t,pc,board),'','chat','Reply '+replies.length);
 if(public418(t)){
  if(!me&&!board)b+=tap418('',()=>{keepPost43(t);show('post43',{ref417:t.id,share:'Repost',pc})},'','swap','Repost');
  b+=tap418('',()=>{keepPost43(t);show('share418',{id:t.id,pc})},'','send','Share in Messages')
 }
 if(!t.story)b+=tap418('',()=>saved418(t),'keep418','book',saved?'Unsave post':'Save post',saved);
 b+='</div>';
 if(details&&t.limit417&&t.limit417!=='all')b+=`<small>${t.limit417==='off'?'Replies turned off':'Only friends can reply'}</small>`;
 if(!details&&replies.length){const r=replies.at(-1);b+=tap418(`<b>${esc(shortName(G.people[r.by]))}</b> ${esc(r.body)}`,()=>peek418(t,pc,board),'snippet418')}
 if(details)for(const r of replies){const who=G.people[r.by];b+=`<div class="reply418">${tap418(face43(who),()=>show('loopProfile',{pc,id:r.by}))}<span><b>${esc(who.f.name)}</b> <small>${since43(r.at)}</small><p>${esc(r.body)}</p></span></div>`}
 return b+'</article>'
}
function mute418(a){
 if(!a||a===p)return;
 if(!quiet43().includes(a.id))quiet43().unshift(a.id);
 const follows=follow43(),idx=follows.indexOf(a.id);if(idx>=0)follows.splice(idx,1);
 saveTimer=38;if(['thread43','loopProfile'].includes(current()?.id))back();else redraw(true);toast('Account muted · Unmute in My profile')
}
function cards418(o,list,board=false){
 const page=12+(o.more418||0);
 return list.slice(0,page).map(t=>loopCard43(t,o.pc,false,board)).join('')+(list.length>page?tap418('Earlier posts',()=>{o.more418=page;redraw(true)},'end418'):'')
}
function tray418(o,list){
 const first=tap418(`<span>${face43(p)}<i>+</i></span><small>Your story</small>`,()=>show('post43',{pc:o.pc,story:true}),'add418','','Create story');
 const items=list.filter(t=>t.story).map(t=>tap418(`<span>${face43(G.people[t.by])}</span><small>${esc(shortName(G.people[t.by]))}</small>`,()=>peek418(t,o.pc),account417().viewed.includes(t.id)?'seen418':'','','Story · '+esc(G.people[t.by].f.name)));
 return '<div class="tray418">'+first+items.join('')+'</div>'
}
function subjects418(o,list,board=false){
 const ids=[...new Set(list.map(t=>t.source417?.topic).filter(Boolean))];if(!ids.length)return '';
 return '<div class="topics418">'+[['','All'],...ids.map(k=>[k,board&&k==='prices'?'Price posts':topics417[k]])].map(([id,l])=>tap418(l,()=>{o.topic418=id;o.more418=0;o.offset317=0;redraw()},'','','',(o.topic418||'')===id)).join('')+'</div>'
}
const query418=(o,title)=>`<label class="query418">${ic('search',17)}<input id="find418" type="search" maxlength="60" aria-label="${title}" placeholder="${title}" value="${esc(o.query418||'')}" autocomplete="off"></label>`;
function directory418(o,posts){
 const term=foldText(o.query418||''),matches=a=>foldText(a.f.name+' '+handle43(a)+' '+(web43().names[a.id]||'')).includes(term);
 const cast=people().filter(a=>a!==p&&!guarded(a)&&safeAuthor43(a)&&matches(a)).sort((a,b)=>Number(!follow43().includes(a.id))-Number(!follow43().includes(b.id))||Number(friendsOf43(b))-Number(friendsOf43(a))||a.f.name.localeCompare(b.f.name));
 const found=term?posts.filter(t=>!t.story&&foldText([t.body,t.source417?.headline,t.source417?.area,topics417[t.source417?.topic],handle43(G.people[t.by])].filter(Boolean).join(' ')).includes(term)):[];
 return query418(o,'Search people and posts')+(cast.length?'<h3>People</h3>'+cast.map(a=>`<div class="person418">${person418(a,o.pc)}${loopFollow43(a)}</div>`).join(''):'')+(found.length?'<h3>Posts</h3>'+cards418(o,found):'')+(!cast.length&&!found.length?empty418('No results','Try a name, neighborhood or a different phrase.','search'):'')
}
function activity418(o){
 const n=notices417(),html=n.slice().reverse().map(v=>{
  const a=G.people[v.by],t=lookup418(v.post);const text=esc(t?.body||t?.photo||'');
  return tap418(face43(a)+`<span><b>${esc(a.f.name)}</b> ${esc(v.body)} <small>${since43(v.at)}</small>${text?`<q>${text}</q>`:''}</span>`,()=>t?peek418(t,o.pc):show('loopProfile',{id:v.by,pc:o.pc}),v.seen?'notice418':'notice418 fresh418')
 }).join('');
 if(n.some(v=>!v.seen)){for(const v of n)v.seen=true;web43().unread=0;saveTimer=38}
 return html||empty418('Nothing here yet','When a resident likes your post or replies, you’ll see it here.','heart')
}
function side418(o,list){
 const stories=list.filter(t=>!t.story&&!t.friends&&t.source417?.headline).slice(0,4);
 return `<aside><h3>Around town</h3>${stories.map(t=>tap418(`<small>${esc(bylines417[t.source417.via])}</small><b>${esc(t.source417.headline)}</b>`,()=>peek418(t,o.pc))).join('')}${tap418('Blockline',()=>openBoard419(o.pc),'','home')}${tap418('The Daily Palm',()=>visitNet43('local',o.pc),'','file')}</aside>`
}
V.loop=o=>{
 o.pc=client305(o).pc;const tab=o.tab??='feed',list=feed43(),saved=account417().saved,unread=unread417(),pc=o.pc;
 let title='<em class="word418">loop<span>.</span></em>',body='';
 const foot=nav418(o,[['feed','Home','home'],['people','Search','search'],['create','Post','plus',()=>show('post43',{pc})],['news','Activity','heart',null,tab==='news'?0:unread],['me','Profile','user',()=>show('loopProfile',{id:p.id,pc})]]);
 const keys=key305('book','Saved posts',()=>switch418(o,tab==='saved'?'feed':'saved'),tab==='saved'?'on418':'')+key305('send','Inbox',()=>show('messages',{pc}));
 if(tab==='news'){title='Activity';body=activity418(o)}
 else if(tab==='saved'){title='Saved posts';const savedList=feed43(true);body=cards418(o,saved.map(id=>savedList.find(t=>t.id===id)).filter(Boolean))||empty418('Save something for later','Only you can see this collection.','book')}
 else if(tab==='people'){title='Explore';body=directory418(o,list)}
 else{
  const visible=tab==='friends'?list.filter(t=>follow43().includes(t.by)||t.by===p.id):tab==='city'?list.filter(t=>t.source417&&!t.friends):list;
  body=tabs418({feed:'For you',friends:'Following',city:'City buzz'},tab,k=>switch418(o,k));
  body+=tab==='city'?subjects418(o,visible):tray418(o,visible);
  const posts=visible.filter(t=>!t.story&&(!o.topic418||t.source417?.topic===o.topic418));
  if(tab==='feed')posts.sort((a,b)=>b.at+(b.source417?2:0)+(b.by===p.id?4:0)-(a.at+(a.source417?2:0)+(a.by===p.id?4:0)));
  body+=cards418(o,posts)||empty418(tab==='friends'?'No posts from your circle':'No updates yet',tab==='friends'?'Find residents in Search and follow them to fill this feed.':'Check back after the next city event.');
  body+=tap418('Open Blockline',()=>openBoard419(pc),'end418','home')
 }
 if(pc)body='<div class="desk418"><div>'+body+'</div>'+side418(o,list)+'</div>';
 return frame418(o,title,body,foot,keys)
};
V.loopProfile=o=>{
 const a=G.people[o.id],me=a===p,w=web43();if(!safeAuthor43(a))return unavailable418();
 const posts=feed43().filter(t=>t.by===a.id),fans=new Set(posts.flatMap(t=>[...t.likes,...t.replies.map(r=>r.by)]).filter(k=>k!==a.id&&safeAuthor43(G.people[k])));
 const bio=w.names[a.id]||(!me?DEF[a.id]?.role:'')||'';
 let b=`<div class="profile418">${face43(a)}<span><b>${esc(a.f.name)}</b><small>${esc(handle43(a))}</small></span>${loopFollow43(a)}${bio?`<p>${esc(bio)}</p>`:''}<div><b>${posts.length}</b> Posts ${me?`<b>${follow43().length}</b> Following <b>${fans.size}</b> Engaged`:''}</div></div>`;
 if(me){
  b+=`<div class="opts418">${tap418('Edit profile',()=>{o.edit=!o.edit;redraw(true)})}${tap418('Saved posts',()=>show('loop',{pc:o.pc,tab:'saved'}))}${tap418('Privacy',()=>{o.privacy=!o.privacy;redraw(true)})}</div>`;
  if(o.edit)b+=`<div class="pad418"><label>Bio<input id="bio418" aria-label="Bio" maxlength="96" value="${esc(w.names[a.id])}"></label>${tap418('Update profile',()=>{w.names[a.id]=$('bio418').value.trim();saveTimer=38;o.edit=false;redraw(true);toast('Profile saved')},'primary418')}<small>Screen credits · ${screenCount54()}</small></div>`;
  if(o.privacy){const hidden=account417().hidden;b+='<div class="pad418"><small>Muted accounts and hidden posts disappear from your feeds. Friends-only posts don’t appear in public search or reposts.</small>'+quiet43().filter(id=>G.people[id]).map(id=>tap418('Unmute '+esc(G.people[id].f.name),()=>mark43(quiet43(),id),'soft418')).join('')+(hidden.length?tap418('Show hidden posts ('+hidden.length+')',()=>{hidden.length=0;saveTimer=38;redraw(true)},'soft418'):'')+'</div>'}
 }else b+='<div class="opts418">'+(canSend(a)?tap418('Message',()=>openThread305(a),'','chat'):'')+tap418('Mute account',()=>mute418(a),'','mute')+'</div>';
 b+='<h3>Recent posts</h3>'+(cards418(o,posts)||empty418('No posts to show',''));
 return frame418(o,me?'My profile':'Profile',b,'',key305('send','Inbox',()=>show('messages',{pc:o.pc})))
};
function opt418(label,on,fn){return tap418(`<span>${esc(label)}</span><i></i>`,()=>{fn(!on);redraw(true)},'switch418','','',on)}
function bind418(v){
 const q=$('find418'),o=v.arg,body=$('loopBody43');
 if(q)q.oninput=()=>{const pos=q.selectionStart;o.query418=q.value;o.offset317=0;o.more418=0;redraw();const node=$('find418');if(node){node.focus({preventScroll:true});node.setSelectionRange(pos,pos)}};
 if(body)body.oninput=()=>{o.body=body.value;$('count418').textContent=body.value.length+' / 200'};
 const reply=$('reply43');if(reply)reply.oninput=()=>o.reply418=reply.value
}
V.post43=o=>{
 const u=client305(o),photos=roll378(u),loc=L[p.lot]||nearestPlace(13),here=loc&&place418(loc.id),board=!!o.board417,a=account417(),draft=board?'boardDraft':'draft';
 if(o.photoSeed418===undefined)o.photoSeed418=!!(o.photo||o.body||o.share);
 if(o.body==null){o.body=o.photoSeed418?'':a[draft];if(o.body&&!board){const [limit,visibility,life]=(a.options||'').split('/');o.limit417=limit||'all';o.friends=visibility==='friends';o.story=o.story||life==='story'}}
 const save=()=>{a[draft]=o.body||'';if(!board)a.options=[o.limit417||'all',o.friends?'friends':'public',o.story?'story':'post'].join('/');saveTimer=38;back();toast(a[draft]?'Draft saved':'Draft cleared')};
 let b=`<div class="pad418">${person418(p,u.pc,board?'Blockline · Public post':o.friends?'Friends only':'Public on Loop')}<textarea class="body418" id="loopBody43" aria-label="Post text" maxlength="200" rows="4" placeholder="${board?'What would you like to ask your neighbors?':'What’s happening in Palmera?'}">${esc(o.body)}</textarea><small id="count418">${o.body.length} / 200</small>${original418(o,u.pc)}`;
 if(board)b+=compose419(o);
 else b+=opt418('Story · expires in 24 hours',!!o.story,v=>o.story=v)+opt418('Friends only · met and 12+ trust',!!o.friends,v=>o.friends=v);
 if(here&&!board)b+=opt418('Tag '+loc.n,!!o.place,v=>o.place=v?loc.id:'');
 b+=select('Who can reply',o.limit417||'all',{all:'Everyone who can see it',friends:'Friends',off:'No one'},v=>o.limit417=v);
 if(photos.length)b+='<h3>Attach from Camera</h3><div class="photos418">'+photos.map(t=>tap418(`<img src="${t.photo}" alt="">`,()=>{o.photo=o.photo===t.caption?'':t.caption;redraw(true)},'','',t.caption,o.photo===t.caption)).join('')+'</div>';
 if(!o.photoSeed418)b+=tap418('Save draft',save,'soft418','file')+'<small>Drafts keep text only. Photos and place tags stay off until you attach them.</small>';
 b+='<small>Only in your saved city. Deleting a photo from Camera removes it from posts.</small></div>';
 return frame418(o,board?'New neighborhood post':o.story?'New story':'New post',b,`<div class="foot418">${tap418('Cancel',back,'soft418')}${tap418('Share',()=>publish43(o),'primary418','send')}</div>`,'',board)
};
V.thread43=o=>{
 const t=lookup418(o.post?.id)||o.post;if(!allowed417(t)||!safeAuthor43(G.people[t.by])||!lookup418(t.id)&&!t.id.startsWith('n'))return unavailable418();
 const a=G.people[t.by];let b=loopCard43(t,o.pc,true,!!o.board417),foot='';
 if(t.story){const stories=feed43().filter(v=>v.story),i=stories.findIndex(v=>v.id===t.id);if(i>=0&&i+1<stories.length)b+=tap418('Next story',()=>{const n=stories[i+1];o.post=n;o.reply418='';o.offset317=0;account417().viewed=[n.id,...account417().viewed].slice(0,48);redraw()},'end418','right')}
 function reply(){
  const body=$('reply43').value.trim().slice(0,160);if(!body)return toast('Write a reply first.');if(!canReply417(t))return redraw();
  keepPost43(t);react417(t,p,body,now());o.reply418='';
  const key='reply_'+p.id+'_'+a.id;
  if(G.flags.socialEvents&&G.cool[key]!==G.day){notifyLater43(t,a,true);G.cool[key]=G.day}
  redraw(true);const el=$('panel').querySelector('.scroll305');if(el)el.scrollTop=el.scrollHeight
 }
 if(canReply417(t))foot=`<div class="foot418"><textarea id="reply43" aria-label="Reply text" rows="2" maxlength="160" placeholder="Write a reply…">${esc(o.reply418||'')}</textarea>${tap418('Reply',reply,'primary418')}</div>`;
 return frame418(o,t.story?'Story':'Conversation',b,foot,'',o.board417)
};
V.share418=o=>{
 const t=lookup418(o.id);if(!public418(t))return unavailable418();
 const u=client305(o),issue=bridge305(u),cast=people().filter(a=>canSend(a)&&allowed417(t,a)&&safeAuthor43(a));
 let body=`<div class="pad418"><small>Sending a link to ${esc(G.people[t.by].f.name)}’s post</small><p>${esc(t.body||t.photo||t.share)}</p></div>`;
 if(issue)body+=empty418('Messages unavailable',issue,'mail')+tap418('Open Messages',()=>show('messages',{pc:u.pc}),'end418');
 else body+=cast.map(a=>tap418(face43(a)+`<b>${esc(a.f.name)}</b>`+ic('right',17),()=>{
  const d=draft305(u,a);if(d&&(d.site||d.photo||d.post&&d.post!==t.id))return confirmBox('Replace attachment?','The message text will stay.',()=>{back();openThread305(a,t.id)},'Replace');
  openThread305(a,t.id)
 },'person418')).join('')||empty418('No contacts available','Meet a resident in the city before sending them a message.','people');
 return frame418(o,'Share in Messages',body)
};