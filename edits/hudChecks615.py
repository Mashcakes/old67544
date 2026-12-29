"""Readability and fit of the HUD and shared menus: contrast, overlap, screen edges, untouched controls, at five sizes."""
from cityChecks349 import open_city,browser,pl,errors
SCAN='''window.scan615=()=>{const seen=e=>e.offsetParent&&!e.hidden&&getComputedStyle(e).visibility!=='hidden'&&e.getBoundingClientRect().width>2;
 const list=[...document.querySelectorAll('#status,#rate,.cash518,#equip,#sneak52,#radar-btn,#vitals,#needs443,#prompts .prompt,#queue button,#shortcuts button,#mood,#helpbar,#speed')].filter(seen),bad=[];
 list.forEach((e,i)=>{const a=e.getBoundingClientRect();if(a.left<-1||a.top<-1||a.right>innerWidth+1||a.bottom>innerHeight+1)bad.push('off '+(e.id||e.className));
  for(const f of list.slice(0,i)){if(e.contains(f)||f.contains(e))continue;const b=f.getBoundingClientRect();if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>2&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>2)bad.push((e.id||e.className)+' over '+(f.id||f.className))}});
 // Smallest contrast of any text against the ink behind it.
 const lum=c=>{const v=c.map(x=>{x/=255;return x<=.03928?x/12.92:((x+.055)/1.055)**2.4});return .2126*v[0]+.7152*v[1]+.0722*v[2]},ink=[43,35,49];let low=99,who='';
 for(const e of document.querySelectorAll('#hud .glass *,#hud .prompt,#hud #state443 *,#hud #equip *')){if(!seen(e)||![...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())||e.closest('kbd,.on,button:disabled,.road-limit'))continue;const q0=getComputedStyle(e).color,m=q0.match(/[\\d.]+/g).map(Number);if(q0.startsWith('color('))for(let i=0;i<3;i++)m[i]*=255;const _=0,al=m[3]??1,c=[0,1,2].map(i=>m[i]*al+ink[i]*(1-al)),k=(lum(c)+.05)/(lum(ink)+.05);if(k<low){low=k;who=e.textContent.trim().slice(0,18)}}
 const cut=[...document.querySelectorAll('#hud .prompt,#rate button,#status .loc,#equip')].filter(e=>seen(e)&&e.scrollWidth>e.clientWidth+2&&e.className!=='loc').map(e=>e.textContent.trim().slice(0,20));
 return [bad,+low.toFixed(1),who,cut]};0'''
def run(touch):
 pg,q=open_city(touch);pg.set_default_timeout(60000);q(SCAN)
 sizes=[(390,844),(844,390),(768,1024)] if touch else [(1440,900),(1024,668),(1920,1080)]
 for w,h in sizes:
  pg.set_viewport_size({'width':w,'height':h});pg.wait_for_timeout(200)
  for n,js in (('street',"closeAll();if(p.lot)exitLot();p.ride=0;Object.assign(p,freeFoot(coords(L.diner.entry)))"),('drive',"(()=>{const c=G.cars.find(c=>c.own);Object.assign(c,lanePoint(roadLeg(-6,2,1),39));sitIn(c);closeAll();c.s=12})()"),('home',"car().s=0;p.ride=0;enter349('home',18)")):
   q("$('banner').classList.remove('show');$('toast').replaceChildren();"+js+";hudTimer=0;updateHUD();frame54(0);0");pg.wait_for_timeout(160);r=q('scan615()');print(w,h,n,r)
   assert not r[0] and r[1]>=4.5 and not r[3],(w,h,n,r)
  for s in ("health","bank","planner","debug"):
   if q(f"!!V['{s}']"):q(f"show('{s}',{{}});0");assert q('fit349()')<=1,(w,h,s);q('closeAll();0')
 # Every control that was there still answers.
 q("exitLot();0");pg.set_viewport_size({'width':sizes[0][0],'height':sizes[0][1]});q('hudTimer=0;updateHUD();0')
 for sel,test in (('#rate [data-rate="4"], #rate button:nth-of-type(5)','rate>1'),('#shortcuts button:nth-of-type(1)','ui.length>0')):
  el=pg.locator(sel).first;(el.tap if touch else el.click)();pg.wait_for_timeout(120);assert q(test),sel;q('rate=0;closeAll();0')
 pg.close()
if __name__=='__main__':
 try:run(False);run(True);assert not errors,errors;print('PASS · six sizes, contrast, overlap, edges, menus, controls')
 finally:browser.close();pl.stop()
