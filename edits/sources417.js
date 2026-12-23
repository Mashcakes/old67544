// Source snapshots contain only the public part of an event. No scraped
// private messages, police notes, health records, plates or household pins.
const topics417={city:'City',sports:'Sports',shows:'Live shows',screen:'TV & film',music:'Music',prices:'Prices',life:'Life',ask:'Questions',tips:'Tips'};
const bylines417={desk:'The Daily Palm',saw:'Eyewitness',radio:'Soundwave',air:'Beacon TV',stage:'At the show',bill:'After Hours',final:'GameDay',team:'Played in the game',receipt:'At the counter',tag:'Blockline prices',visit:'Friends only',outing:'Friends only',neighbor:'Neighborhood'};
function readPost417(t){
 const v=t.source417,topic=own(topics417,v?.topic)?v.topic:'',via=own(bylines417,v?.via)?v.via:'';
 const family=via==='visit'||via==='outing';
 const source417=topic&&via?{topic,via,headline:text(v.headline,'',116),line:text(v.line,'',182),area:family?'':text(v.area,'',54),day:int(v.day,0,0,1e6),key:text(v.key,'',45),when:num(v.when,0,0),fellow:family?text(v.fellow,'',28):''}:null;
 return {source417,board417:!!t.board417&&source417?.via==='neighbor',limit417:valid(t.limit417,['all','friends','off'],'all'),ref417:text(t.ref417,'',40)}
}
function readSocial417(v){
 const s={keys:arr(v?.keys).filter(k=>typeof k==='string').slice(-112).map(k=>k.slice(0,110)),profiles:{},last:-1};
 for(const id of ['me',...Object.keys(DEF)]){
  const x=v?.profiles?.[id];if(!x)continue;
  const list=k=>[...new Set(arr(x[k]).filter(v=>typeof v==='string'&&v.length<=54))].slice(0,48);
  s.profiles[id]={saved:list('saved'),hidden:list('hidden'),zones:list('zones'),viewed:list('viewed'),draft:text(x.draft,'',200),options:text(x.options,'',26),boardDraft:text(x.boardDraft,'',200)}
 }
 return s
}
const social417=()=>web43().social417??=readSocial417();
const account417=(id=p.id)=>social417().profiles[id]??={saved:[],hidden:[],zones:[],viewed:[],draft:'',boardDraft:''};
const district417=l=>district(l.x,l.z);
const ready417=()=>!!(playing&&!watching&&G?.flags?.socialEvents&&G.modern?.web&&G.league&&G.local&&p);
const linked417=(a,b)=>a&&b&&a!==b?G.rels[[a.id,b.id].sort().join(':')]:null;
function contact417(a,b){
 if(!a||!b||a.dead||b.dead||a.noContact||b.noContact)return false;
 if(a===b)return true;
 const r=linked417(a,b);return !r?.muted&&!(r?.giveSpace>now())&&!web43().quiet[b.id]?.includes(a.id)
}
function friend417(a,b){const r=linked417(a,b);return a===b||!!r?.met&&r.trust>=12}
function allowed417(t,b=p){
 if(!t||!b||t.at>now()+.001||t.story&&t.at+24<=now())return false;
 const a=G.people[t.by],s=t.source417,privatePair=s?.via==='outing'||s?.via==='visit';
 if(!a?.f||a.dead||a!==b&&(!contact417(a,b)||account417(b.id).hidden.includes(t.id)))return false;
 if(a!==b&&(t.friends||privatePair)&&!friend417(a,b))return false;
 if(privatePair&&a!==b){const other=G.people[s.fellow];if(!other||!contact417(other,b)||!friend417(other,b))return false}
 return true
}
function canReply417(t,a=p){
 if(!allowed417(t,a))return false;
 return t.by===a.id||t.limit417!=='off'&&(t.limit417!=='friends'||friend417(G.people[t.by],a))
}
function open417(a){return !!a&&lifeOpen65(a)&&a.id!==p.id&&!a.id.startsWith('guard')&&!guarded(a)&&!unavailable(a)&&!a.inCare&&a.f.age>=18&&!a.q?.[0]?.sleep}
const zone417=t=>t.source417?.area||'';
const inZone417=(a,t)=>!a.ride&&district417(L[a.lot]||a)===zone417(t);
const dayOf417=t=>Math.floor(t/24)+1;
function seed417(k){let n=G.seed;for(const c of k)n=(Math.imul(n,31)+c.charCodeAt(0))>>>0;return n}
function choice417(k,list){return list[seed417(k)%list.length]}
function author417(k,like,avoid){
 const cast=people().filter(a=>open417(a)&&a!==avoid),fans=cast.filter(a=>a.f.likes.includes(like));
 const fresh=a=>!web43().posts.some(t=>t.by===a.id&&now()-t.at<2.1);
 const pool=fans.filter(fresh),spare=cast.filter(fresh);
 return choice417(k,pool.length?pool:spare.length?spare:fans.length?fans:cast)
}
// The same post appears in the two apps, the browser and message previews.
// A new edition can displace old automatic posts, never a player's own post.
function publish417(key,a,body,source,place='',at=now()){
 if(!ready417()||!open417(a)||!body||at>now()||social417().keys.includes(key))return;
 const w=web43(),s=social417(),friends=!!source.fellow;
 const site=own(L,place)&&!L[place].private&&!friends?place:'';
 const v={id:'e'+(++w.serial),by:a.id,at,body:body.slice(0,210),place:site,story:false,friends,likes:[],replies:[],source417:{day:dayOf417(at),when:at,area:site?district417(L[site]):'',...source}};
 s.keys=[...s.keys,key].slice(-112);keepPost43(v);
 const cast=people().filter(b=>b!==a&&open417(b)&&allowed417(v,b)&&contact417(b,a));
 const salience=b=>(b.id===source.fellow?14:0)+(friend417(b,a)?6:0)+(b.where===site?3:0)+(b.f.likes.some(t=>affinity417(source.topic,t))?4:0)+seed417(key+b.id)%3;
 cast.sort((x,y)=>salience(y)-salience(x));
 for(const [i,b] of cast.slice(0,1+seed417(key)%4).entries()){
  const due=at+.14+(seed417(key+'due'+b.id)%91)/100+i*.23;
  const line=i===0||i===2&&friend417(b,a)?response417(v,b,false):'';
  if(due<=now())react417(v,b,line,due);
  else w.pending.push({id:v.id,by:b.id,to:a.id,line,at:due,organic:true})
 }
 w.pending=w.pending.slice(-36);return v
}
function affinity417(topic,k){return ({sports:['Sports','Games'],shows:['Music','Dance'],music:['Music','Dance'],screen:['Art','Books','Games'],prices:['Cooking','Wellness'],city:['Travel','Cars','Nature'],life:['Food','Music','Travel']})[topic]?.includes(k)}
function wirePost417(v){
 const key=v.incident?'report:'+v.log417:v.slug==='City calendar'?'calendar:'+G.day+':'+v.title:'press:'+v.at+':'+v.title;
 if(social417().keys.includes(key)||v.at>now()||now()-v.at>30)return;
 if(v.incident){
  const e=G.local.log.find(t=>t.id===v.log417);
  if(!e?.reported||e.pending||e.citation||e.lot||L[e.place]?.private||['home','clinic','station','county'].includes(e.place))return;
  const eligible=e.statements?.filter(n=>!n.unit&&!n.remote&&!n.failed&&n.id!==e.player&&n.id!==e.target&&'r'+n.id!==e.actorKey&&'r'+n.id!==e.victimKey).map(n=>G.people[n.id]).filter(open417)||[];
  const a=eligible[0]||author417(key,'Travel');
  const traffic=/traffic|vehicle|crosswalk|pedestrian|collision|driving|injury crash/i.test(e.kind);
  const subject=traffic?'a traffic incident':/theft|burglary|shoplifting/i.test(e.kind)?'a reported theft':/fire/i.test(e.kind)?'a fire report':'an incident';
  const body=eligible.length?choice417(key,['I saw what happened in '+e.area+'. Please give people some space.','I was there in '+e.area+'. There’s more to it than people are saying. Please don’t post names.']):'The Daily Palm is reporting '+subject+' in '+e.area+'. '+(traffic?'Might be worth taking a different route.':'I’m waiting for an update before passing anything else on.');
  return publish417(key,a,body,{topic:'city',via:eligible.length?'saw':'desk',area:e.area,headline:v.title,line:'A report was received at '+usClock44(e.at)+'. '+(e.resolved?'The city has closed its response.':'No finding of responsibility has been announced.'),when:e.at})
 }
 if(v.id&&(!own(L,v.id)||L[v.id].private||['home','clinic','station','county'].includes(v.id)))return;
 const topic=v.slug==='Sports'?'sports':v.slug==='City calendar'?'shows':'city';
 const body=choice417(key,['In case you missed this in the Daily Palm: '+v.title+'.','Just read “'+v.title+'” in the Daily Palm. Anyone else following this?','Saving this one for later. '+v.title+' — from the Daily Palm.']);
 publish417(key,author417(key,topic==='sports'?'Sports':'Travel'),body,{topic,via:'desk',headline:v.title,line:v.line,when:v.at},v.id)
}
function score417(f,score,player=null){
 const key=(player?'team:':'final:')+f.day+':'+f.id;
 if(social417().keys.includes(key))return;
 const [home,away]=f.names,[x,y]=score,by=player||author417(key,'Sports');
 const call=x===y?'A draw.':x>y?home+' win!':away+' take it.';
 const note=player?'Back from the game. '+(x>y?'Proud of our team.':x===y?'We’ll take the draw.':'We’ve got work to do at practice.'):choice417(key,[call+' Just caught the final on GameDay.',call+' Anyone watching the replay with me?',home+' '+x+', '+away+' '+y+'. '+(Math.abs(x-y)<=1?'That was close.':'Just saw the result.')]);
 publish417(key,by,note,{topic:'sports',via:player?'team':'final',key:f.id,headline:home+' vs '+away,line:x+' – '+y,day:f.day,when:player?now():f.end},f.id)
}
function teamPost417(f,box){
 if(!ready417()||!['varsity','pro'].includes(f.mode))return;
 const a=f.mates386?.slice(0,leagueDefs[f.id].count-1).map(id=>G.people[id]).find(open417);
 if(a)score417(f,box.score,a)
}
function screen417(){
 const key='screen:'+G.day;if(social417().keys.includes(key)||G.h<7.5)return;
 const w=week69(),pool=[];
 for(let k=0;k<6;k++){
  const v=slot69(G,w,k),ep=v.dates.findLastIndex(d=>d<=G.day);if(ep>=0)pool.push({key:key69(w,k,ep),date:v.dates[ep]})
 }
 const latest=Math.max(...pool.map(a=>a.date)),cut=choice417(key,pool.filter(a=>a.date===latest));
 if(!cut||!available189(cut.key))return;
 const f=episode69(cut.key),txt=choice417(key,['“'+f.title+'” is on Beacon now. Can we keep the comments spoiler-free until tonight?','Who wants to watch '+f.title+' with me? It just landed on Beacon.','Added '+f.title+' to my list. Is it worth staying up for?']);
 publish417(key,author417(key,'Art'),txt,{topic:'screen',via:'air',key:f.key,headline:f.title,line:f.d[1]+' · '+(f.series?'Series':'Film')+' · '+f.minutes+' min',when:(cut.date-1)*24},'',Math.min(now(),(G.day-1)*24+9.82))
}
function pricePost417(){
 const shift=G.h<16?0:1,key='price:'+G.day+':'+shift;if(G.h<7||social417().keys.includes(key))return;
 const open=sites366().filter(l=>place418(l.id)&&serviceOpen(l)&&l.retail357.feature&&stock(l.id,l.retail357.feature)>0);
 if(!open.length)return;
 const l=choice417(key,open),id=l.retail357.feature,amount=money(publicPrice366(l,id)),item=ITEMS[id][0];
 const line=choice417(key,['Saw '+item.toLowerCase()+' for '+amount+' on the Blockline price board. Anyone spotted a better deal?',amount+' for '+item.toLowerCase()+' at '+l.n+' today, according to Blockline.','Adding this to my grocery run: '+item.toLowerCase()+' at '+l.n+'. Blockline has it at '+amount+'.']);
 publish417(key,author417(key,'Cooking'),line,{topic:'prices',via:'tag',key:id,headline:item,line:amount},l.id)
}
function release417(t){
 if(!ready417()||!t.released)return;
 const key='song:'+p.id+':'+t.id;
 publish417(key,author417(key,'Music'),'New local single on Soundwave: “'+t.song.title+'” by '+artistName49(p)+'. Putting it in my queue.',{topic:'music',via:'radio',headline:t.song.title,line:artistName49(p),key:String(t.song.genre)})
}
function show417(id,name,song){
 if(!ready417()||p.lot!==id||!L[id]||L[id].private)return;
 const a=crowdAt().find(open417);if(!a)return;
 const key='set:'+id+':'+G.day;
 const body=song?choice417(key,['Heard “'+song+'” live at '+L[id].n+'. That one’s going to stick with me.','Just got to hear '+artistName49(p)+' play “'+song+'”. Anyone else at '+name+' tonight?']):'Still humming that encore. Who else stayed until the lights came on?';
 publish417(key,a,body,{topic:'shows',via:'stage',headline:name,line:L[id].n},id)
}
function outing417(a,b,id,dating,paid){
 if(!ready417()||!open417(a)||!open417(b)||!contact417(a,b)||!friend417(a,b)||!L[id]||L[id].private||!['pier','park','club','cafe','diner','arcade','library','beach','gym','aquatics','sundown'].includes(id))return;
 const key='visit:'+G.day+':'+[a.id,b.id].sort().join('_');
 const line=dating?'Sometimes the best part of a date is getting to talk without checking the time.':paid?'Seven bucks for a bite, but the catch-up with a friend was the part I needed.':'Finally got some time with a friend. We need to do that more often.';
 publish417(key,a,line,{topic:'life',via:dating?'outing':'visit',fellow:b.id,headline:'',line:''})
}
function digest417(){
 if(!ready417())return;
 const s=social417(),stamp=G.local.seq+':'+G.local.log.at(-1)?.reported+':'+G.cityPress111?.[0]?.at+':'+Math.floor(now()*8);
 if(s.last===stamp)return;s.last=stamp;
 screen417();pricePost417();
 for(const id of leagueIds){const f=dayFixture(id);if(now()>=f.end&&!s.keys.includes('final:'+f.day+':'+id))score417(f,boxScore(f).score)}
 for(const v of wire111().reverse())wirePost417(v);
 const k='bill:'+G.day;
 if(G.h>=12&&!s.keys.includes(k)){
  const h=nightsOn().find(n=>n.at>G.h&&L[n.id]&&!L[n.id].private&&!L[n.id].campus);
  if(h)publish417(k,author417(k,'Dance'),'Anyone going to '+h.name+' tonight? Thinking of getting there a little early.',{topic:'shows',via:'bill',headline:h.name,line:usClock44(h.at)+' · '+L[h.id].n},h.id)
 }
}
// Keep ambient opinions and prompts, but do not turn an invented visit into
// a location report. Only a completed public visit can unlock a recap.
function yesterday417(a,place){return a.where===place&&a.arrivedGame&&dayOf417(a.arrivedGame)===G.day-1&&!a.ride&&!a.lot&&L[place]&&dist(a,L[place])<17}
function casual417(v,a,i){
 const l=L[v.place],proof=l&&!l.private&&a.where===l.id&&a.arrivedGame<=v.at&&(a.lot===l.id||!a.lot&&dist(l,a)<18)&&!a.ride;
 const fallback={liveHall:'Anyone know who’s on the next lineup?',club:'Any good playlists for learning a new routine?',backlot:'Where would you shoot a short film in town?',quayCourse:'Anyone doing a timed lap this weekend?',arcade:'Who’s up for a high score challenge?',library:'Need a new read for my lunch break. Suggestions?',aquatics:'Thinking about swimming a couple of lengths this week.',pier:'What’s your go-to snack at the pier?',cafe:'Could really go for an iced coffee right now.',boardCourt:'Who’s up for a rally this weekend?',unionHall43:'Where’s the quietest table between classes?'};
 if((!proof||v.place==='liveHall')&&own(fallback,v.place))v.body=fallback[v.place];
 if(!proof&&v.place==='commons')v.body='Anyone want to meet up and study before class?';
 if(!proof)v.place='';
 if(i%5===2)v.body=choice417('talk:'+i,['What’s one cheap thing in town that always makes your day better?','Sunday plans: long walk, good coffee, no alarm.','Putting a playlist together for the ride home. Send me one song.','Low-key movie night or going out? I keep changing my mind.','What’s your favorite spot to read outside?','I need a new lunch spot. Where would you send me?']);
 if(i%5===2)v.place=''
}