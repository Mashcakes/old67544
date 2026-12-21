// Only the director makes lens decisions. Each signed-off shot belongs to
// this release, never the controller, the active profile or the next episode.
const shots224=['Two-shot','Singles','Reverse'];
const subjects224=[['Travel','Books'],['Nature','Art'],['Cooking','Fashion'],['Cars','Travel'],['Music','Art'],['Sports','Games']];
const roles224=[['Driver','Passenger'],['Reporter','Photographer'],['Host','Server'],['Driver','Navigator'],['Singer','Pianist'],['Quarterback','Coach']];
const brief224=f=>[[0,2,1],[0,1,2],[2,1,0],[0,2,0],[1,2,0],[0,1,2]][f.id];
const met224=(f,v)=>brief224(f).filter((k,i)=>k===v[i]).length;
const bonus224=(f,v)=>met224(f,v)*offer224(6);
const rate224=()=>76+Math.min(68,screenCount54()*4+Math.floor(p.skills.art)*3);
const offer224=sum=>Math.round(sum*(perk('income')?1.2:1));
const onSet224=a=>!!p?.q?.[0]?.live?.beacon?.direct224?.cast?.includes(a.id)&&!!p.q[0].live.beacon.filming;
function print224(key){
 const d=production54(key)?.direct224;return d&&{shots:d.shots.slice()}
}
function readDirection224(g,r){
 const d=r.direct224;if(!d||!readPicks56(r.picks)||!Array.isArray(d.cast)||d.cast.length!==2||d.cast[0]===d.cast[1])return;
 if(!d.cast.every(id=>typeof id==='string'&&id!==r.owner&&own(g.people,id)))return;
 if(!Array.isArray(d.shots)||d.shots.length!==3||!d.shots.every(i=>[0,1,2].includes(i)))return;
 return {by:text(d.by,g.people[r.owner].f.name,48),cast:d.cast.slice(),shots:d.shots.slice()}
}
function working224(id){
 const a=G.people[id];return !!a&&a!==p&&!a.ward&&!a.inCare&&!a.down&&!a.dead&&!detained(a)&&a.hp>0&&!a.noContact
}
function available224(a){
 if(!a||!DEF[a.id]||a.f.age<18||G.house.includes(a.id)||!working224(a.id)||guarded(a)||unavailable(a)||isOnDuty(a)||isSceneActor(a)||journeys65.has(a)||a.visit>now())return false;
 const r=relation(a.id);if(r.muted||r.giveSpace>now()||r.trust<-20||a.need.energy<22||a.bio.ill>25)return false;
 if(G.plans.some(v=>v.id===a.id&&v.state==='going'&&v.start<now()+1.5&&v.start+1.5>now()))return false;
 if(dayWorked55(G,a.id,G.day)||G.studio.calls.some(c=>c.day===G.day&&c.owner===a.id))return false;
 // A student's gap is available only when the entire call and a buffer fit.
 return DEF[a.id].student?!schoolDay()||!classTimes.some(v=>v[2]<G.h+1.22&&v[3]>G.h):openSlot(a,now(),1)
}
const readyCrew224=ids=>Array.isArray(ids)&&ids.length===2&&ids[0]!==ids[1]&&ids.every(id=>available224(G.people[id]));
const interest224=(a,f)=>subjects224[f.id].find(v=>a.f.likes.includes(v));
function candidates224(f){
 const score=a=>Number(!!interest224(a,f))*4+a.skills.art+.4*a.skills.social+.12*(a.f.personality[1]||0)+a.need.energy*.008;
 return Object.values(G.people).filter(available224).sort((a,b)=>score(b)-score(a))
}
function wrap224(f,t){
 const d=t.direct224;skill('art',.48);skill('social',.14);logMemory('Directed '+f.title+' at Founders.','inspired');
 for(const id of d.cast){
  const a=G.people[id];if(!a)continue;
  const match=!!interest224(a,f);a.purse=Math.min(99999,(a.purse||0)+49);
  G.studio.counts[id]=Math.min(999,(G.studio.counts[id]||0)+1);
  changeNeed({energy:-4,fun:match?14:7,social:9},a);skill('art',match?.28:.19,a);changeRel(a,match?4:2);
  logMemory('Filmed '+f.title+' with '+d.by+'.',match?'inspired':'happy',a)
 }
}
function memory224(a,r){
 const t=G.studio?.reel.find(t=>t.owner===p.id&&t.direct224?.cast.includes(a.id)&&G.day-t.day<3);
 if(!t||r.trust<0||isOnDuty(a)||r.giveSpace>now()||r.saw&&now()-r.saw<48)return '';
 const f=program43(t.key),i=t.direct224.cast.indexOf(a.id),role=roles224[f.id][i].toLowerCase();
 const note=a.mem.slice(-8).find(m=>m.day===t.day&&m.t.startsWith('Filmed '+f.title+' with '));
 if(!note||r.last>(t.day-1)*24+note.h+.01)return '';
 const co=t.faces[1-i].name.split(' ')[0],title=f.d[0];
 if(t.day===G.day&&G.h-note.h<1)return 'I’m still in character! I almost introduced myself as the '+role+' just now.';
 return t.direct224.shots[2]===1?'I watched that last close-up twice. You can see exactly when I start smiling.':i?'I saw '+co+' after we wrapped '+title+'. We’re both ready for another one.':'Have you seen '+title+' on Beacon yet? I still remember my first line.'
}
function portrait224(a){
 const f={...a.f,pal:{...a.f.pal},shades:false},h=f.height,eye=1.59*h+heelGain(f)*.01;
 filmLight56({id:0},true);lit=[1.105,1.078,1.09];night=.012;markers=[];tr();
 camera({x:0,y:eye-.047*h,z:0},.094,.026,1.154*h,2.05);
 box(0,-.09,-1.2,6,4,.06,'#404e62');humanoid(f,0,0,PI-.152,.14,0,0,1,'',false);tr();renderMeshes([finishMesh(true)])
}
const photo224=a=>`<i class="head224" aria-hidden="true" data-key209="${esc(a.id)}" data-cut209="portrait224">${esc(a.f.name[0])}</i>`;
function switch224(o){
 return `<nav class="tabs224" aria-label="Studio work">${['Acting','Directing'].map((k,i)=>`<button ${action(()=>{o.direct224=!!i;redraw()})} aria-pressed="${!!o.direct224===!!i}">${ic(i?'camera':'user',16)}${k}</button>`).join('')}</nav>`
}
function desk224(o){
 const here=sightHere(L.backlot),done=dayWorked55(G,p.id,G.day),call=myCall55();
 let body=switch224(o)+`<div class="location55"><div>${ic('pin',17)}<b>Founders Film Set</b><span>${here?'On set':usDistance44(distanceToLot(outside(),L.backlot))+' away'}</span></div><p>Cast two residents and direct three scenes. Walk in from 9 AM to 5 PM. Acting and directing share a daily limit.</p></div>`;
 const note=done?'Wrapped for today':call?.day===G.day?'You have an acting call today':G.h>17?'Walk-ins closed':'Today’s productions';
 const paid=G.studio.reel.find(t=>t.day===G.day&&t.owner===p.id)?.paid;
 body+=`<div class="between guide55"><h3>${note}</h3><span>${paid?money(paid)+' earned':money(offer224(rate224()))+' + bonus · 1 h'}</span></div><div class="grid55">`;
 for(const [id] of channels43.entries()){
  const f=program43(slateKey55(id,G.day)),cut=production54(f.key),held=heldRole55(f.key);
  const fn=cut?()=>show('program43',{key:f.key,view:'info'}):()=>show('call224',{key:f.key});
  body+=`<button class="pick55" ${action(fn)} ${held?'disabled':''}>${titleArt55(f,cut?'Released · Details':held?'Set reserved':'Call sheet')}${ic(cut?'check':'right',16)}</button>`
 }
 body+='</div>'+filmography56();
 return panel('Director’s desk','Beacon Studios · Day '+G.day,body,castFooter55(G.day),'narrow board55','camera')
}
V.call224=o=>{
 const f=program43(o.key),here=sightHere(L.backlot),why=ready55(f),list=candidates224(f),roles=roles224[f.id];
 o.cast??=list.slice(0,2).map(a=>a.id);o.role??=0;
 const pick=i=>{o.role=i;redraw(true)},choose=id=>{
  if(o.cast[1-o.role]===id)o.cast.reverse();else o.cast[o.role]=id;
  pick(1-o.role)
 };
 const pair=o.cast.map(id=>G.people[id]),ready=readyCrew224(o.cast);
 let body=titleArt55(f,money(offer224(rate224()))+' on completion · 1 hour',true);
 body+=`<p class="syn55">${esc(f.d[5])}</p><h3>Producer’s brief</h3><div class="request224">${brief224(f).map((shot,i)=>`<div><small>Scene ${i+1}</small>${shots224[shot]}</div>`).join('')}</div><p class="instructions55">Choose a camera, then a line to start each scene. Match a requested shot to earn ${money(offer224(6))} extra.${f.premium?' Playback requires Beacon+.':''}</p>`;
 if(!why&&list.length>=2){
  body+=`<h3>Cast</h3><div class="cast224">${roles.map((role,i)=>`<button ${action(()=>pick(i))} aria-pressed="${o.role===i}">${photo224(pair[i])}<span><small>${role}</small><strong>${esc(shortName(pair[i]))}</strong></span></button>`).join('')}</div><div class="between list224"><b>Choose ${roles[o.role].toLowerCase()}</b><span>${list.length} available</span></div><div class="roster224">`;
  body+=list.map(a=>{
   const match=interest224(a,f),pos=o.cast.indexOf(a.id),why=match==='Books'?'Avid reader':match?'Loves '+match.toLowerCase():a.skills.art>=1?'Creativity '+Math.floor(a.skills.art):a.f.personality[1]>5?'Expressive':'Understated';
   return `<button ${action(()=>choose(a.id))} aria-pressed="${pos===o.role}">${photo224(a)}<span><b>${esc(a.f.name)}</b><small>${esc(why)}</small></span>${pos>=0?`<em>${roles[pos]}</em>`:''}</button>`
  }).join('')+'</div><p class="instructions55">These performers are free for the full hour. Beacon pays each actor $49.</p>'
 }else body+=`<p class="note">${esc(why||'Not enough performers free for the full hour. Try between shifts or classes.')}</p>`;
 const start=()=>{if(!readyCrew224(o.cast)||ready55(f))return redraw();startShoot55(f,null,o.cast.slice())};
 return panel('Call sheet','Director · '+esc(p.f.name)+' · '+usClock44(G.h),body,btn('Back',back)+(here?btn('Start shoot',start,'primary grow',!!why||!ready,'camera'):btn('Find film set',()=>openMap('backlot'),'primary grow',false,'pin')),'narrow board55','camera')
};
function lensKey224(m,k){
 const d=m.direct224,i=m.picks.length;if(i>=3)return false;
 if(k==='v'||k==='c')d.shots[i]=mod(d.shots[i]+(k==='v'?1:-1),3);
 else if(/^shot224_[012]$/.test(k))d.shots[i]=+k.at(-1);else return false;
 Sound.play('select221');renderDelay=hudTimer=0;broadcastHUD43();return true
}
function lensArt224(j){
 const face=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}"/><path d="M${x-r*1.73} 19v-1q0 -${r*1.54} ${r*1.73} -${r*1.54}t${r*1.73} ${r*1.54}v1"/>`;
 return `<svg viewBox="0 0 32 22" width="27" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><rect x="1" y="1" width="30" height="20" rx="3"/>${j===0?face(9.5,9.4,3)+face(22.5,9.4,3):j===1?face(16,7.2,4.5):face(21,9.4,3)+'<path d="M2 19h11q-1-5-5-5Q13 3 2 4Z" fill="currentColor"/>'}</svg>`
}
function monitor224(el,m){
 const c=cue43(m),d=m.direct224,i=c.index,lens=d.shots[i],target=brief224(m)[i],mark=m.waiting;
 const hash=['monitor',m.key,c.beat,mark,lens,m.picks.join(''),...['e','r','v',' ','x'].map(boundTo)].join('/');el.hidden=false;
 if(el.last!==hash){
  el.last=hash;el.className='shoot56 set224'+(mark?' mark224':'');
  const standby=mark?`<div class="lenses224" aria-label="Choose camera framing">${shots224.map((name,j)=>`<button data-key="shot224_${j}" aria-pressed="${lens===j}" title="${name}">${lensArt224(j)}${name}</button>`).join('')}</div>`:'';
  const slate=mark?`<div class="cue56"><span>Brief · ${shots224[target]} <b>${lens===target?'✓ ':''}+${money(offer224(6))}</b></span><div>${['e','r'].map((k,j)=>{const v=cue43(m,c.beat,j);return `<button data-key="${k}"><kbd>${keyHint(k)}</kbd><span><b>${esc(v.tag)}</b>${esc(v.line)}</span></button>`}).join('')}</div></div>`:`<div class="subtitle43"><b>${esc(m.actors[c.i].name.split(' ')[0])}</b> ${esc(c.line)}</div>`;
  el.innerHTML=`<div class="storyhead43"><b class="rec56">${mark?'STBY':'REC'}</b><span>${esc(m.title)}</span><small>${i+1} / 3 · ${mark?'Frame scene':shots224[lens]}</small><time></time><button class="pause56" data-key="escape" aria-label="Pause">Ⅱ</button></div>${standby}<div class="storybar43"><div class="line56" aria-live="polite">${slate}</div><div class="timeline43"><i></i></div><div>${mark?`<button data-key="v"><kbd>${keyHint('v')}</kbd>Camera</button>`:''}<button data-key=" "><kbd>${keyHint(' ')}</kbd>Simulate</button><button data-key="x"><kbd>${keyHint('x')}</kbd>Leave</button></div></div>`
 }
 el.querySelector('time').textContent=Math.floor(m.at*60)+' / 60 min';el.querySelector('.timeline43 i').style.width=m.at*100+'%'
}
function receipt224(t){
 const f=program43(t.key),count=met224(f,t.direct224.shots);
 return `<div class="wrap56">${ic('camera',20)}<div><b>Director’s cut delivered</b><small>1 credit · ${count} of 3 requested shots</small></div><strong>+${money(t.paid)}</strong></div>`
}
