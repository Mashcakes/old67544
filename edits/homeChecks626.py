"""Stairs from every angle and by button; corner block at any amount; room plan; police signs; households, doorstep, reload, moving in."""
from cityChecks349 import open_city,browser,pl,errors
import stairChecks609 as S
import sys
def stairs(touch):
 pg,q=open_city(touch);pg.set_default_timeout(200000);q(S.SET)
 r=q(r"""(()=>{const l=tall609[0],top=l.floors246.length-1,bad=[];let n=0;
  // One key held for the whole trip while the camera swings right round.
  for(const [k,dir] of [['s',-1],['a',-1],['d',-1],['s',1],['d',1],['a',1]])for(const spin of [0,.9,-1.7])for(const dt of [.0167,.05]){
   at609(l,dir<0?top:0,false);camMode=0;start484(null);const v=p.q[0].live;v.enter527=false;v.t=0;v.seg=dir<0?'down':'up';v.vel=0;
   // face the camera so this key means onward at the first step
   const side=l.wing246||1,want=(dir<0?side:-side)*PI/2,s=k==='s'?PI:k==='a'?-PI/2:PI/2;camYaw=want-s;key[k]=true;let j=0,lot=p.lot,visits=[],back=0;
   for(;j<70/dt&&p.q[0]?.live?.manual484;j++){camYaw+=spin*dt;simulate(dt);if(p.lot!==lot){lot=p.lot;visits.push(L[lot].level246)}}key[k]=false;resetKeys();n++;
   const wantV=dir<0?[...Array(top).keys()].reverse():[...Array(top).keys()].map(i=>i+1);if(visits.join()!==wantV.join()||p.q.length)bad.push([k,dir,spin,dt,visits.join(),p.q.length])}
  // Same key in short presses with pauses: never walks into a middle floor.
  for(const [on,off] of [[9,6],[14,22],[31,5],[3,3]]){at609(l,top,false);camMode=0;start484(null);const v=p.q[0].live;v.enter527=false;v.seg='down';v.t=.02;camYaw=(l.wing246||1)*PI/2-PI;let rooms=[];for(let j=0;j<6000&&(p.q[0]||L[p.lot].level246);j++){key.s=j%(on+off)<on;simulate(.033);if(!p.q[0]){rooms.push(L[p.lot].level246);break}}key.s=false;n++;if(rooms.join()&&rooms.join()!=='0'||L[p.lot].level246)bad.push(['tap',on,off,rooms.join(),p.lot])}
  return [n,bad]})()""");print('Held and tapped, camera turning',touch,r);assert not r[1],r
 r=q(r"""(()=>{const l=tall609[0],top=l.floors246.length-1,out=[],run=n=>{for(let i=0;i<n;i++)simulate(.05)};
  at609(l,top,false);stairs67();run(500);const v=p.q[0]?.live;out.push([L[p.lot].level246,!!v,v?.seg,prompts().map(a=>a[1]).slice(0,3).join()]);
  handleKey('r');run(500);out.push([L[p.lot].level246,p.q.length]);
  at609(l,top,false);stairs67();run(60);handleKey('r');run(700);out.push([L[p.lot].level246,p.q.length]);
  at609(l,top,false);stairs67();run(60);handleKey('e');run(500);const e=[L[p.lot].level246,p.q.length];out.push(e);
  at609(l,0,false);up246();run(500);handleKey('v');run(500);out.push([L[p.lot].level246,p.q.length]);
  at609(l,top,false);climb246(l.floors246[1]);run(700);out.push([L[p.lot].level246,p.q.length]);return out})()""");print('Buttons: landing, on, twice, step in, up, explicit floor',r)
 top=q('tall609[0].floors246.length-1')
 assert r[0][:3]==[top-1,True,'in'] and 'Downstairs' in r[0][3] and r[1]==[0 if top==2 else top-2,0 if top==2 else 1] and r[2]==[0,0] and r[5]==[1,0],r
 pg.close()
def corner(touch):
 pg,q=open_city(touch);pg.set_default_timeout(60000)
 for w,h in ([(390,844),(320,568),(844,390)] if touch else [(1440,900),(1024,668)]):
  pg.set_viewport_size({'width':w,'height':h});pg.wait_for_timeout(120)
  for cash in (0,85,12500,1248350,999999999):
   r=q("""(()=>{closeAll();if(p.lot)exitLot();$('delta').replaceChildren();G.cash=%d;updateHUD();const c=document.querySelector('.cash518').getBoundingClientRect(),e=$('equip').getBoundingClientRect(),m=$('money'),s=$('status').getBoundingClientRect();return [+(c.width-e.width).toFixed(1),+(e.top-c.bottom).toFixed(1),m.getClientRects().length===1&&m.scrollWidth<=m.clientWidth+1,m.getBoundingClientRect().height<44,c.left>=s.right,c.right<=innerWidth,$('equip').scrollWidth<=$('equip').clientWidth+1]})()"""%cash)
   assert abs(r[0])<1 and abs(r[1])<1 and all(r[2:]),(w,h,cash,r)
 print('Corner block',touch)
 r=q("""(()=>{const out=[],t0=document.querySelector('.cash518').getBoundingClientRect().top;for(const n of Object.keys(signs624)){sign624(n);const e=$('wanted'),b=e.getBoundingClientRect();out.push([e.textContent===n,!!e.querySelector('svg'),document.querySelector('.cash518').getBoundingClientRect().top-t0<64,b.right<=innerWidth])}sign624('');out.push(!$('wanted').textContent&&$('wanted').offsetHeight===0);return out})()""");print('Police signs',r);assert all(all(v) for v in r[:-1]) and r[-1],r
 r=q("""(()=>{const c=$('radar'),px=()=>{const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=0;i<d.length;i+=997)n=Math.imul(n,31)+d[i]|0;return n},go=()=>{radar139.next=0;mapDraw(c)};const out=[];go();const street=px();enter349('home',18);closeAll();go();const home=px();p.x+=1.2;go();const moved=px();exitLot();closeAll();go();out.push(home!==street,moved!==home);for(const id of ['diner','clinic','gym','college','bank','library']){visitAt(L[id]);enterLot(id,false,true);closeAll();go();out.push(p.lot===id);exitLot();closeAll()}return out})()""");print('Room plan',r);assert all(r),r
 pg.close()
def homes():
 pg,q=open_city();pg.set_default_timeout(200000)
 r=q(r"""(()=>{const b=G.homes626,L1=walkers.filter(a=>a.local250),n={};for(const a of L1)(n[a.local250.home]??=new Set()).add(b[a.wid]?.[1]);const over=Object.entries(n).filter(([k,s])=>s.size>room626(L[k])).length;let bad=0,rel=0;
  for(const a of L1)for(const [o,w] of kin626(a)){rel++;const back=kin626(o).find(x=>x[0]===a)?.[1],ok={partner:'partner',parent:'child',child:'parent',sibling:'sibling',roommate:'roommate'}[w];if(back!==ok||w==='partner'&&!fits626(a,o)||w==='child'&&a.f.age-o.f.age<20||o.local250.home!==a.local250.home)bad++}
  return {people:L1.length,over,relations:rel,bad,sunset:L1.filter(a=>a.local250.home==='home').length,houses:new Set(L1.filter(a=>a.local250.home==='home').map(a=>b[a.wid][1])).size}})()""");print('Households',r);assert r['over']==0 and r['bad']==0 and r['relations']>200 and r['sunset']<=7 and r['houses']<=2,r
 r=q(r"""(()=>{const key=()=>JSON.stringify(walkers.filter(a=>a.local250).map(a=>[a.wid,a.local250.home]));const a=key();saveGame('h626',true);const raw=store.json('h626');loadGame('h626');closeAll();const same=key()===a;delete raw.homes626;const g=readState(raw);startWorld(g,true);closeAll();const old=walkers.filter(a=>a.local250?.home==='home').length;
  const w=walkers.find(a=>a.local250&&kin626(a).length&&a.local250.home!=='home'),kin=kin626(w).map(k=>k[0]),was=w.local250.home;G.property.home=was;[w,...kin].forEach(agenda250);const now1=[w,...kin].map(a=>a.local250.home);G.property.home='home';return [same,old,was!==now1[0],new Set(now1).size]})()""");print('Reload, older save, moving into their house',r);assert r[0] and r[1]<=7 and r[2] and r[3]==1,r
 r=q(r"""(()=>{const a=walkers.find(a=>a.local250&&!a.gone&&kin626(a).length);const t=answer250(a,'local250:home626');return [t.line,topics366(a)[0][0]]})()""");print('Asked',r);assert kinword(r[0])
 r=q(r"""(()=>{G.property.home='home';if(p.lot)exitLot();const l=L.home,e=l.entry,seen=new Set();for(let d=0;d<48;d++){advance(.5);closeAll();Object.assign(p.need,{food:90,water:90,energy:90});Object.assign(p,freeFoot({x:e.x+6,z:e.z+Math.sign(e.z-l.z)*5}),{lot:''});for(let k=0;k<100;k++){simulate(.05);if(ui.length)closeAll();if(k%8)continue;for(const a of walkers)if(!a.gone&&!a.lot&&!a.ride&&a.local250&&dist(a,e)<3&&a.local250.home==='home')seen.add(a.wid)}}return seen.size})()""");print('Residents using the door in a day',r);assert r<=7,r
 pg.close()
kinword=lambda s:any(w in s for w in ('partner','parent','kid','sibling','split'))
if __name__=='__main__':
 try:
  for t in (False,True):stairs(t);corner(t)
  homes();assert not errors,errors;print('PASS · stairs, corner, signs, plan, households, reload, doorstep')
 finally:browser.close();pl.stop()
