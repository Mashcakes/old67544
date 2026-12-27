"""One city date per daily, independent resident saves, no duplicate rewards."""
import sys
from filmChecks import city,pl,browser,errors

start='''G.flags.socialEvents=G.flags.motives=G.flags.biology=G.flags.aging=G.flags.traffic=G.flags.rent=false;
 trafficTick(.05);visitAt(L.home);enterLot('home');closeAll();G.seed=2391;G.day=214;G.h=23.93;
 G.house.push('nia');Object.assign(G.people.nia,{lot:p.lot,x:p.x,z:p.z+.6});
 handUnit().data.apps.push('Playbay');handUnit(true).data.apps.push('Playbay');
 window.b236=()=>{let o=current().arg;return p.play231.games[o.game231][o.mode231]};
 window.start236=pc=>{closeAll();if(pc){show('computer');if(!workspace83())$('panel').querySelector('.glass482 button.primary')?.click();openApp83(workspace83().arg,'Playbay')}else launch230('Playbay')};
 window.fit236=()=>{const r=$('panel'),e=r.querySelector('.device-scroll')||$('windowPane83')||r;
 let b=$('grid231'),box=x=>x.getBoundingClientRect(),cells=b?[...b.children]:[];
 return [e.scrollWidth-e.clientWidth,r.scrollWidth-r.clientWidth,e.scrollHeight-e.clientHeight,Math.floor(Math.min(...cells.map(c=>box(c).width),500)),gl.getError()]};
 window.pair236=()=>{let b=b236(),c=$('grid231').children,i=b.first<0?b.turns.indexOf(0):b.first;
 if(b.first<0)c[i].click();c[b.tiles.findIndex((v,j)=>v===b.tiles[i]&&i!==j)].click();return b.moves};
 window.finish236=()=>{let b=b236(),cells=$('grid231').children;
 if(b.game){for(let t=0;t<9&&!b.won;t++)pair236()}
 else for(let i=0;i<b.tiles.length;i++)for(let j=0;j<4&&!b.won&&turn231(b.tiles[i],b.turns[i])!==b.tiles[i];j++)cells[i].click();
 let g=p.play231.games[b.game];return [b.day,b.won,g.last,g.streak,g.wins,g.best,gl.getError()]};start236(false)'''

def carry():
 a,q=city((390,824),True);a.set_default_timeout(4700);panel=a.locator('#panel')
 def tap(name):panel.get_by_role('button',name=name,exact=True).first.tap()
 def shot(label):
  if '--shots' in sys.argv:a.wait_for_timeout(201);a.screenshot(path='.tmp/'+label+'236.jpg',quality=90)
 try:
  q(start);tap('Postcard Pairs · Daily · 8 min');assert q('[G.day,b236().day,pair236(),$("tries231").innerText]')==[215,214,1,'1 try']
  tap('Back to games');shot('carry');t=q('now()');tap('Postcard Pairs · Daily · 8 min');seed=q('b236().seed');assert abs(q('now()')-t-8/60)<1e-6
  assert q("pair236();let b=b236();$('grid231').children[b.turns.indexOf(0)].click();let n=b.first;closeAll();let e=reload54();switchMember('nia');start236(true);[p.id,e,!!p.play231.games[1].daily,G.people.me.play231.games[1].daily.first===n]")==['nia',0,False,True]
  tap('Postcard Pairs · Daily · 8 min');assert q('[b236().seed,b236().moves,finish236()]')==[seed,0,[215,True,215,1,1,8,0]]
  q("switchMember('me');start236(true);window.t236=now()");tap('Postcard Pairs · Resume daily');assert q('''[b236().seed,b236().moves,b236().first>=0,now()===t236,finish236()]''')==[seed,1,True,True,[215,True,215,1,1,8,0]]
  tap('Games');tap('Postcard Pairs · Resume Dec 31');assert q('[b236().moves,now()===t236,finish236()]')==[1,True,[214,True,215,2,2,8,0]]
  q('start236(false)');tap('Records');shot('records');assert panel.locator('.ranks236>div').count()==2 and panel.locator('.won236').count()==2
  tap('Games');tap('Postcard Pairs · Daily result');assert q('''let t=now(),n=p.skills.logic;win231(b236());let g=p.play231.games[1];closeAll();let x=reload54();[x,p.play231.games[1].streak,p.play231.games[1].wins,Math.abs(t-now())<.002,Math.abs(p.skills.logic-n)<.001,G.people.nia.play231.games[1].streak,gl.getError()]''')==[0,2,2,True,True,1,0]
  print('PASS · Dec 31 → Jan 1, same seed, two residents, phone → desktop, reload, out-of-order wins and no double credit',flush=True)
  q('''start236(false);G.day=216;redraw()''');tap('Night Line · Daily · 8 min');q('''G.day=217;start236(true)''');tap('Night Line · Daily · 8 min');q('''G.day=218;start236(false);window.t236=now()''');tap('Night Line · Daily · 8 min');tap('Cancel')
  assert q('let g=p.play231.games[0];[g.daily.day,g.carry236.day,now()===t236]')==[217,216,True]
  tap('Night Line · Daily · 8 min');tap('Replace');assert q('[b236().day,p.play231.games[0].carry236.day,Math.abs(now()-t236-8/60)<.001]')==[218,217,True]
  print('PASS · public date rollover, replacement confirmation and cancellation',flush=True)
 finally:a.close()

def fit():
 a,q=city((668,340),True);a.set_default_timeout(4250);panel=a.locator('#panel')
 def tap(k):panel.get_by_role('button',name=k,exact=True).first.tap()
 try:
  q(start);tap('Night Line · Daily · 8 min');tap('Fix one · +4 turns')
  for w,h in [(668,340),(568,320),(736,388),(320,712),(390,844)]:
   a.set_viewport_size({'width':w,'height':h});a.wait_for_timeout(180);x=q('fit236()');print(w,x,flush=True);assert not x[0] and not x[1] and x[2]<=2 and x[3]>=34 and not x[-1],x
  assert q('finish236()')[1];tap('Save to Jotpad');tap('Save note')
  assert q('''G.paper228.cards.some(c=>c.title==='Night Line'&&c.body.startsWith('Dec 31, 2026 · Daily')&&c.body.includes('Rowan'))''')
  a.set_viewport_size({'width':938,'height':714});q('start236(true)');tap('Postcard Pairs · Quick · 5 min')
  panel.locator('[data-square231="0"]').focus();a.keyboard.press('ArrowRight');a.keyboard.press('Enter');assert q('b236().first')==1
  assert q('''let b=b236();$('grid231').children[b.tiles.findIndex(t=>t!==b.tiles[1])].click();$('grid231').querySelectorAll('.flipped231').length''')==2
  tap('Minimize');tap('Playbay');a.wait_for_timeout(920);assert q('''[$('grid231').querySelectorAll('.flipped231').length,b236().moves,fit236().slice(0,3)]''')==[0,1,[0,0,0]]
  tap('Abandon');tap('Abandon');assert q('!p.play231.games[1].quick')
  print('PASS · landscape and portrait boards, note export, keyboard, mismatch timeout, minimized window and abandon',flush=True)
 finally:a.close()

if __name__=='__main__':
 try:
  if 'fit' not in sys.argv:carry()
  if 'carry' not in sys.argv:fit()
  assert not errors,errors
 finally:browser.close();pl.stop()
