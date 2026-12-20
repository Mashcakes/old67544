// One workout, three rounds. An accelerated session resolves the same
// remaining exchanges in order instead of rolling a second outcome.
const bout53=()=>p?.q?.[0]?.live?.bout53||null;
const clubSite53=()=>p.lot==='gym'||p.lot==='recreation';
const clubPrice53=()=>p.lot==='gym'?12:0;
const clubPlays53=['Touch','Cover','Recover'];
const clubPaces53=['Relaxed','Club','Fast'];
const clubKey53=k=>'ring53_'+k+'_'+p.id;
function clubTile53(){
 return tile('shield','Light sparring',clubSite53()?'3 rounds · 30 minutes · '+(clubPrice53()?money(clubPrice53()):'Free'):'Iron Tide Gym or Westhaven Recreation',()=>show('club53'))
}
function clubReason53(){
 if(!clubSite53())return 'Visit a training room to join a session.';
 if(p.f.age<18)return 'Adult sessions only.';
 if(G.access?.forced||!floorReady(L[p.lot],.5)||G.task?.time||G.accident||p.armed||scene?.target)return 'Finish your current activity, leave combat mode and allow 30 minutes before closing.';
 if(p.ward||p.bio.injury>=2||needsCrutches(p)||careOf(p)||p.bio.ill>3||p.hp<62)return 'Let your body recover before signing up.';
 if(G.flags.biology&&(p.bio.load>69||p.bio.sore>3||p.bio.stamina<33)||G.flags.motives&&(p.need.energy<24||p.need.water<22))return 'You need rest, water and enough energy before training.';
 if(G.cash<clubPrice53())return 'Not enough cash to check in.';
 return ''
}
V.club53=o=>{
 const rec=G.cool[clubKey53('sessions')]||0,won=G.cool[clubKey53('wins')]||0,best=G.cool[clubKey53('best')]||0,why=clubReason53(),level=o.level??1;
 const result=o.result,site=clubSite53();
 let head=`<div class="poster53"><div><small>Palmera · Athletic club</small><strong>${result?result.label:'Point sparring'}</strong><span>${result?esc(result.name)+' · '+clubPaces53[level]+' pace':'Coached fitness · no injuries'}</span></div><div>${result?`<b>${result.score.join(' : ')}</b><small>Final</small>`:'<b>3 × 3</b><small>Exchanges</small>'}</div></div>`;
 if(result){
  head+=`<div class="roundcards53">${result.rounds.map((a,i)=>`<div><small>Round ${i+1}</small><b>${a[0]} – ${a[1]}</b></div>`).join('')}</div><p>${result.perfect} calls in the timing window. ${result.spent>6?'You had to slow down near the end.':'You kept a steady pace.'} Added 30 minutes to your training log.</p>`
 }
 head+=`<div class="stats">${stat('Sessions',rec)}${stat('Wins',won,'good')}${stat('Best score',best)}</div>`;
 if(!result){
  head+=`<p>Each clean touch earns one point. Pick one call per exchange. A cover can stop a point, and recovery restores energy. Time your call in the gold band for a better score.</p>`;
  if(site){head+=tabs(clubPaces53,String(level),x=>{o.level=+x;redraw(true)})+`<div class="box">${bar('Stamina',p.bio.stamina,'var(--green)')}${bar('Exertion',p.bio.load,'var(--gold)')}<p>30 minutes · ${clubPrice53()?money(12)+' at check-in':'Free community session'} · ${[4.8,3.8,3][level]}s per exchange</p></div>`}
 }
 if(!result&&why)head+=`<p class="gold">${why}</p>`;
 if(!site)head+=`<div class="stack">${['gym','recreation'].map(k=>tile('map',L[k].n,(k==='gym'?'$12':'Free')+' · '+hoursLabel(L[k]),()=>openMap(k))).join('')}</div>`;
 const foot=result?btn('Training log',()=>show('fitness',{tab:'diary'}))+btn('Done',closeAll,'primary grow'):btn('Back',back,'grow')+(site?btn('Start session',()=>guardTime(.5,()=>joinClub53(level)),'primary grow',!!why,'play'):'');
 return panel('Light sparring',site?L[p.lot].n:'Fitness · Local clubs',head,foot,'narrow','shield')
};
function joinClub53(level){
 const why=clubReason53();if(why)return toast(why);
 const cost=clubPrice53();if(cost&&!spend(cost,'Light sparring · '+L[p.lot].n))return;
 const coach=guests.find(a=>a.role==='Staff'&&a.f?.age>=18&&availableCivilian(a))?.f||profile({name:'Jordan Ellis',age:31,body:3,hair:2});
 const colors=['#238ac9','#d34838'];
 const faces=[p.f,coach].map((f,i)=>profile({...clone(f),look:15,shoes:0,shades:false,frames:0,wrist:0,pal:{...f.pal,shirt:colors[i],accent:'#ffe5b9',pants:i?'#512434':'#15284d',shoes:'#eee9df'}}));
 const seed=(G.seed+G.day*3841+(G.cool[clubKey53('sessions')]||0)*11983)>>>0;
 const b={faces,colors,seed,level,site:p.lot,owner:p.id,energy:[cl(56+p.bio.stamina*.42,60,98),78+level*7],beat:0,u:0,score:[0,0],rounds:[[0,0],[0,0],[0,0]],history:[],perfect:0,spent:0,focus:false};
 const v={bout53:b,seconds:9*[4.8,3.8,3][level],title:'Light sparring'};
 prepExchange53(b);resetKeys();if(rate>1)rate=1;
 livedStep('exercise','Light sparring',.5,0,null,v,()=>finishClub53(b));ringHUD53()
}
function prepExchange53(b){
 const n=b.history.length,r=rng((b.seed+Math.imul(317111,n+7))>>>0);r();
 // Sparring partners adapt to the last two exchanges, not this call.
 const pair=b.history.slice(-2).map(v=>v.call),pattern=pair.length===2&&pair[0]===pair[1]?pair[0]:-1;
 const bias=(b.faces[1].assertive-5)*.014;
 const plan=b.energy[1]<18?2:pattern===0&&r()<.49?1:pattern===1&&r()<.57?2:r()<.55+bias?0:b.energy[1]<54&&r()<.64?2:1;
 const start=.17+r()*.225;
 b.pending={plan,start,width:.23-.035*b.level,call:null,stamp:0,roll:r(),auto:r()};b.result=null
}
function finishExchange53(b){
 const a=b.pending,n=b.history.length,{plan,roll}=a,round=Math.floor(n/3);
 const call=a.call??(b.sim?(b.energy[0]<22?2:a.auto<.58?0:1):2);
 const good=a.call!=null&&a.stamp>=a.start&&a.stamp<=a.start+a.width;
 const draw=b.energy[0]-b.energy[1],skillEdge=cl((p.skills.body-3)*.024+(p.bio.fitness-45)*.0014+.071*(1-b.level),-.14,.18);
 let point=-1,reason='No point';
 if(call===0&&plan===0)point=roll<cl(.46+skillEdge+(good?.22:0)+draw*.003,.16,.88)?0:1;
 else if(call===0&&(plan===2||roll<cl(.12+skillEdge+(good?.24:0)+draw*.002,.04,.66)))point=0;
 else if(plan===0&&(call===2||roll<cl(.25-skillEdge-(good?.18:0)-draw*.002,.04,.58)))point=1;
 if(point>=0){b.score[point]++;b.rounds[round][point]++;reason=point?'Red scores':'Blue scores'}
 else if(call===0||plan===0)reason='Covered';else if(call===2&&plan===2)reason='Both recover';
 if(good)b.perfect++;
 const rest=n===2||n===5?13:0;
 for(const [i,m] of [call,plan].entries())b.energy[i]=cl(b.energy[i]+[-20,-8,24][m]+rest,0,100);
 b.spent+=call===0?1:0;
 if(G.flags.biology)p.bio.stamina=cl(p.bio.stamina-[3.6,2.1,.8][call],0,100);
 b.result={point,call,plan,reason,good};b.history.push(b.result);
 if(!b.sim)Sound.play(point===0?'move':'step')
}
function ringProgress53(q){
 const b=q.live.bout53;
 if(!p||b.owner!==p.id||b.site!==p.lot||p.ward||G.surrender||G.accident||G.heat||inFacility()||G.over||scene?.target){leaveClub53();return false}
 const raw=cl(9*q.elapsed/q.total,0,9),i=Math.min(8,Math.floor(raw));
 while(b.beat<i){if(!b.result)finishExchange53(b);b.beat++;prepExchange53(b)}
 b.u=raw-i;if(b.u>=.69&&!b.result){finishExchange53(b);hudTimer=0}
 return true
}
function ringInput53(k){
 const b=bout53();if(!b||k==='escape')return false;
 if(k==='x')leaveClub53();
 else if(k===' '){b.sim=true;skipStep()}
 else if(k==='c'){b.focus=!b.focus;hudTimer=0}
 else if(!b.result&&b.pending.call==null&&['e','r','v'].includes(k)){
  const i=['e','r','v'].indexOf(k);if(b.energy[0]<[20,8,0][i])return true;
  b.pending.call=i;b.pending.stamp=b.u;hudTimer=0;Sound.play('move')
 }
 return true
}
function leaveClub53(){if(bout53())p.q.shift();resetKeys();hudTimer=0;ringHUD53();toast('Left the session · no score recorded.')}
function finishClub53(b){
 if(b.history.length!==9||p.id!==b.owner||b.site!==p.lot)return;
 const margin=b.score[0]-b.score[1],r=G.cool,key=clubKey53;
 r[key('sessions')]=(r[key('sessions')]||0)+1;r[key('best')]=Math.max(r[key('best')]||0,b.score[0]);
 if(margin>0)r[key('wins')]=(r[key('wins')]||0)+1;
 recordExercise('Light sparring · '+b.score.join('–'),.5,b.level+1);
 if(G.flags.biology){p.bio.load=cl(p.bio.load+9+2*b.level+b.spent,0,100);p.bio.fitness=Math.min(100,p.bio.fitness+.43+b.level*.21);p.bio.sore+=b.spent>6?1.15:.22}
 changeNeed({energy:-5-b.level,water:-7,hygiene:-7,fun:14,social:5});skill('body',.24+b.perfect*.036);practice51(p,0,.65);wish('exercise');
 moodlet(margin>0?'confident':'energized',margin>0?'A good result at the club.':'We finished three rounds together.',4,36,p,true);
 resetKeys();saveTimer=38;hudTimer=0;ringHUD53();
 show('club53',{level:b.level,result:{name:b.faces[1].name,score:b.score,label:margin>0?'You win':margin===0?'Draw':'Red wins',perfect:b.perfect,spent:b.spent,rounds:b.rounds}})
}
function ringHUD53(){
 const b=bout53(),hud=$('hud'),el=$('round53');hud.classList.toggle('in-ring53',!!b);
 if(!b){el.hidden=true;el.stamp='';return}
 const a=b.pending,r=b.result,stamp=[b.beat,a.call,r?.point,b.focus].join(':');
 el.hidden=false;
 if(el.stamp!==stamp){
  el.stamp=stamp;
  const name=i=>`<div class="side53"><b>${esc(b.faces[i].name)}</b><small>${i?'Red':'You'} · ${Math.round(b.energy[i])}%</small><i><i style="width:${b.energy[i]}%"></i></i></div>`;
  const call=(k,n,disabled=false,on=false)=>`<button data-key="${k}" ${disabled?'disabled':''} class="${on?'on':''}"><kbd>${keyHint(k)}</kbd>${esc(n)}</button>`;
  const high=r?r.reason+(r.point===-1?'':' · +1'):a.call!=null?clubPlays53[a.call]+' selected':b.energy[0]<8?'Time to recover':['Red steps in','Red covers','Red slows down'][a.plan];
  el.innerHTML=`<div class="score53">${name(0)}<div><small>Round ${Math.floor(b.beat/3)+1} / 3</small><strong>${b.score[0]} : ${b.score[1]}</strong></div>${name(1)}</div><div class="console53"><div class="between"><b>${high}</b><small>${r&&r.good?'On time':!r&&a.call==null?'Time it in gold':'Exchange '+(1+b.beat%3)+' / 3'}</small></div><div class="track53"><span style="left:${a.start*100/.69}%;width:${a.width*100/.69}%"></span><i></i></div><div class="choose53">${clubPlays53.map((n,i)=>call(['e','r','v'][i],n,!!r||a.call!=null||b.energy[0]<[20,8,0][i],(r?.call??a.call)===i)).join('')}</div><div class="end53">${call('c',b.focus?'Wide':'Ringside')}${call(' ','Simulate')}${call('x','Leave')}</div></div>`
 }
 el.querySelector('.track53 i').style.left=100*cl((a.call==null?b.u:a.stamp)/.69,0,1)+'%'
}