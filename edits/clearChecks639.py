"""Wrecks, abandoned cars and their drivers: cleared by the tow desk, medical help first, own car untouched, traffic kept up; ambulances under load; HUD focus."""
from cityChecks349 import open_city,browser,pl,errors
import policeChecks627 as P
SET=r"""window.go639=(s=3)=>{boot627(s);G.flags.streetLife=G.flags.accidents=true;Object.assign(p,freeFoot(coords(L.library.entry)),{lot:''});step639(3)};
 window.step639=(sec,f)=>{for(let i=0;i<sec*20;i++){p.hp=100;simulate(.05);if(ui.length)closeAll();if(f&&f(i))return +(i/20).toFixed(0)}return -1};
 window.near639=()=>G.cars.filter(c=>c.ai&&!busy639(c)&&!c.deck88&&c.type<8&&!checkCurb(c).reason?.includes('lot')).sort((a,b)=>dist(a,p)-dist(b,p));
 window.there639=c=>G.cars.includes(c)&&!c.removed;0"""
def main():
 pg,q=open_city();pg.set_default_timeout(290000);q(P.BOOT);q(SET)
 r=q(r"""(()=>{const o={};
  go639();let n=G.cars.filter(c=>c.ai).length,c=near639()[0],w=walkers.length;c.hp=0;c.s=0;const id=c.id;let out=0;const t=step639(200,()=>{if(!out&&c.vacant)out=walkers.length-w;return !there639(c)});o.wreck=[t,out,G.cars.filter(c=>c.ai).length-n,errors639=0];
  go639();c=near639()[0];const l=lanePoint(roadLeg(4,3,1),60);Object.assign(c,{x:l.x,z:l.z,a:roadLeg(4,3,1).a,s:0,ai:false,vacant:true,driver:null,stand:false});o.left=[checkCurb(c).reason];o.left.push(step639(200,()=>!there639(c)||dist(c,l)>3),there639(c)?checkCurb(c).reason||'legal bay':'yard');
  go639();c=near639()[0];Object.assign(c,{x:l.x,z:l.z,s:0,ai:false,vacant:true,driver:null,stolen:true});o.stolen=step639(200,()=>!there639(c));
  go639();c=near639()[0];c.hp=0;c.s=0;bindCitizen(c);hurtCivilian(c,75);let ems=0,early=0;o.hurt=[step639(420,()=>{const v=[...runs201.values()].find(v=>v.a===c);if(v)ems=Math.max(ems,v.q.phase);if(!there639(c)&&v)early=1;return !there639(c)}),ems,early];
  go639();c=G.cars.find(c=>c.deck88&&c.ai&&c.type<8);if(c){c.hp=0;c.s=0;o.deck=step639(200,()=>!there639(c))}
  go639();c=G.cars.find(c=>c.own);Object.assign(c,{x:l.x,z:l.z,a:roadLeg(4,3,1).a,hp:0,s:0,removed:false,stored:false});step639(150);o.own=[G.cars.includes(c),jobs163().some(t=>t.id===c.id&&t.reason==='Disabled vehicle')];
  go639();const legal=G.cars.filter(c=>!c.ai&&!c.own&&!c.removed&&!c.stored).map(c=>[c,c.x,c.z]);step639(120);o.parked=[legal.length,legal.filter(([c,x,z])=>!there639(c)).length];
  // Save with a tow on its way, then load.
  go639();c=near639()[0];c.hp=0;c.s=0;step639(200,()=>!!call163(c));const raw=JSON.parse(JSON.stringify(G)),cid=c.id;const g=readState(raw);startWorld(g,true);closeAll();rate=0;c=G.cars.find(v=>v.id===cid);o.save=[!!c,step639(220,()=>!there639(c))];
  // Sleeping through it: hours pass, the road does not wait for you.
  go639();c=near639()[0];c.hp=0;c.s=0;step639(3);advance(3);o.sleep=step639(60,()=>!there639(c));
  // Six people hurt at once with three ambulances in town.
  go639();const ill=walkers.filter(a=>!a.down&&!a.lot&&!a.ride&&!a.dead&&!a.gone).slice(0,6);ill.forEach((a,i)=>{const s=lanePoint(roadLeg(4,3,1),30+i*13);Object.assign(a,{x:s.x,z:s.z,hp:30,down:true,flavor:'Injured in traffic',groundUntil:worldTime+90,recover:now()+6});injuryIntake(a,50,true)});
  const done=a=>{const r=recordOf(a);return !!r.care||(r.visits||0)>0&&!r.rescue201};o.six=[step639(1500,i=>i%20===0&&ill.every(done)),ill.filter(done).length,ill.map(a=>recordOf(a).standby557?'queued':recordOf(a).rescue201?'phase '+recordOf(a).rescue201.phase:'done')];
  // A wrecked patrol car, once nobody is looking for you.
  go639();const u=G.cars.find(c=>c.type===8&&c.patrol);if(u){u.hp=0;u.s=0;const beat=G.cars.filter(c=>c.patrol).length;step639(180);o.police=[there639(u),G.cars.filter(c=>c.patrol).length-beat]}
  return o})()""".replace('errors639=0','0'))
 for k,v in r.items():print('  ',k,v,flush=True)
 assert 30<r['wreck'][0]<160 and r['wreck'][1]>=1 and r['wreck'][2]>=-1 and r['left'][1]>25 and 0<r['stolen']<160
 assert r['hurt'][0]>60 and r['hurt'][1]>=3 and not r['hurt'][2] and r.get('deck',1)>0 and r['own']==[True,False] and r['parked'][1]==0 and r['save'][0] and r['save'][1]>0 and r['sleep']>=0 and r['six'][1]==6 and r['police']==[False,0]
 pg.close();pg,q=open_city();pg.set_default_timeout(60000);q("G.h=12;closeAll();if(p.lot)exitLot();$('banner').style.display='none';0")
 L=q("(()=>{updateHUD();return [...document.querySelectorAll('#hud button')].map(e=>{const r=e.getBoundingClientRect();return [e.id||e.dataset.key||'',r.x+r.width/2,r.y+r.height/2,r.width]}).filter(r=>r[3]>0)})()");stay=[]
 for i,x,y,w in L:
  q("closeAll();document.activeElement.blur();0");pg.mouse.click(x,y);pg.keyboard.press('Shift')
  if q("!!document.activeElement.closest('#hud')"):stay.append(i)
  pg.keyboard.press('Escape')
 q("closeAll();$('sneak52').hidden=false;0");pg.keyboard.press('Shift');k=q("(()=>{const e=$('status');e.focus();const s=getComputedStyle(e);return [document.activeElement===e,e.matches(':focus-visible'),s.outlineColor,s.outlineWidth]})()");print('HUD buttons',len(L),'still focused after a click',stay,'keyboard focus',k);assert not stay and k[0] and k[1] and '243, 230, 214' in k[2]
 pg.close()
if __name__=='__main__':
 try:main();assert not errors,errors;print('PASS · wrecks, abandoned, stolen, injured, deck, own, parked, save, sleep, six patients, focus')
 finally:browser.close();pl.stop()
