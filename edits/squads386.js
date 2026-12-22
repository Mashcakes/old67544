// Palmera's competition programs. An Open team is open to everyone;
// eligibility, skill, effort, match rolls and pay don't depend on presentation.
const brackets386={woman:'Women’s',man:'Men’s',open:'Open'};
const branch386=k=>typeof k==='string'&&own(brackets386,k)?k:'open';
const entries386=()=>['man','woman'].includes(p.f.gender)?[p.f.gender,'open']:['open','woman','man'];
const choose386=k=>entries386().includes(k)?k:entries386()[0];
function students386(id,key){
 const branch=branch386(key);
 return studentList().filter(a=>{
  if(a.noContact||silenced(a)||G.house.includes(a.id)||branch!=='open'&&branch!==a.f.gender)return false;
  if(id==='stadium')return a.f.likes.includes('Sports')||a.id==='dante';
  const i=DEF[a.id].i;
  return id===(i%2?'pitch':'court')||id===['diamonds','flagField','icePark'][i%3]
 }).slice(0,leagueDefs[id].count-1)
}
const teamMate386=a=>enrolled()&&G.uni.team&&students386(G.uni.team,G.uni.squad386).includes(a);
function member386(f,branch,side,index){
 const club=f.names[side],pickup=f.mode==='pickup',sport=leagueIds.indexOf(f.id);
 const key=mix69(G.seed,sport,...[...club].map(c=>c.charCodeAt(0)),branch.charCodeAt(0),pickup?f.day:0);
 const r=rng(mix69(key,index,386));
 const gender=branch!=='open'?branch:mod(index+(key>>>4),8)===6?'nonbinary':mod(key+index,2)?'man':'woman';
 const name=pickSeed(r,firstNames[gender]||firstNames.any)+' '+pickSeed(r,familyNames);
 return profile({name,gender,age:Math.floor(r(19,club==='Westgate'?24:33)),hair:pickSeed(r,[0,2,5,12,18,20,22]),height:r(.91,1.05),pal:{skin:pickSeed(r,swatches.skin),hair:pickSeed(r,swatches.hair)}})
}
function teamList386(f,personal){
 const branch=branch386(f.squad386),cast=leagueCast(f,personal);
 const group=cast.map((row,side)=>`<div class="side386"><strong>${esc(f.names[side])}</strong>${row.map((a,i)=>`<div><span>${String(i+1).padStart(2,'0')}</span><b>${esc(a.name)}${!i&&!side&&personal?' · You':''}<small>${esc(pronOf(a))}</small></b></div>`).join('')}</div>`).join('');
 return `<details class="list386"><summary>${ic('people',16)} ${brackets386[branch]} lineup · ${cast[0].length} per side</summary><div>${group}</div></details>`
}
function picker386(k,set){
 return `<div role="group" aria-label="Competition program">${entries386().map(v=>`<button type="button" aria-pressed="${k===v}" ${action(()=>{set(v);redraw(true)})}>${brackets386[v]}</button>`).join('')}</div>`
}
function registration386(o,id,team){
 const u=G.uni;if(!u||u.grad)return '';
 const k=team?branch386(u.squad386):choose386(o.squad386),title=brackets386[k]+' '+sportNames[id];
 const list=students386(id,k),f=createPersonalGame(id,'varsity');
 f.mates386=list.map(a=>a.id);f.squad386=k;
 return `<section class="register386"><header>${jerseyBadge('Westgate',0)}<div><small>WESTGATE · ${team?'VARSITY':'REGISTRATION'}</small><strong>${title}</strong></div></header>${team?'':picker386(k,v=>o.squad386=v)}<p>${team?'Registered for the Westgate Cup. Pick-up games remain open to everyone.':k==='open'?'Mixed roster. Everyone can sign up.':'Join this roster or play on a mixed team in Open.'}</p>${teamList386(f,true)}</section>`
}
function proPick386(c,d){
 const k=choose386(d.squad386);
 return `<section class="register386"><strong>Trial program</strong>${picker386(k,v=>{if(!c.trial&&!c.offer&&!c.tour){d.squad386=v;saveTimer=38}})}<p>Applies to the trial and any resulting contract. You keep your training and game film.</p></section>`
}