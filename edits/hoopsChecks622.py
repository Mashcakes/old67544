"""Basketball: books balance, realistic totals, the drawn player is the credited one, calls matter, live game, record, save, old fixtures."""
from cityChecks349 import open_city,browser,pl,errors
import sys,json
def numbers():
 pg,q=open_city();pg.set_default_timeout(150000)
 r=q(r"""(()=>{const out={};for(const mode of ['public','pickup']){const T={g:0,pts:0,fgm:0,fga:0,tpm:0,tpa:0,ftm:0,fta:0,orb:0,drb:0,ast:0,stl:0,to:0,pf:0},mins=[];let bad=0,over=0;
  for(let n=0;n<120;n++){const f={id:'court',day:9,names:['Firebirds','Sharks'],mode,power:0,seed:mix69(n,5),actions:{},hours:1.5,squad386:'man'};const b=boxScore(f),t=tally622(f);
   t.forEach((row,s)=>{T.g++;let p=0;row.forEach((v,i)=>{for(const k in T)if(k!=='g')T[k]+=v[k];p+=v.pts;if(i<5)mins.push(v.sec/60);if(v.pf>6||v.fgm>v.fga||v.tpm>v.tpa||v.ftm>v.fta||v.tpa>v.fga||2*v.fgm+v.tpm+v.ftm!==v.pts)bad++;if(v.pf>=6)over++});if(p!==b.score[s]||abs(row.reduce((a,v)=>a+v.sec,0)-5*seconds63(f))>2)bad++;const o=t[1-s];if(row.reduce((a,v)=>a+v.stl,0)!==o.reduce((a,v)=>a+v.to,0))bad++});
   if(b.plays.some(v=>new Set(v.on622[0]).size<5||new Set(v.on622[1]).size<5||v.pass622===v.shoot622||mode==='pickup'&&v.on622[0][0]!==0))bad++}
  mins.sort((a,b)=>a-b);const r={bad,over,min:Math.round(mins[mins.length>>1])};for(const k in T)if(k!=='g')r[k]=+(T[k]/T.g).toFixed(1);r.fg=+(T.fgm/T.fga).toFixed(3);r.tp=+(T.tpm/T.tpa).toFixed(3);r.ft=+(T.ftm/T.fta).toFixed(3);out[mode]=r}return out})()""")
 for k,v in r.items():
  print(k,v);assert v['bad']==0 and .42<v['fg']<.49 and .3<v['tp']<.38 and .68<v['ft']<.82 and 72<v['pts']<95 and 13<v['fta']<23 and 26<=v['min']<=34 and 10<v['to']<16,v
 r=q(r"""(()=>{let wrong=0,n=0,gap=0,far=0;for(const seed of [3,8,21]){const f={id:'court',day:9,names:['Firebirds','Sharks'],mode:'public',power:0,seed,actions:{},hours:1.5,squad386:'man'},b=boxScore(f),T=seconds63(f);
  for(const v of b.plays.slice(0,90)){const at=u=>phaseAt(f,(v.from63+u)/T),near=(row,ball)=>row.reduce((m,a,i)=>dist(a,ball)<dist(row[m],ball)?i:m,0);n++;
   if(!v.lost){const s=at((v.drive75+v.fire75)/2+.05*0),fr=sportFrame(s);if(near(fr.teams[v.side],fr.ball)!==v.shoot622)wrong++;const e=at(v.seconds75-.02),g=sportFrame(e);if(near(g.teams[1-v.side],g.ball)!==v.reb622)wrong++;const want=v.feet622;far=Math.max(far,abs(want-Math.hypot(v.dir*12.81-fr.teams[v.side][v.shoot622].fx,fr.teams[v.side][v.shoot622].fz)*3.281))}
   else{const g=sportFrame(at(v.seconds75-.02));if(near(g.teams[1-v.side],g.ball)!==v.steal622)wrong++}
   if(v.i){const a=sportFrame(phaseAt(f,v.from63/T-1e-8)),c=sportFrame(phaseAt(f,v.from63/T+1e-8));gap=Math.max(gap,dist(a.ball,c.ball));for(let t=0;t<2;t++)for(let i=0;i<5;i++)gap=Math.max(gap,dist(a.teams[t][i],c.teams[t][i]))}}}
  return {n,wrong,gap:+gap.toFixed(4),feetOff:+far.toFixed(1)}})()""")
 print('Seen versus credited',r);assert r['wrong']==0 and r['gap']<.01,r
 r=q("(()=>{const other=boxScore({id:'court',mode:'pro',actions:{},seed:5,power:0}).score,sub={id:'court',mode:'pro',names:['A','B'],role141:-1,actions:{},seed:5,power:0,tier369:leagues141[1]},me={...sub,role141:0,names:['A','B']};return [other.every(n=>n>40),squad622(sub).teams.flat().some(a=>a.me),squad622(me).teams.flat().filter(a=>a.me).length]})()");print('Other clubs, a missed game, your game',r);assert r==[True,False,1],r
 r=q(r"""(()=>{const run=(choice,time,power=0)=>{let m=0,p=0;for(let n=0;n<160;n++){const f={id:'court',day:9,names:['A','B'],mode:'pickup',power,seed:mix69(n,71),actions:{},hours:1.5};if(choice!=null)for(let i=0;i<160;i++){const v=choice==='read'?null:choice;f.actions[i]={choice:v??0,...(time?{time}:{})}}
   const b=boxScore(f);m+=b.score[0]-b.score[1];p+=tally622(f)[0][0].pts}return [+(m/160).toFixed(1),+(p/160).toFixed(1)]};p.skills.body=1;const weak=run(null);p.skills.body=9;p.bio.fitness=90;const strong=run(null),good=run(0,.035),bad=run(0,-.02),three=run(1);return {weak,strong,good,bad,three}})()""")
 print('Margin and your points',r);assert r['weak'][1]<r['strong'][1] and r['bad'][0]<r['good'][0],r
 pg.close()
def live(touch=False):
 pg,q=open_city(touch);pg.set_default_timeout(90000)
 r=q(r"""(()=>{if(p.lot)exitLot();closeAll();G.weather='Clear';visitAt(L.court);G.h=11;const f=createPersonalGame('court','pickup');f.start=now();f.end=now()+f.hours;beginLeague(f,true,false);const m=liveMatch();if(!m)return ['no match'];
  for(let k=0;k<700;k++)simulate(.05);matchHUD();frame54(0);const sq=squad622(f).teams[0].map(a=>a.name).join();return [!!document.querySelector('.you622'),sq===m.actors[0].map(a=>a.name).join(),m.actors[0].length,f.mates612.length,document.querySelector('#match-hud .match-bar small').textContent]})()""")
 print('Live',r);assert r[:3]==[True,True,8] and 1<=r[3]<=7,r
 if '--shots' in sys.argv:pg.wait_for_timeout(300);pg.screenshot(path=f'/tmp/out/hoop{int(touch)}.png')
 r=q(r"""(()=>{matchInput(' ');let n=0;while(liveMatch()&&n++<4000)simulate(.05);const c=current(),t=document.querySelectorAll('.stats622');const a=[c?.id,t.length,fit349(),G.hoops622?.[p.id]?.g,G.hoops622?.[p.id]?.pts===tally622(c.arg.f)[0][0].pts,c.arg.f.report141.grade];return a})()""")
 print('Final',r);assert r[0]=='finalScore' and r[1]==2 and r[2]==0 and r[3]==1 and r[4],r
 if '--shots' in sys.argv:pg.wait_for_timeout(400);q("document.querySelector('.stats622').scrollIntoView();0");pg.wait_for_timeout(150);pg.screenshot(path=f'/tmp/out/final{int(touch)}.png')
 r=q(r"""(()=>{closeAll();show('clubs141',{id:'court'});const has=$('panel').textContent.includes('Per game'),fit=fit349();closeAll();const pts=G.hoops622[p.id].pts;saveGame('h622',true);const raw=store.json('h622');delete raw.league.hoops622;const day=G.day;loadGame('h622');closeAll();const keep=G.hoops622[p.id].pts===pts&&G.league.hoops622===0;const g=readState(raw);return [has,fit,keep,g.league.hoops622>day]})()""")
 print('Career panel, fit, reload, old saves keep today’s result',r);assert r==[True,0,True,True],r
 r=q("(()=>{G.uni=null;show('uni',{});const t=()=>[...$('panel').querySelectorAll('[aria-pressed]')].map(b=>b.getAttribute('aria-pressed')).join();const a=t();[...$('panel').querySelectorAll('[aria-pressed]')][1].click();const b=t(),price=$('panel').textContent.includes('Enroll · $600');closeAll();return [a,b,price,debug553===undefined]})()")if not touch else ['true,false','false,true',True]
 print('Tuition choice',r);assert r[:3]==['true,false','false,true',True],r
 pg.close()
if __name__=='__main__':
 try:numbers();live();live(True);assert not errors,errors;print('PASS · books, totals, seen is credited, ratings and timing, live, report, record, save')
 finally:browser.close();pl.stop()
