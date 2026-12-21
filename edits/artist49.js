// The artist belongs to the resident, not to a particular laptop or phone.
const shows49={liveHall:['Open mic',18,0,35],club:['Velvet support set',21,30,104],airwave:['Live on Palm FM',16,120,189]};
const pcMusic49=()=>canOpenPC()&&handUnit(true).data.apps.includes('soundcut');
const atBooth49=()=>p.lot==='airwave'&&!G.access?.forced&&serviceOpen(L.airwave);
const rank49=a=>a.fans>=700?'Regional headliner':a.fans>=120?'Local favorite':a.fans>=30?'Opening act':a.cuts.length?'Recording artist':'New artist';
function artistLink49(){return tile('music','Artist desk',esc(artistName49(p))+' · '+rank49(artist49()),()=>show('artist49'))}
function musicVenue49(l,inside,open){
 if(!open||!inside||!own(shows49,l.id)||G.access?.forced)return '';
 const a=artist49();return '<div class="stack">'+(l.id==='airwave'?tile('music','Record at Palm FM','Studio A · Free Roomtone session',studioRoute49):'')+tile('star',a.booking?.venue===l.id?'My performance':shows49[l.id][0],usClock44(shows49[l.id][1])+' · Booking & recordings',()=>show('artist49'))+'</div>'
}
function myCuts49(){
 const a=artist49();return `<div class="cuts49">`+a.cuts.map(t=>`<div class="cut49">${waveArt49(t.song.genre,t.id)}<button ${action(()=>show('musicCut49',{id:t.id}))}><strong>${esc(t.song.title)}</strong><small>${t.released?t.plays.toLocaleString('en-US')+' streams':'Master · Day '+t.day} · ${fm49[t.song.genre][2]}</small></button>${btn(t===Sound.cut()?'Stop':'Play',()=>{if(t===Sound.cut())Sound.listen(0);else Sound.mix(t);redraw(true)},'small')}${btn('Open',()=>show('musicCut49',{id:t.id}),'small')}</div>`).join('')+(!a.cuts.length?'<p>No masters yet. Make a track in Roomtone, then record it on a computer or at Palm FM.</p>':'')+'</div>'
}
function recordReason49(){
 const a=artist49();if(!atBooth49()&&!pcMusic49())return 'Save a draft here. Finish recording at Palm FM or on a computer with Roomtone.';
 if(p.ride||p.q.length||G.heat||G.surrender||inFacility())return 'Finish what you’re doing first.';
 if(a.last===G.day)return 'You’ve recorded today. Rest your ears until tomorrow.';
 if(a.cuts.length>=12)return 'Archive a track before recording another.';
 if(G.h>(atBooth49()?22:22.99))return 'Allow an hour before the studio closes or the day ends.';
 if(G.flags.motives&&p.need.energy<15)return 'Get some rest before recording.';
 return ''
}
function makeCut49(){
 const a=artist49(),d=readTune49(a.draft),booth=atBooth49(),reason=recordReason49();if(reason)return toast(reason);
 const notes=d.sections.flatMap(part=>part[0].filter(v=>v!==-1));
 if(!d.levels[0]||notes.length<2)return toast('Unmute Lead and add at least two notes.');
 if(a.cuts.some(t=>t.song.title.toLowerCase()===d.title.toLowerCase()))return toast('Choose a different working title.');
 const voices=d.levels.filter((v,k)=>v>0&&d.sections.some(part=>part[k].some(n=>k<2?n>=0:n))).length;
 const data={title:d.title,category:'solo',gig49:d,outdoors:!p.lot,parts:['Soundcheck','Recording','Mixdown'],motions:['notes','desk','notes'],seconds:13,speaker:booth?'Sound engineer':'Roomtone',detail:'How should we finish this take?',choice:['Polish the lead','Bring up the drums'],replies:['The hook stands out.','The rhythm feels bigger.']};
 guardTime(1,()=>{
  if(recordReason49())return;
  livedStep('desk','Record · '+d.title,1,0,closestFixture(['desk']),data,()=>{
   if(a.last===G.day)return;const rhythm=[1,3,5,6].includes(d.genre),fit=data.answer!=null&&Number(rhythm)===data.answer;
   if(data.answer!=null)for(const k of data.answer?[2,3,4]:[0])if(d.levels[k])d.levels[k]=Math.min(100,d.levels[k]+12);
   const quality=cl(Math.round(21+Math.min(9,p.skills.art)*2.6+3*new Set(notes).size+2*voices+(booth?6:2)+(fit?6:0)+(readiness(p)-50)*.09+Math.min(11,a.sessions*2)),10,99);
   const t={id:++a.serial,day:G.day,song:d,released:0,quality,plays:0,spins:0,royalty:0,fm:0,until:0};a.cuts.unshift(t);a.last=G.day;a.sessions++;skill('art',.58);changeNeed({fun:11,energy:-7});
   a.gross+=pay(Math.round(quality*.86),'Roomtone · session license');G.cool['desktop_'+p.id+'_soundcut']=G.day;saveTimer=38;Sound.mix(t);show('musicCut49',{id:t.id})
  })
 })
}
function release49(a,t){
 if(t.released||a.posted===G.day||!a.cuts.includes(t))return;
 t.released=G.day;a.posted=G.day;a.fans+=Math.max(1,Math.floor(t.quality/8));saveTimer=38;
 moodlet('inspired','I finally put my music out there.',6,44);toast('Single released · statements arrive overnight.');redraw(true)
}
function pitch49(a,t,n){
 if(!t.released||a.pitch===G.day||t.until>=G.day||a.cuts.some(c=>c.fm===n&&c.until>=G.day))return;
 const b=fm49[n-1];if(!b)return;const score=t.quality+Math.min(10,a.fans/10)+(n===t.song.genre+1?14:0)+(p.job?.id==='airwave'?3:0);
 a.pitch=G.day;
 if(score>=68){t.fm=n;t.until=G.day+2;rotation49.clear();msg(b[0],t.song.title+' is on the local rotation for three days! Tune in every 90 city minutes, starting at midnight.');toast('Added to '+b[0]+' · 3 city days')}
 else msg(b[0],'We passed on this one. Try a matching genre, a stronger mix or building an audience.');
 if(score<68)toast('Pitch declined · check Messages.');saveTimer=38;redraw(true)
}
function artistDay49(){
 rotation49.clear();for(const id of G.house){
  const a=music49().artists[id],owner=G.people[id];if(!a||!owner||owner.dead)continue;
  if(a.booking&&a.booking.day<G.day){a.booking=null;a.fans=Math.max(0,a.fans-4);msg('Stage manager',owner.f.name+' missed soundcheck. A new date is available.')}
  let total=0,plays=0;for(const t of a.cuts){
   if(!t.released||t.released>=G.day)continue;
   const age=G.day-t.released,r=rng((G.seed+G.day*131+503*t.id)>>>0);r();
   const spins=t.fm&&t.until>=G.day-1?int(r(4,10)):0;
   const volume=Math.round((t.quality*3+Math.min(11000,a.fans)*.71)*r(.59,1.43)*Math.max(.014,Math.exp(-age/10))+spins*73);
   const payout=Math.floor((t.plays+volume)/222)-Math.floor(t.plays/222)+spins;
   t.spins+=spins;t.plays+=volume;t.royalty+=payout;total+=payout;plays+=volume
  }
  a.fans+=Math.min(50,Math.floor(plays/95));
  if(total>0){a.gross+=total;transact(total,'Soundwave royalties · '+owner.f.name,true);if(G.day<=a.posted+4||G.day%7===0)msg('Soundwave',artistName49(owner)+' · '+plays.toLocaleString('en-US')+' streams yesterday. '+money(total)+' in streaming and radio royalties.')}
 }
}
V.musicCut49=o=>{
 const a=artist49(),t=a.cuts.find(c=>c.id===o.id);if(!t)return V.artist49({});
 const d=t.song,b=fm49[d.genre],n=+(o.fm||d.genre+1),on=t.until>=G.day,occupied=a.cuts.some(c=>c.fm===n&&c.until>=G.day);
 let body=`<div class="wave-hero49" style="--album:${b[4]}">${waveArt49(d.genre,t.id)}<div class="wave-name49"><small>${b[2]} · ${d.bpm} BPM</small><strong>${esc(d.title)}</strong><span>${esc(artistName49(p))}</span><span>${t.released?'Released':'Recorded'} · Day ${t.released||t.day}</span></div></div>${bar('Mix quality',t.quality)}<div class="stats">${stat('Streams',t.plays)}${stat('Airplays',t.spins)}${stat('Royalties',money(t.royalty))}</div><div class="actions">${btn(Sound.cut()===t?'Stop':'Play recording',()=>{if(Sound.cut()===t)Sound.listen(0);else Sound.mix(t);redraw(true)},'grow',false,'music')}${btn('Remix',()=>confirmBox('Replace your draft?','Load this recording in Roomtone. The master stays in your library.',()=>{a.draft=clone(d);a.draft.title=d.title.slice(0,26)+' (remix)';back();studioRoute49()},'Load'),'grow')}</div>`;
 if(!t.released)body+=`<p>Release independently. You keep the royalties. A new single takes a full city day to distribute.</p>${btn(a.posted===G.day?'Release again tomorrow':'Release single',()=>release49(a,t),'primary fill',a.posted===G.day)}`;
 else{
  if(on)body+=tile('radio',fm49[t.fm-1][0],'In rotation through day '+t.until,()=>{Sound.listen(t.fm);show('wavePlayer')});
  else body+=select('Pitch to radio',n,Object.fromEntries(fm49.map(([name,,style],i)=>[i+1,name+' · '+style])),v=>{o.fm=+v;redraw(true)})+btn(a.pitch===G.day?'One pitch per day':occupied?'Already in rotation':'Submit to '+fm49[n-1][0],()=>pitch49(a,t,n),'fill',a.pitch===G.day||occupied);
  body+=`<div class="actions">${btn('Share on Loop',()=>show('post43',{body:'New single: '+d.title+' — '+artistName49(p)+'. Out now on Soundwave!'}),'grow',false,'chat')}${btn('Book a gig',()=>show('artist49'),'grow',false,'calendar')}</div>`
 }
 body+=`<details><summary>Archive recording</summary><p>Remove this recording and end future royalties. Previous income is kept.</p>${btn('Remove recording',()=>confirmBox('Archive this master?',d.title+' will be removed permanently.',()=>{if(t===Sound.cut())Sound.listen(0);a.cuts=a.cuts.filter(c=>c!==t);rotation49.clear();saveTimer=38;back();back()},'Archive'),'small bad')}</details>`;
 return panel('Master recording','Roomtone · '+rank49(a),body,btn('Back',back)+btn('Artist desk',()=>replace('artist49'),'grow primary'),'wave49','music')
};
function bookSet49(id,day){
 const a=artist49(),m=shows49[id];if(a.booking||!a.cuts.length||day<G.day||day>G.day+1||m[2]>a.fans)return;
 a.booking={venue:id,day};saveTimer=38;msg('Stage manager',m[0]+' confirmed. Bring a recording to '+L[id].n+' on day '+day+' at '+usClock44(m[1])+'. Soundcheck closes 30 minutes later.');redraw(true)
}
function gigBoard49(){
 const a=artist49(),set=a.booking;
 if(!set)return '<div class="stack">'+Object.entries(shows49).map(([id,[name,h,fans,fee]])=>{
  const day=G.day+Number(G.h>h+.5||a.live===G.day);return tile('calendar',name,L[id].n+' · Day '+day+' · '+usClock44(h)+' · '+money(fee)+' + tips',()=>bookSet49(id,day),tag(fans>a.fans?fans+' fans':'Book'),!a.cuts.length||a.fans<fans)
 }).join('')+'</div>';
 const id=set.venue,[name,h]=shows49[id],nowTime=set.day===G.day&&G.h>=h&&G.h<=h+.5,here=p.lot===id;
 return `<div class="box"><b>${name} · ${L[id].n}</b><p>Day ${set.day} · Check in ${usClock44(h)}–${usClock44(h+.5)}. Allow an hour for your performance.</p><div class="actions">${btn('Map',()=>openMap(id),'small grow',false,'map')}${btn('Calendar',()=>show('calendar'),'small grow')}${btn('Cancel gig',()=>{a.booking=null;saveTimer=38;redraw(true)},'small')}</div>${here&&nowTime?a.cuts.map(t=>btn('Perform · '+esc(t.song.title),()=>playSet49(t),'fill primary',!!p.q.length||G.heat>0||G.access?.forced,'music')).join(''):'<p>'+(!here?'Enter the venue to check in.':G.h<h?'You can wait until soundcheck using the calendar.':'Check your call time.')+'</p>'}</div>`
}
function artistBoard49(){
 const a=artist49();return `<div class="artist49"><div class="between"><h3>${rank49(a)}</h3>${tag('Art '+p.skills.art.toFixed(1),'purple')}</div><label class="field"><span>Stage name</span><input id="alias49" aria-label="Stage name" value="${esc(a.alias)}" maxlength="32" placeholder="${esc(p.f.name)}"></label><div class="stats">${stat('Fans',a.fans)}${stat('Shows',a.shows)}${stat('Earned',money(a.gross))}</div><div class="actions">${btn('Roomtone',studioRoute49,'primary grow',false,'music')}${btn('Soundwave',()=>p.lot==='airwave'||car()?show('wavePlayer',{booth:p.lot==='airwave',dash:!!car()}):launchDownload('Soundwave'),'grow',false,'radio')}</div><h3>Live bookings</h3>${!a.cuts.length?'<p>Record a master to book your first gig. Build an audience with shows and radio play.</p>':''}${gigBoard49()}<h3>Recordings · ${a.cuts.length} / 12</h3>${myCuts49()}<h3>Broadcast career</h3>${vacancyTile('airwave')}</div>`
}
V.artist49=()=>panel('Artist desk',esc(artistName49(p))+' · Day '+G.day,artistBoard49(),btn('Back',back,'fill'),'wave49','music');
function playSet49(t){
 const a=artist49(),set=a.booking;if(!set||set.venue!==p.lot||set.day!==G.day||G.access?.forced||!a.cuts.includes(t))return;
 const [name,h,,fee]=shows49[set.venue];if(G.h<h||G.h>h+.5||a.live===G.day||p.q.length||G.heat)return;
 const upbeat=[1,3,5,6].includes(t.song.genre),gig={category:'socialNight',title:name,gig49:t.song,onStage:true,speaker:'Stage manager',seconds:18,parts:['Soundcheck',t.song.title,'Encore'],motions:['speaking',upbeat?'dance':'duet','wave'],detail:upbeat?'They’re on their feet!':'They’re listening closely.',choice:['Bring the crowd in','Strip the beat back'],replies:['They sing along to the hook.','The melody carries the room.']};
 guardTime(1,()=>livedStep('duet',name,1,0,closestFixture(['stage','piano','speakers']),gig,()=>{
  if(a.booking!==set)return;
  const fit=gig.answer===(upbeat?0:1),response=cl(Math.round(t.quality*.17+p.skills.social+crowdAt().length+(fit?7:-2)+(readiness(p)-50)*.08),4,38);
  a.fans+=response;a.live=G.day;a.shows++;a.booking=null;const amount=pay(fee+response*2,'Live set · '+L[set.venue].n);a.gross+=amount;skill('art',.36);skill('social',.28);changeNeed({social:17,fun:22,energy:-13,water:-9});saveTimer=38;banner(name,'+'+response+' fans · '+money(amount)+' including tips')
 }),'concert')
}
function stageMotion49(m){
 if(!p.q[0]?.live?.onStage||m.ease<.35)return;tr(m.x,m.z,m.a);
 const h=1.51*p.f.height+.01*heelGain(p.f),z=-.48;
 cylinder(.19,.02,z,.16,.035,'#373745',8);cylinder(.19,.05,z,.017,h-.07,'#9897a3',6);
 link([.19,h-.08,z],[.02,h,-.31],.047,'#222532',.039,6);oval(.02,h,-.29,.051,.051,.055,'#bec9ce',7);tr()
}
