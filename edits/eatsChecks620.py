"""Vylo ages, screening, parole, bicycle deliveries, weekly pay floor, one brand; then the timed release."""
from cityChecks349 import open_city,browser,pl,errors
import sys
def vylo():
 pg,q=open_city();pg.set_default_timeout(90000)
 q("Object.assign(residentCard(),{license:33});closeAll();G.h=11;0")
 r=q("""(()=>{const c=G.cars.find(c=>c.own),bike={type:22,own:true,hp:100},moto={type:20};const out={};
  for(const age of [17,18,19,21,24,25]){p.f.age=age;out[age]=['ride','meal'].map(k=>k==='ride'?why620(k,c).includes('25'):[bike,moto,c].map(v=>/^(You must be|Deliver by)/.test(why620(k,v))).map(Number).join(''))}
  p.f.age=30;const none=why620('meal',c);apply620();const wait=why620('meal',c),keep=[saveGame('v620',true),loadGame('v620'),screen620()][2];closeAll();advance(4.1);const ok=[why620('meal',c),why620('ride',c)];return {out,none,wait,keep,ok}})()""")
 print('Ages (blocked: ride, [bicycle motorcycle car]) and screening',r)
 assert r['out']=={'17':[True,'111'],'18':[True,'011'],'19':[True,'001'],'21':[True,'000'],'24':[True,'000'],'25':[False,'000']} and 'application' in r['none'] and 'progress' in r['wait'] and r['keep']=='wait' and r['ok']==['',''],r
 r=q("""(()=>{G.mode='parole';G.parole.free=false;const c=G.cars.find(c=>c.own),s=supervised219(),a=[!!s,why620('ride',c),why620('meal',c)];G.mode='free';return a})()""");print('On parole',r);assert r[0] and 'supervision' in r[1] and r[2]=='',r
 r=q("""(()=>{if(p.lot)exitLot();const spots=[L.cafe,L.diner,L.bodega,L.union];for(const l of spots){Object.assign(p,freeFoot(coords(L[l.id].entry)),{lot:''});const c=makeCar(nextCarId(),22,p.x+1,p.z,0,'#48a');c.own=true;G.cars.push(c);p.ride=0;
   for(let k=0;k<8;k++){const o=offers351(c);if(o.length){const v=o[0];take351(v,c);if(!G.task)return ['refused',issue351('meal',c)];sitIn(c);taskTick(.05);const done=[];for(let i=0;i<2;i++){const s=stepGoal();c.km=(c.km||0)+dist(c,s)/1000;Object.assign(c,{x:s.x,z:s.z,a:s.a,s:0});Object.assign(p,coords(c));taskTick(.05);done.push(whyStop351(G.task));transfer351(G.task,true)}return ['ok',o.length,o.every(v=>v.kind==='meal'),Math.round(dist(L[v.from],L[v.to])),done,!G.task,driverLog351()[0].paid>0]}advance(.5);closeAll()}
   leaveCar(true);p.ride=0}return ['none']})()""");print('Bicycle order, start to finish',r);assert r[0]=='ok' and r[2] and r[3]<900 and r[4]==['',''] and r[5] and r[6],r
 r=q("""(()=>{const b=board351();b.log=[{owner:p.id,day:G.day,paid:5,tip:1,mins:60,meters:16093,kind:'meal'}];const need=floor620(b.log),gap=gap620(p.id,G.day,G.day),c=G.cash;let d=G.day;while(d%7)d++;b.log[0].day=d;guarantee620(d);const once=G.cash-c;guarantee620(d+1);const more=G.cash-c-once;b.log=[];return [+need.toFixed(2),gap,once,more,date227(G.day).getUTCFullYear()]})()""");print('Pay floor: owed, short, paid, next day, year',r);assert abs(r[0]-(23.98 if r[4]<2027 else 24.68))<.02 and r[1]==r[2]==round(r[0]-4) and r[3]==0,r
 r=q("(()=>{const out=[];if(!appOn('Orders'))handUnit().data.apps.push('Orders');for(const [n,a] of [['partner351',{tab:'offers'}],['partner351',{tab:'earn'}],['orders',{}]]){show(n,a);out.push(fit349(),$('panel').textContent.includes('QuickCart'))}return [...out,$('panel').textContent.includes('Deliver with Vylo Eats')]})()");print('Panels',r);assert r==[0,False,0,False,0,False,True],r
 pg.close()
def sport():
 pg,q=open_city();pg.set_default_timeout(90000)
 r=q("""(()=>{const out={};for(const id of ['court','pitch','icePark','flagField','stadium']){const f=n=>({id,day:G.day,names:['A','B'],mode:'pickup',power:0,seed:mix69(n,621),actions:{},hours:1});const play=(n,time)=>{const m=f(n),d=rules63(m),N=d.turns*d.periods;for(let i=0;i<N;i++)m.actions[i]={choice:0,...(time?{time}:{})};const s=boxScore(m).score;return s[0]-s[1]};
  const avg=t=>{let v=0;for(let n=0;n<240;n++)v+=play(n,t);return +(v/240).toFixed(1)};out[id]=[avg(-.02),avg(0),avg(.035)]}return out})()""");print('Average margin: missed, untimed, perfect',r)
 for k,v in r.items():assert v[0]<v[1]<v[2],(k,v)
 r=q("""(()=>{if(p.lot)exitLot();closeAll();const d=leagueDefs.court,f={id:'court',day:G.day,start:now(),end:now()+d.hours,names:['A','B'],mode:'pickup',power:0,seed:77,actions:{},hours:d.hours};beginLeague(f,true,false);const m=liveMatch();if(!m)return 'no match';let n=0;while(!(m.slice?.u>.02&&m.slice.u<window587(m.slice))&&n++<400)simulate(.05);
  matchInput('e');matchHUD();const meter=!!document.querySelector('.release621');let k=0;while(abs(marker621()-.76)>.02&&k++<200)worldTime+=.01;matchInput('e');const c=m.f.actions[m.slice.index],grade=c.grade,line=document.querySelector('#match-hud .match-bar b').textContent;matchInput('r');return [meter,grade,line,c.choice,!document.querySelector('.release621'),m.slice.index]})()""")
 print('Live release: meter, grade, line, locked play, meter gone',r);assert r[0] and r[1]==3 and any('Perfect '+w in r[2] for w in ('release','contest','screen')),r;assert r[3]==0 and r[4],r
 if '--shots' in sys.argv:
  q("(()=>{const m=liveMatch(),i=m.slice.index;let n=0;while(liveMatch()&&(m.slice.index===i||m.slice.u<.02||m.slice.u>window587(m.slice))&&n++<4000)simulate(.05);matchInput('r');matchHUD();frame54(0);0})()");pg.wait_for_timeout(300);pg.screenshot(path='/tmp/out/release.png')
  q("(()=>{p.q=[];closeAll();show('partner351',{tab:'offers'})})();0");pg.wait_for_timeout(300);pg.screenshot(path='/tmp/out/vylo.png');q("closeAll();show('orders',{});0");pg.wait_for_timeout(400);pg.screenshot(path='/tmp/out/eats.png')
 pg.close()
if __name__=='__main__':
 try:vylo();sport();assert not errors,errors;print('PASS · ages, screening, parole, bicycle, pay floor, brand, release')
 finally:browser.close();pl.stop()
