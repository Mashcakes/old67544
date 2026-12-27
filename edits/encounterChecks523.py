"""Officer decisions, real HUD input and announcements. Run against a fresh assembly."""
from addressChecks522 import BOOT, UNIT, ROOM, open_city, pl, browser, errors
import sys
from pathlib import Path

CHECKS='''window.order523=(distance=9,quiet=false,armed=false,inside=false)=>{
 if(inside)address522('diner');else meet521(distance);
 if(quiet)for(const a of G.local.log[0].statements)if(!a.unit)a.failed=true;
 if(armed)toggleHolster();
 let i=0;while(i++<700&&G.heat&&!heard523())simulate(.05);
 const err=frame54(0);return [heard523(),!!G.officerOrdered,G.heat,!!p.armed,err]
};
window.outcome523=(n=600)=>{
 let i=0,voices=[],notices=[],flicker=0;const t=toast;
 try{toast=(s,c)=>{notices.push(s);t(s,c)};
 while(G.heat&&!inFacility()&&!ui.length&&i++<n){
   simulate(.05);const m=heard523();if(m&&voices.at(-1)!==m)voices.push(m);
   if(!!G.heat&&!!m&&!G.officerOrdered&&!exchange)flicker++
  }
 }finally{toast=t}
 const err=frame54(0);rate=0;
 return [voices,notices,G.stat.arrests,G.heat,!!held339(),G.fines.length,G.points,flicker,err]
};
window.check523=()=>{
 const el=$('helpbar'),b=el.getBoundingClientRect(),bad=[];
 if(!b.height||b.x<0||b.y<0||b.right>W+1||b.bottom>H+1||getComputedStyle(el).visibility==='hidden'||!el.querySelector('.spoken523'))bad.push(['caption',b.x,b.y,b.width,b.height]);
 for(const name of ['status','rate','tr','nav','state443','maneuver389','speed','cruise517','shortcuts','mood','touch-buttons','stick','radar-btn','queue','toast']){
  const a=$(name);if(!a||getComputedStyle(a).visibility==='hidden')continue;
  const r=a.getBoundingClientRect(),w=Math.min(r.right,b.right)-Math.max(r.left,b.left),h=Math.min(r.bottom,b.bottom)-Math.max(r.top,b.top);
  if(w>1&&h>1)bad.push([name,+w.toFixed(1),+h.toFixed(1)])
 }
 if(el.scrollWidth>el.clientWidth+1||el.scrollHeight>el.clientHeight+1)bad.push('overflow');
 return [gl.getError(),bad]
};0'''

def tests(touch):
 pg,q=open_city(touch)
 try:
  q(BOOT);q(UNIT);q(ROOM);q(CHECKS)
  if not touch:
   for quiet,dist in [(False,9),(True,9),(False,-8)]:
    x=q(f"[order523({dist},{str(quiet).lower()}),outcome523()]");print('Outcome',quiet,dist,x,flush=True)
    v=x[1];assert x[0]==['stop',True,1,False,0] and v[2:]==[int(not quiet),0,False,0,0,0,0] and v[0][-1]==('clear' if quiet else 'arrest') and not any(s.startswith(('Officer:','Fear realized')) for s in v[1]),x
   v=q('''order523(-8);let o=G.officers[0],t=G.local.trail,a=G.people.nia;Object.assign(a,{lot:'library'});const x=coords(p);let y=[];
     for(const kind of ['still','turn','toward','wrong','weak','yield','blocked','run']){
      Object.assign(p,x,{a:0});o.warn523=null;o.lunge339=0;t.person=kind==='wrong'?'':p.id;const e=G.local.log.find(e=>e.id===t.id);e.level=kind==='weak'?1:2;
      G.surrender=kind==='yield';let total=0;roll339=0;Object.assign(a,{lot:'library'});
      for(let i=0;i<28;i++){
       runAnim=.9;worldTime+=.05;if(kind==='turn')p.a+=.16;else if(kind==='toward')p.z+=.21;else if(kind!=='still')p.z-=.21;
       Object.assign(o,{x:p.x,z:p.z+1.97,lot:'',a:0});if(kind==='blocked')Object.assign(a,{lot:'',x:p.x,z:p.z+.9});
       let v=contact523(o,dist(o,p),.05);if(v===2){total=i+1;break}
      }y.push(total)
     }[y,G.local.log.filter(e=>e.tackle339).length,frame54(0)]''');print('Measured travel, warning and context',v,flush=True)
   assert not any(v[0][:-1]) and v[0][-1]>=16 and v[1:]==[1,0],v
   t=q('''scene515();const el=$('toast');el.replaceChildren();toast('Walking home.');el.replaceChildren();toast('Walking home.');let quiet=!el.children.length;toast('Receipt · $15');el.replaceChildren();toast('Receipt · $15');let receipt=!!el.children.length;toast('Press again to confirm.');let urgent=el.lastElementChild.getAttribute('role');[quiet,receipt,urgent,gl.getError()]''');assert t==[True,True,'alert',0],t
  sizes=[(320,568),(375,812),(390,844),(568,320),(667,375),(844,390),(818,542),(768,1024)] if touch else [(1366,800),(1024,668),(900,557),(820,500)]
  failures=[]
  for room in (False,True):
   state=q('order523(9,false,false,'+str(room).lower()+')');assert state[0]=='stop',state
   for w,h in sizes:
    pg.set_viewport_size({'width':w,'height':h});pg.wait_for_timeout(135)
    r=q('''let bad=[];for(const k of ['stop','lower','put','check','arrest','clear']){voice523=null;say523(k);updateHUD();const z=check523();if(z[0]||z[1].length)bad.push([k,z])}voice523=null;say523('stop');updateHUD();bad''')
    if r:failures.append((room,w,h,r[:2]))
    if '--shots' in sys.argv and w in [320,375,1024,568]:
     Path('.tmp/qa41').mkdir(parents=True,exist_ok=True);pg.screenshot(path=f'.tmp/qa41/order{w}-{room}.png')
  print('Layout issues',touch,failures[:6]);assert not failures,failures
  state=q('order523(-8,false,true)');assert state[0] in ['lower','stop'] and state[3],state
  if touch:pg.locator('#touch-buttons [data-touch="e"]').tap()
  else:pg.keyboard.press('e')
  out=q('''let y=[G.surrender,p.armed,!!strike515,frame54(0)],e=outcome523();[y,e]''');print('Comply',touch,out)
  assert out[0]==[True,False,False,0] and out[1][2:]==[1,0,False,0,0,0,0],out
  print('PASS ·','touch' if touch else 'desktop',len(sizes)*12,'sized captions, compliant arrest and no resistance')
 finally:pg.close()

if __name__=='__main__':
 try:
  for touch in (False,True):tests(touch)
  assert not errors,errors
 finally:browser.close();pl.stop()
