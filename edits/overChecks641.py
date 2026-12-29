"""Overtime: never level, books balance, clock joins up, regulation unchanged, calls move the end, watched and played live, season final, old saves, practice."""
from cityChecks349 import open_city,browser,pl,errors
def main():
 pg,q=open_city();pg.set_default_timeout(200000)
 r=q(r"""(()=>{const o={n:0,ot:0,two:0,level:0,books:0,clock:0,same:0,gap:0,pts:0};const mk=(seed,mode='pickup')=>({id:'court',day:9,names:['Firebirds','Sharks'],mode,power:0,seed,actions:{},hours:1.5,squad386:'man'});const list=[];
  for(let n=0;n<700;n++){G.league.overtime641=99;const old=boxScore(mk(mix69(n,641),'public'));G.league.overtime641=0;const f=mk(mix69(n,641),'public'),b=boxScore(f),k=count641(f,b);o.n++;if(b.score[0]===b.score[1])o.level++;if(!k){if(old.score.join()!==b.score.join())o.same++;continue}
   o.ot++;if(k>1)o.two++;list.push(f);if(old.score[0]!==old.score[1]||old.plays.some((v,i)=>v.text!==b.plays[i].text||v.to63!==b.plays[i].to63))o.same++;
   if(b.splits.length!==4+k||[0,1].some(t=>b.splits.reduce((a,s)=>a+s[t],0)!==b.score[t]))o.books++;
   const T=seconds63(f),t=tally622(f);if(T!==2400+300*k||abs(b.plays.at(-1).to63-T)>.001||b.plays.some((v,i)=>i&&abs(v.from63-b.plays[i-1].to63)>.001||v.to63<=v.from63)||t.some((r,s)=>abs(r.reduce((a,v)=>a+v.sec,0)-5*T)>2||r.reduce((a,v)=>a+v.pts,0)!==b.score[s]))o.clock++;
   if(list.length<9){const a=sportFrame(phaseAt(f,2400/T-1e-8)),c=sportFrame(phaseAt(f,2400/T+1e-8));o.gap=Math.max(o.gap,dist(a.ball,c.ball))}
   o.pts+=b.splits[4][0]+b.splits[4][1]}
  o.pts=+(o.pts/o.ot/2).toFixed(1);const f=list[0],T=seconds63(f);o.timers=[2399,2400.5,2550,T-.5].map(t=>phaseAt(f,t/T).timer);o.last=phaseAt(f,1).score.join()===boxScore(f).score.join();window.ot641=list;return o})()""")
 for k,v in r.items():print('  ',k,v)
 assert not r['level'] and not r['books'] and not r['clock'] and not r['same'] and r['gap']<.01 and .02<r['ot']/r['n']<.12 and 6<r['pts']<13 and r['timers'][0].startswith('Q4 · 0:01') and r['timers'][1].startswith('OT · 5:00') and r['timers'][2]=='OT · 2:30' and r['last'],r
 # Played live: from the last minute of a level game into overtime, then calls that move the end both ways.
 r=q(r"""(()=>{if(p.lot)exitLot();closeAll();G.weather='Clear';visitAt(L.court);G.h=11;G.flags.motives=G.flags.biology=G.flags.accidents=false;const f0=createPersonalGame('court','pickup');let f;for(let n=0;n<900;n++){f={...f0,actions:{},box:null,pace75:null,seed:mix69(n,99)};if(count641(f,boxScore(f)))break}
  f.start=now();f.end=now()+f.hours;const h0=now();beginLeague(f,true,false);const m=liveMatch(),q=p.q[0],T0=q.total;q.elapsed=2385;let back=0,last=0,jumps=0,maxT=0;const seen=new Set();
  for(let i=0;i<40000&&liveMatch()===m;i++){const e=m.slice.elapsed;matchAdvance(q,.05);if(liveMatch()!==m)break;if(m.slice.elapsed<e-.001)back++;if(m.slice.elapsed>e+1)jumps++;q.elapsed+=.05;seen.add(m.slice.timer.split(' ')[0]);if(i%331===0&&m.slice.u<window587(m.slice)){matchInput(i%2?'e':'r')}maxT=Math.max(maxT,q.total);if(q.elapsed>=q.total)break}
  matchHUD();const lines=[T0,back,jumps,[...seen],abs(q.total-seconds63(m.f))<.01,q.total===m.seconds,document.querySelector('#match-hud').innerText.includes('OT')||m.slice.timer.startsWith('OT')];
  matchInput(' ');let n=0;while(liveMatch()&&n++<4000)simulate(.05);const c=current(),b=boxScore(m.f);const t=$('panel').innerText;return [...lines,c?.id,b.score[0]!==b.score[1],/overtime/i.test(t)===!!count641(m.f,b),t.includes('OT'),+(now()-h0).toFixed(2),fit349()]})()""")
 print('Live',r);assert r[0]>2400 and r[1]==0 and r[2]<=1 and 'OT' in r[3] and r[4] and r[5] and r[7]=='finalScore' and r[8] and r[9] and r[12]==0,r
 r=q(r"""(()=>{closeAll();let more=0,less=0;for(let n=0;n<14;n++){const f={id:'court',day:9,names:['A','B'],mode:'pickup',power:0,seed:n<7&&ot641[n]?ot641[n].seed:mix69(n,5),actions:{},hours:1.5,squad386:'man'};const m={f,playing:true,seconds:seconds63(f)},q={elapsed:900,total:m.seconds,duration:1.5,live:{}},ratio=q.duration/q.total;
  for(let i=70;i<160;i+=2){f.actions[i]={choice:i%4?1:0};f.box=null;const was=q.total;sync641(q,m);if(q.total>was)more++;if(q.total<was)less++;if(abs(q.elapsed-900)>.001||abs(q.duration/q.total-ratio)>1e-9)return 'moved'}}
  return [more,less]})()""")
 print('End moved later, earlier',r);assert r!='moved' and r[0]>=1 and r[1]>=1,r
 # Public games from today on; games already played keep their score. Old saves start tomorrow.
 r=q(r"""(()=>{const day=G.day;G.league.overtime641=day;let tie=null;for(let d=day;d<day+900&&!tie;d++){const f=dayFixture('court',d);if(count641(f,boxScore(f)))tie=f}const old=boxScore({...tie,box:null,pace75:null,day:day-1});const past=[old.score[0]===old.score[1],old.splits.length];
  const on=phaseAt(tie,.97).timer;saveGame('ot641',true);const raw=store.json('ot641');delete raw.league.overtime641;const g=readState(raw),h=readState(store.json('ot641'));return [past,on,g.league.overtime641>day,h.league.overtime641===day,boxScore({id:'court',mode:'pro',actions:{},seed:ot641[0].seed,power:0}).score.length]})()""")
 print('Public, saves',r);assert r[0]==[True,4] and r[1].startswith('OT') and r[2] and r[3],r
 r=q(r"""(()=>{const t=(id,n)=>{let k=0;for(let i=0;i<n;i++){const f={id,day:9,names:['A','B'],mode:'pickup',power:0,seed:mix69(i,7),actions:{},hours:1.5,squad386:'man'};k+=boxScore(f).splits.length;phaseAt(f,.999)}return k/n};return ['pitch','icePark','stadium','flagField','diamonds'].map(id=>[id,t(id,12),leagueDefs[id].periods])})()""")
 print('Other sports untouched',r);assert all(a==b for _,a,b in r),r
 pg.close()
if __name__=='__main__':
 try:main();assert not errors,errors;print('PASS · overtime, books, clock, live, calls, public, saves, other sports')
 finally:browser.close();pl.stop()
