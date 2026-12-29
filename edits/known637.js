// 637 · What you know about the police, in one strip over the light bar.
// The top line is what is happening in front of you. The small line is what
// you have reason to believe they know: an officer had a clear look at you, or
// you read it in a bulletin, on the court notice or in the news. Nothing here
// reads the search itself: when a chase ends unseen, you are not told.
const FAR637=62,HOLD637=2.5;
let chase637={},lines637=[];
const mind637=()=>(G.known637??={})[p.id]??={read:[],order:0,face:0,plate:0,plateCar:0,letter:null,radio:null,news:null};
function read637(raw){
 const out={};
 for(const [id,v] of Object.entries(raw&&typeof raw==='object'?raw:{}).slice(0,24)){
  if(!/^[\w-]{1,40}$/.test(id)||id==='__proto__'||!v||typeof v!=='object')continue;
  out[id]={read:arr(v.read).filter(b=>b&&b.kind).slice(0,12).map(b=>({id:num(b.id,0,0,1e9),kind:text(b.kind,'Report',40),until:num(b.until,0,0,1e8),car:int(b.car,0,0),by:['name','car','clothes'].includes(b.by)?b.by:'clothes'})),
   order:num(v.order,0,0,1e8),face:num(v.face,0,0,1e8),plate:num(v.plate,0,0,1e8),plateCar:int(v.plateCar,0,0),letter:v.letter?.plate?{id:int(v.letter.id,0,0),plate:text(v.letter.plate,'',15),at:num(v.letter.at,0,0,1e8)}:null,radio:v.radio?.kind?{kind:text(v.radio.kind,'Report',40),at:num(v.radio.at,0,0,1e8)}:null,news:v.news?.kind?{kind:text(v.news.kind,'Report',40),at:num(v.news.at,0,0,1e8)}:null}
 }
 return out
}
// Reading a list replaces what you remembered of it, so a second look is how
// you find out that a bulletin is gone.
function learn637(){
 if(watching||!G||!p)return;
 const m=mind637();
 m.read=G.local.bolos.filter(b=>followsNotice(b)).slice(-12).map(b=>({id:b.id,kind:b.kind,until:b.until,car:b.carId||0,by:b.person===p.id?'name':b.carId||b.vehicle&&!b.outfit?'car':'clothes'}));
 m.order=priority112()?m.order||now():0;hudTimer=0
}
function news637(list){
 if(watching||!G||!p)return;
 const a=list.find(t=>t.log417&&G.local.log.some(e=>e.id===t.log417&&e.player===p.id));
 if(a){const e=G.local.log.find(v=>v.id===a.log417);mind637().news={kind:e.kind.split(' · ')[0],at:now()}}
}
function forget637(){if(G?.known637&&p)delete G.known637[p.id];chase637={};lines637=[]}
// Called with the cars and officers you can actually see right now.
function watch637(units,officers){
 if(chase637.owner!==p||chase637.city!==G||worldTime<(chase637.at||0))chase637={owner:p,city:G,held:0,count:0,near:99,seen:0,at:worldTime};
 const c=chase637,dt=Math.min(.5,worldTime-c.at),after=units.filter(u=>police.includes(u));c.at=worldTime;
 // A lit car has to stay with you before you can say it is after you.
 c.held=after.length?c.held+dt:Math.max(0,c.held-dt*.5);
 if(heard523()==='stop'&&officers.length)c.held=HOLD637;
 if(c.held>=HOLD637&&(after.length||officers.length)){c.on=true;c.seen=worldTime}
 // A glance away does not make a car vanish from your mind at once.
 if(units.length>=c.count||worldTime-c.counted>3){c.count=units.length;c.counted=worldTime}
 c.near=units.reduce((d,u)=>Math.min(d,dist(u,p)),99);
 if(c.on&&worldTime-c.seen>130)c.on=false;
 if(!c.on||c.seen!==worldTime)return;
 for(const a of after.concat(officers)){
  const v=view510(a,p,car());if(!v.person&&!v.vehicle)continue;
  const m=mind637();if(v.person)m.face=now();if(v.vehicle&&car()){m.plate=now();m.plateCar=car().id}
 }
}
function side637(c){const t=ad(camMode===2?p.a:camYaw,angle(p,c));return abs(t)<.8?'ahead':abs(t)>2.35?'behind':t>0?'to the right':'to the left'}
// What you believe they have on you, strongest first.
function facts637(all=false){
 const m=G.known637?.[p.id],out=[];if(!m)return out;
 const t=now(),read=m.read.filter(b=>b.until>t&&(all||relevant657(b))),by=k=>read.filter(b=>b.by===k).at(-1);
 if(m.order)out.push(['warrant','Warrant out for you','Court notice',m.order]);
 for(const [k,s] of [['name','They have your name'],['car','They have your car'],['clothes','They have your clothes']]){const b=by(k);if(b)out.push(['paper',s+' · '+b.kind,'Police bulletin, expires '+dayStamp(b.until),0])}
 if(m.plate&&t-m.plate<8&&(all||!m.plateCar||car()?.id===m.plateCar))out.push(['eye','They probably saw your plate','An officer was close enough to read it',m.plate]);
 if(m.letter&&t-m.letter.at<72&&(all||car()&&plate62(car())===m.letter.plate))out.push(['paper','Police asked about plate '+m.letter.plate,'Letter to the registered owner',m.letter.at]);
 if(m.face&&t-m.face<8)out.push(['eye','They probably saw your face','An officer had a clear look at you',m.face]);
 if(m.radio&&t-m.radio.at<6)out.push(['hear','On the radio, sounds like you · '+m.radio.kind,'Heard on police dispatch, no name given',m.radio.at]);
 if(m.news&&t-m.news.at<24)out.push(['paper','It made the news · '+m.news.kind,'City news, no name given',m.news.at]);
 return out
}
function now637(label){
 const c=chase637,v=senses631,mine=c.owner===p&&c.city===G;
 if(label&&label!=='Patrol in sight')return [label,signs624[label]?.[0]||'stop'];
 if(mine&&c.on&&worldTime-c.seen<4&&c.count)return [(c.count===1?'One police car':['','','Two','Three','Four','Five'][c.count]?['','','Two','Three','Four','Five'][c.count]+' police cars':'A line of police cars')+(c.near<24?', right on you':' after you'),'stop'];
 if(v.label==='Lights behind you')return ['Police lights behind you','stop'];
 if(mine&&c.on)return worldTime-c.seen<45?['You lost sight of them','hear']:['No sign of them for now','hear'];
 if(v.label)return ['Siren '+(v.from||'nearby'),'hear'];
 return label?['Police car nearby','near']:['','']
}
const icons637={
 warrant:'<path d="M6 3h9l4 4v14H6zM15 3v4h4M9 11h7M9 14h4"/><circle cx="15.4" cy="17" r="1.8"/>',
 paper:'<path d="M6 3h9l4 4v14H6zM15 3v4h4M9 11.5h7M9 15h7"/>',
 eye:'<path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.7"/>',
 talk:'<path d="M4 5h16v11H11l-4.4 3.6V16H4z"/>'
};
const icon637=(k,n)=>`<svg viewBox="0 0 24 24" width="${n}" height="${n}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons637[k]||signs624[{stop:'Lights behind you',hear:'Siren nearby',near:'Patrol in sight'}[k]]?.[1]||''}</svg>`;
// Things the police say or do that used to arrive as ordinary notices.
const police637=/^(Officer: |The patrol car|No patrol available|Dispatch lost contact|This vehicle reports its position)/;
function say637(s){
 if(!police637.test(s)||ui.length||!playing||!G||!p||watching||$('hud').hidden||inFacility())return false;
 if(lines637.at(-1)?.s!==s)lines637.push({s,ms:2600+s.length*55,at:0});
 // An order does not wait behind older notices.
 lines637=s.startsWith('Officer: ')?lines637.slice(-1):lines637.slice(-3);if(s.startsWith('The patrol cars turned off'))chase637={};
 hudTimer=0;return true
}
function spoken637(){
 const t=performance.now();
 while(lines637.length){const l=lines637[0];if(!l.at)l.at=t;if(t-l.at<l.ms)return l.s;lines637.shift()}
 return ''
}
function show637(label){
 const el=$('tr'),box=$('wanted'),v=senses631,quiet=!!heard523(),said=spoken637();
 const level=v.lights==='police'?cl(chase637.count||1,1,3):0,near=level&&chase637.near<24?'1':'';
 if((el.dataset.level637||'')!==String(level||''))el.dataset.level637=level||'';
 if((el.dataset.near637||'')!==near)el.dataset.near637=near;
 const [text,state]=said?[said,'said']:quiet?['','']:now637(label),fact=facts637()[0];
 const key=state==='said'?said.startsWith('Radio: ')?'hear':'talk':signs624[label]&&text===label?'':state;
 const mark=key?icon637(key,18):text?`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${signs624[label][1]}</svg>`:'';
 const role=said.startsWith('Officer: ')?'alert':'status';if(box.getAttribute('role')!==role)box.setAttribute('role',role);
 // Where one line has room for only one of them, the two take turns.
 const turn=text&&fact&&!said&&performance.now()%9000>5400?'1':'';if((box.dataset.turn641||'')!==turn)box.dataset.turn641=turn;
 box.dataset.state=state||(fact?'know':'');
 paint147('wanted',(text?`<span class="now637">${mark}<b>${esc(text)}</b></span>`:'')+(fact?`<span class="know637">${icon637(fact[0],14)}<small>${esc(fact[1])}</small></span>`:''))
}
function knowledge637(){
 const rows=facts637(true);if(!rows.length)return '';
 return `<h3>What you know they have</h3><div class="box">${rows.map(([k,s,from,at])=>`<div class="listrow">${icon637(k,18)}<div><b>${esc(s)}</b><div>${esc(from)}</div></div>${at?`<small>${dayStamp(at)}</small>`:''}</div>`).join('')}<p>From what you saw and read yourself. They may know more, or less.</p></div>`
}
