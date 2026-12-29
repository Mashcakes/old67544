// 622 · Basketball by players, not by one roll per possession. Eight a side,
// each with ratings, energy and fouls. Whoever is credited in the box score
// is the person seen taking the shot, making the pass or getting the rebound.
const hoops622=f=>f.id==='court'&&!f.legacy&&!f.fixed75&&(f.mode!=='public'||f.day>=(G?.league?.hoops622??0));
const spots622=['Point guard','Shooting guard','Center','Small forward','Power forward','Reserve guard','Reserve forward','Reserve center'];
const shape622=[[-3,5,11,12,1,-12],[0,8,5,3,2,-8],[9,-17,-12,-6,3,14],[3,3,0,0,3,0],[6,-5,-6,-3,2,9],[-3,2,3,3,-3,-9],[0,0,-4,-3,-2,1],[4,-17,-13,-9,0,9]];
const keys622=['inside','three','handle','pass','defend','rebound'];
const reserve622=[5,5,7,6,6];
const squads622=new WeakMap();
const level622=f=>f.mode==='public'?74:f.mode==='pro'?65+3*Math.max(0,leagues141.indexOf(f.tier369)):f.mode==='trial'?63:f.mode==='pickup'?54:61;
function you622(){
 const d=athlete141()?.files?.court,form=num(d?.form,50),fit=num(p.bio.fitness,50);
 return cl(42+p.skills.body*3.1+fit*.13+form*.07,35,94)
}
// Not every club game has the player in it: the other fixtures of a season
// have no names here, and a reserve covers a game the player missed.
const mine622=f=>f.mode!=='public'&&!!f.names&&f.role141!==-1;
function squad622(f){
 let v=squads622.get(f);if(v)return v;
 const own=mine622(f),ref=level622(f),cast=leagueCast(f.names?f:{...f,names:['Home','Visitors']},own);
 const teams=cast.map((row,side)=>row.map((a,i)=>{
  const me=own&&!side&&!i,r=rng(mix69([...a.name].reduce((n,c)=>Math.imul(n,31)+c.charCodeAt(0)|0,7)>>>0,i,622));r();
  const base=me?you622():ref+(i>4?-4:1)+cl((33-(a.age||26))*.12,-2,2),tall=((a.height||1)-.98)*46,out={name:a.name,short:me?'You':a.name.split(' ').at(-1),me,i};
  keys622.forEach((k,n)=>out[k]=Math.round(cl(base+shape622[i][n]*(me?.45:1)+(me?0:r(-7,7))+(k==='rebound'||k==='inside'?tall:k==='handle'?-tall*.5:0),25,99)));
  out.line=Math.round(cl(base+shape622[i][1]*.4+(me?0:r(-8,8)),30,97));
  out.wind=me?cl(48+p.bio.stamina*.42,40,95):Math.round(r(62,92));
  out.start=me?cl(58+p.need.energy*.42,55,100):100;return out
 }));
 squads622.set(f,v={teams,ref});return v
}
const name622=(q,a,cap=false)=>a.me?cap?'You':'you':a.short;
// Everybody on the floor tires; the bench recovers. Changes happen at dead
// balls and quarter breaks. The player is never pulled from their own game.
function change622(f,st,i,d,prev,q){
 const breakNow=!(i%d.turns);
 if(i&&breakNow)for(const row of st.en)row.forEach((v,k)=>row[k]=Math.min(100,v+(i===d.turns*2?32:9)));
 const closing=i>d.turns*(d.periods-.45)&&abs(st.score[0]-st.score[1])<=12;
 for(let side=0;side<2;side++)for(let k=0;k<5;k++){
  const on=st.on[side],id=on[k],a=q.teams[side][id];if(a.me)continue;
  const out=st.pf[side][id]>=6;if(!out&&!(breakNow||prev?.points||prev?.fouled622))continue;
  // Foul trouble: five fouls sit until the fourth quarter.
  const trouble=n=>st.pf[side][n]>=5&&i<d.turns*(d.periods-.8);
  const bench=n=>!on.includes(n)&&st.pf[side][n]<6,e=n=>st.en[side][n];
  if(!out&&id===k){
   if(!trouble(id)&&(closing||e(id)>=57))continue;
  }else if(!out&&!(bench(k)&&!trouble(k)&&(e(k)>86||closing&&e(k)>38)))continue;
  const order=(id!==k&&bench(k)&&(out||e(k)>38)?[k]:[]).concat(reserve622[k],5,6,7,0,1,2,3,4);
  const to=order.find(n=>n!==id&&bench(n)&&(out||n===k||e(n)>74));if(to==null)continue;
  on[k]=to
 }
}
function pick622(r,rows){let n=rows.reduce((s,v)=>s+v[1],0)*r();for(const [k,w] of rows){n-=w;if(n<=0)return k}return rows.at(-1)[0]}
function map622(a,b,c=-1){const m=[0,1,2,3,4];[m[0],m[a]]=[m[a],m[0]];if(c>=0&&c!==a){const j=m.indexOf(2);[m[j],m[c]]=[m[c],m[j]]}return m}
function possession622(f,i,s,c){
 const {side,our,period,guard,good,manual,call}=c,d=rules63(f),q=squad622(f),prev=s.plays.at(-1);
 const st=s.sim622??={score:s.score,en:q.teams.map(t=>t.map(a=>a.start)),pf:[Array(8).fill(0),Array(8).fill(0)],on:[[0,1,2,3,4],[0,1,2,3,4]]};
 change622(f,st,i,d,prev,q);
 const r=rng((f.seed^Math.imul(i+91,0x5bd1e995))>>>0);r();r();
 const on=st.on.map(v=>v.slice()),O=on[side].map(n=>q.teams[side][n]),D=on[1-side].map(n=>q.teams[1-side][n]);
 const eo=k=>st.en[side][on[side][k]],ed=k=>st.en[1-side][on[1-side][k]],slots=[0,1,2,3,4],log=[];
 const note=(t,k,key,n=1)=>log.push([t,on[t][k],key,n]);
 // Who gets the ball is settled before the call, so the HUD can say so.
 const shoot=pick622(r,slots.map(k=>[k,(cl(Math.max(O[k].inside,O[k].three)-q.ref+15,6,33)*(.45+eo(k)/180))*(O[k].me?1.35:1)]));
 const pass=pick622(r,slots.filter(k=>k!==shoot).map(k=>[k,Math.max(4,O[k].pass-q.ref+18)]));
 const steal=pick622(r,slots.map(k=>[k,Math.max(4,D[k].defend-q.ref+14)]));
 const reb=pick622(r,slots.filter(k=>k!==shoot).map(k=>[k,Math.max(3,D[k].rebound-q.ref+16)]));
 // Left alone, a poor outside shooter takes it to the basket instead.
 const a=O[shoot],b=D[shoot],style=c.style&&!manual&&a.three<a.inside-4&&r()<.62?0:c.style,edge=(our?1:-1)*(power141(f,side)*.42+(call?.time||0)+(manual?(good?.03:.006):0));
 const v={i,side,period,style,guard,good,manual,points:0,before:[...s.score],dir:our?1:-1,wide:r()<.5?-1:1,zone:r(-.42,.42),on622:on,shoot622:shoot,pass622:pass,steal622:steal,reb622:reb,log622:log,en622:Math.round(st.en[0][0])};
 const who=name622(q,a,true),mate=name622(q,O[pass]),cover=name622(q,b);
 v.summary=a.me?'Your shot':our?'Play for '+a.short:a.short+' has the ball'+(b.me?' · your matchup':'');
 const loose=r(),lost=loose<cl(.132-(O[pass].handle-D[steal].defend)*.0011-edge*.3+(100-eo(pass))*.0006,.045,.26);
 v.lost=lost;
 if(lost){note(side,pass,'to');note(1-side,steal,'stl');v.text=name622(q,D[steal],true)+(D[steal].me?' steal':' steals')+' it from '+mate;v.mapO622=map622(shoot);v.mapD622=map622(steal,0,reb===steal?-1:reb)}
 else{
  // Second chances: a teammate misses first, the shooter collects and goes up.
  if(r()<cl(.115+(a.rebound-D[reb].rebound)*.002,.04,.2)){const first=pass622(r,slots,shoot);note(side,first,'fga');if(style){note(side,first,'tpa')}note(side,shoot,'orb');v.second622=O[first]}
  const mid=!style&&!v.second622&&r()<cl(.27+(guard?-.1:.1)+(a.three-a.inside)*.004,.06,.6),kind=style?'three':mid?'mid':'rim';v.mid622=mid;
  const open=v.open622=cl(4.1+r(-2.6,2.8)+(style!==guard?1.25:-1.15)+(our?1:-1)*(call?.space||0)*24+(a.handle-b.defend)*.035+(eo(shoot)-ed(shoot))*.012,.4,9.5);
  const skill=style?a.three:mid?(a.inside+a.three)/2:a.inside;
  const pct=v.pct622=cl((style?.362:mid?.435:.605)+(skill-q.ref)*.0042-(b.defend-q.ref)*.0021+(open-4)*.021-(100-eo(shoot))*.0011+edge,.05,.93);
  const x=(style?.462:mid?.6:.825)*14,z=((style?.572:mid?.34:.18)+v.zone*.186)*8,ft=v.feet622=Math.max(1,Math.round(Math.hypot(12.81-x,z)*3.281));
  const made=r()<pct,safe=b.me&&st.pf[1-side][0]>=5;
  const foul=!safe&&r()<(style?.032:mid?.1:.37)*(1+(100-ed(shoot))*.004)*(made?.55:1)*(st.pf[1-side][on[1-side][shoot]]>4?.45:1);
  const from=kind==='rim'?(a.inside>q.ref+9&&r()<.4?'dunk':a.handle>q.ref+5&&r()<.4?'floater':'layup'):ft+' ft'+(style?' three':' jumper');
  const reach=pick622(r,slots.map(k=>[k,1]));if(!foul&&r()<.12&&!D[reach].me&&st.pf[1-side][on[1-side][reach]]<4){st.pf[1-side][on[1-side][reach]]++;note(1-side,reach,'pf')}
  let points=0;const count=made||!foul;
  if(count){note(side,shoot,'fga');if(style)note(side,shoot,'tpa');s.shots[side]++}
  if(made){points=style?3:2;note(side,shoot,'fgm');if(style)note(side,shoot,'tpm')}
  const fed=made&&!v.second622&&r()<(style?.82:mid?.44:.52);if(fed)note(side,pass,'ast');
  let line='';
  if(foul){
   v.fouled622=true;st.pf[1-side][on[1-side][shoot]]++;note(1-side,shoot,'pf');
   const shots=made?1:style?3:2;let hit=0;for(let n=0;n<shots;n++)if(r()<cl(.74+(a.line-q.ref)*.006-(100-eo(shoot))*.0007,.35,.95))hit++;
   note(side,shoot,'fta',shots);if(hit)note(side,shoot,'ftm',hit);points+=hit;
   line=made?' and the foul on '+cover+(hit?' · free throw good':' · free throw missed'):'Foul on '+cover+' · '+who+' '+hit+' of '+shots+' at the line'
  }
  if(points)note(side,shoot,'pts',points);
  if(!made&&!foul)note(1-side,reb,'drb');
  const look=open>=6.2?' wide open':open<2.4?' over '+cover:'';
  v.points=points;v.made622=made;
  v.text=made?(v.second622?'Second chance · ':'')+who+' · '+from+' is good'+look+(fed?' · assist '+mate:'')+line:foul?line:who+(a.me?' miss':' misses')+' the '+from+look+' · rebound '+name622(q,D[reb]);
  v.mapO622=map622(shoot);v.mapD622=map622(shoot,0,reb)
 }
 for(let t=0;t<2;t++)for(let n=0;n<8;n++){const w=q.teams[t][n].wind;st.en[t][n]=on[t].includes(n)?Math.max(12,st.en[t][n]-(1.62-w*.0068)):Math.min(100,st.en[t][n]+1.35)}
 s.score[side]+=v.points;v.after=[...s.score];return v
}
function pass622(r,slots,shoot){return pick622(r,slots.filter(k=>k!==shoot).map(k=>[k,1]))}
// The same log feeds the live line, the final table and season averages.
function tally622(f,upto=1e9){
 const b=boxScore(f),out=[0,1].map(()=>Array.from({length:8},()=>({sec:0,pts:0,fgm:0,fga:0,tpm:0,tpa:0,ftm:0,fta:0,orb:0,drb:0,ast:0,stl:0,to:0,pf:0})));
 for(const v of b.plays){if(v.i>=upto)break;if(!v.log622)continue;for(let t=0;t<2;t++)for(const n of v.on622[t])out[t][n].sec+=v.seconds75||0;for(const [t,n,k,c] of v.log622)out[t][n][k]+=c}
 return out
}
function live622(m,s){
 if(!m.playing||!s.play.on622)return '';
 const v=tally622(s.f,s.index+Number(!!s.done))[0][0],en=s.play.en622;
 return `<div class="you622"><span>You</span><b>${v.pts} pts</b><b>${v.orb+v.drb} reb</b><b>${v.ast} ast</b><b>${v.pf} foul${v.pf===1?'':'s'}</b><b class="${en<45?'low622':''}">${en}% energy</b></div>`
}
function table622(f){
 const q=squad622(f),all=tally622(f),b=boxScore(f);
 const sum=(t,k)=>all[t].reduce((n,v)=>n+v[k],0),pct=(m,a)=>a?Math.round(m/a*100)+'%':'–';
 const team=t=>`<h4>${esc(f.names[t])}</h4><div class="scroll622"><table class="stats622"><thead><tr><th>Player</th>${['MIN','PTS','REB','AST','STL','TO','FG','3P','FT','PF'].map(k=>`<th>${k}</th>`).join('')}</tr></thead><tbody>${q.teams[t].map((a,n)=>{const v=all[t][n];return `<tr class="${a.me?'me622':''}"><th>${a.me?'You':esc(a.name.split(' ')[0][0]+'. '+a.short)}<small>${['PG','SG','C','SF','PF','G','F','C'][n]}</small></th>${[Math.round(v.sec/60),v.pts,v.orb+v.drb,v.ast,v.stl,v.to,v.fgm+'/'+v.fga,v.tpm+'/'+v.tpa,v.ftm+'/'+v.fta,v.pf].map(x=>`<td>${x}</td>`).join('')}</tr>`}).join('')}</tbody></table></div>`;
 const row=(n,k)=>timeFact(n,k(0)+' / '+k(1));
 return `<h3>Player stats</h3>${team(0)}<details class="moments"><summary>${esc(f.names[1])} · player stats</summary>${team(1)}</details><h3>Team comparison</h3>${row('Field goals',t=>pct(sum(t,'fgm'),sum(t,'fga')))}${row('Three-pointers',t=>pct(sum(t,'tpm'),sum(t,'tpa')))}${row('Free throws',t=>sum(t,'ftm')+' of '+sum(t,'fta'))}${row('Rebounds',t=>sum(t,'orb')+sum(t,'drb'))}${row('Turnovers',t=>sum(t,'to'))}`
}
const read622=v=>v&&typeof v==='object'?Object.fromEntries(Object.entries(v).filter(([k,r])=>/^\w{1,24}$/.test(k)&&r).map(([k,r])=>[k,Object.fromEntries(['g','pts','reb','ast','stl','fgm','fga','tpm','tpa','best'].map(n=>[n,int(r[n],0,0,1e6)]))])):{};
function record622(f){
 if(!hoops622(f)||f.mode==='practice')return;
 const v=tally622(f)[0][0],r=(G.hoops622??={})[p.id]??={g:0,pts:0,reb:0,ast:0,stl:0,fgm:0,fga:0,tpm:0,tpa:0,best:0};
 r.g++;for(const k of ['pts','ast','stl','fgm','fga','tpm','tpa'])r[k]+=v[k];r.reb+=v.orb+v.drb;r.best=Math.max(r.best,v.pts)
}
// A scout reads the line as well as the calls: points on good shooting, the
// other things that help a team, and what was given away.
const film622=f=>{if(!hoops622(f))return 0;const v=tally622(f)[0][0];return cl(Math.round((v.pts+(v.orb+v.drb)*1.1+v.ast*1.4+v.stl*1.8-(v.fga-v.fgm)*.75-v.to*1.2-11)*.45),-7,9)};
function career622(){
 const r=G.hoops622?.[p.id],me=you622(),row=(n,v)=>timeFact(n,v);
 const q=[['Inside',shape622[0][0]],['Three-point',shape622[0][1]],['Ball handling',shape622[0][2]],['Passing',shape622[0][3]],['Defense',shape622[0][4]]];
 return `<h3>Your game</h3>${q.map(([n,k])=>bar(n,cl(me+k*.45,25,99),'var(--gold)',Math.round(cl(me+k*.45,25,99)))).join('')}<p>Ratings come from Fitness, conditioning and form. Practice and workouts raise them.</p>${r?.g?row('Games',r.g)+row('Per game',[['pts','points'],['reb','rebounds'],['ast','assists']].map(([k,n])=>(r[k]/r.g).toFixed(1)+' '+n).join(' · '))+row('Shooting',Math.round(100*r.fgm/Math.max(1,r.fga))+'% · '+Math.round(100*r.tpm/Math.max(1,r.tpa))+'% from three')+row('Best game',r.best+' points'):''}`
}
