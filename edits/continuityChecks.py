"""Round-trip real saves without ticking the world between measurements."""
from filmChecks import city,pl,browser,errors
import sys

def run():
 a,q=city((393,831),True)
 try:
  init=q('''closeAll();G.house=['me','nia'];G.active='nia';p=G.people.nia;G.flags.biology=G.flags.motives=G.flags.emotions=true;G.flags.socialEvents=false;G.day=214;G.h=23.604231;G.cash=0;G.bank=3715.24;G.bills=83;G.saveCents91=.37;
  let i=0;for(const k of G.house){const a=G.people[k];a.job=null;a.xp=111.25+i;a.lastAuto=now()-.12;a.interestXP=19.5;a.purse=157.4-i;Object.assign(a.need,{energy:13.7501-i,water:0,bladder:48.75,hygiene:61.22,fun:72.3});a.hp=i?73:.406;a.wishes[0].v=1.375;Object.assign(a.bio,{stress:34.125,cycleDay:5,stamina:34.76,battery:77.375});a.feel={span:.059,pool:{happy:11.13,sad:26.4}};moodlet('happy','Celebration',4,113.4,a);a.mem=[];for(let j=0;j<70;j++)logMemory('Memory '+(j+1),'content',a);i++}
  const snap=()=>[G.active,G.day,G.h,G.seed,G.cash,G.bank,G.bills,G.saveCents91,...G.house.map(k=>{let a=G.people[k],m=mood(a);return [a.id,a.purse,a.xp,a.job,a.lastAuto,a.interestXP,a.gauge,a.hp,a.skills,a.need,a.moods,m.e,m.v,a.bio,a.feel,a.mem.length,a.mem[0].t,a.wishes[0].v,head241(a.f)]})];window.snap242=snap;
  const v=snap();for(const [id] of slots181)if(!saveGame(id,true))throw Error('save');[v,store.get(AUTO).length,gl.getError()]''')
  assert not init[2]
  for i in range(5):
   test=q(f'''G.cash=188;G.bank=0;p.moods=[];p.feel={{}};loadGame(slots181[{i}][0]);rate=0;snap242()''')
   if init[0]!=test:
    for j,(x,y) in enumerate(zip(init[0],test)):
     if x!=y:print(j,[(k,z,w) for k,(z,w) in enumerate(zip(x,y)) if z!=w] if type(x)==list else (x,y))
    raise AssertionError('snapshot changed')
  print('PASS · five slots, two residents, funds, needs, moods, health, memory, fractional progress and explicit unemployment',init[1],flush=True)
  result=q('''show('saves',{load:true});const h=$('panel'),b=h.querySelector('.brief242'),l=b.innerText;let i=0,parse=store.json;store.json=function(...args){i++;return parse.call(this,...args)};redraw();redraw();store.json=parse;[l,i,h.scrollWidth-h.clientWidth,gl.getError()]''');assert 'Nia' in result[0] and result[1:]==[0,0,0],result
  if '--shots' in sys.argv:a.wait_for_timeout(271);a.screenshot(path='.tmp/slots242.jpg',quality=90)
  x=q('''closeAll();const row=store.json(AUTO);delete row.people.me.f.scalp241;delete row.people.nia.f.scalp241;startWorld(readState(row),true);rate=0;const t=G.house.map(k=>head241(G.people[k].f).mm);G.flags.motives=G.flags.socialEvents=false;G.flags.biology=false;advance(.45);const initial=G.house.map(k=>head241(G.people[k].f).mm);G.flags.biology=true;G.h=23.93;advance(.1);const grown=G.house.map(k=>head241(G.people[k].f).mm);let x=JSON.parse(encode147());startWorld(readState(x),true);rate=0;[t,initial,grown,G.house.map(k=>head241(G.people[k].f).mm),gl.getError()]''');assert x[0]==x[1] and x[2]==x[3] and all(g>b for g,b in zip(x[2],x[0])) and not x[-1],x
  print('PASS · slot cache, old profiles, growth paused and resumed, midnight and reload',x,flush=True)
 finally:a.close()
if __name__=='__main__':
 try:run();assert not errors,errors
 finally:browser.close();pl.stop()