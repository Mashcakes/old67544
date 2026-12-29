"""Car panel: every vehicle has a fitting face, hands agree with speed and revs, power and charging, drive modes, units, passenger, car wash, sizes, reduced motion, cost."""
from cityChecks349 import open_city,browser,pl,errors
import sys
SET=r"""window.ride644=(ty,o={})=>{closeAll();if(p.lot)exitLot();p.ride=0;G.flags.traffic=G.flags.streetLife=false;const c=G.cars.find(c=>c.own);Object.assign(c,lanePoint(roadLeg(4,3,1),58,3.25),{type:ty,s:0,hp:100,fuel:74,removed:false,stored:false,driver:null});rig(c).mode=o.mode||'normal';sitIn(c);closeAll();c.s=o.s??15;rate=0;hudTimer=0;updateHUD();return c};
 window.turn644=(k)=>{const e=$('speed').querySelector('[data-hand="'+k+'"]');return e?+(/rotate\(([-.\d]+)/.exec(e.style.transform)||[])[1]:null};0"""
def cars():
 pg,q=open_city();pg.set_default_timeout(120000);q(SET)
 r=q(r"""(()=>{const bad=[],kinds={},n=[];for(let ty=0;ty<CAR.length;ty++){if([8,9,11,17,18].includes(ty)&&false)continue;for(const s of [0,9,CAR[ty].max]){const c=ride644(ty,{s}),el=$('speed'),f=face644(c),box=el.getBoundingClientRect(),want=speedNumber(s*3.6);kinds[f]=(kinds[f]||0)+1;
   const say=t=>bad.push([ty,CAR[ty].n,s,t]);if(el.querySelector('strong').textContent!==String(want))say('number');
   if(c.s!==s)say('moved');for(const e of el.querySelectorAll('svg,strong,small,.road-limit,.fuel645,.mode645 span,.mode645 b,.bar644,.power644')){const b=e.getBoundingClientRect();if(b.width&&(b.left<box.left-.5||b.right>box.right+.5||b.top<box.top-.5||b.bottom>box.bottom+.5))say('outside '+(e.className.baseVal??e.className))}
   const sign=el.querySelector('.road-limit').getBoundingClientRect(),num=el.querySelector('.read644 strong').getBoundingClientRect();if(sign.right>num.left+1&&sign.bottom>num.top&&sign.top<num.bottom&&sign.left<num.right)say('sign over number');
   for(const t of el.querySelectorAll('svg text,svg .hand644')){const b=t.getBoundingClientRect();if(sign.right>b.left+.5&&sign.left<b.right&&sign.bottom>b.top+1.5&&sign.top<b.bottom-1.5)say('sign over '+(t.textContent||'hand'))}
   const leaf=[...el.querySelectorAll('strong,.read644 small,.fuel645 span,.fuel645 b,.mode645 span,.mode645 b,.road-limit,.light-ahead,.drive-dot,.bar644')].filter(e=>e.getBoundingClientRect().width);
   for(const [i,a] of leaf.entries())for(const b of leaf.slice(i+1)){const A=a.getBoundingClientRect(),B=b.getBoundingClientRect();if(A.right>B.left+.5&&B.right>A.left+.5&&A.bottom>B.top+1.5&&B.bottom>A.top+1.5&&!(a.tagName==='STRONG'&&b.tagName==='SMALL'))say(a.className+a.tagName+' over '+b.className+b.tagName)}
   const ev=electric(c),man=footPowered(c),d=el.querySelector('.dials644');if(['bar','power'].includes(f)&&(d.offsetHeight<6||d.firstElementChild.offsetWidth<100))say('flat bar');
   if(ev&&(el.querySelector('[data-hand=rev],[data-hand=bar]')))say('electric with revs');if(man&&d.innerHTML)say('bicycle with dials');
   const E=f==='one'||f==='center'?1.42:1.85,sp=turn644('speed'),rv=turn644('rev'),sc=scale644(c),rs=revs644(c);
   if(sp!=null&&abs(sp-mix(-E,E,cl(want/sc.top,0,1)))>.002)say('speed hand');if(rv!=null&&abs(rv-mix(-E,E,cl(tach469(c)*rs.red/1000/rs.top,0,1)))>.002)say('rev hand');
   if(sc.top<speedNumber(CAR[ty].max*3.6)&&!(sc.top===85))say('scale too short');if(rs.top*1000<rs.red)say('redline off dial')}}
  return {n:CAR.length,kinds,bad:bad.slice(0,12),count:bad.length}})()""")
 print(r);assert not r['count'] and len(r['kinds'])==6,r
 r=q(r"""(()=>{const o={};let c=ride644(2);o.normal=[face644(c),$('speed').dataset.tone];rig(c).mode='sport';updateHUD();o.sport=[face644(c),$('speed').dataset.tone,!!$('speed').querySelector('.k-center')];rig(c).mode='eco';updateHUD();o.eco=[face644(c),$('speed').dataset.tone];
  c=ride644(40);o.old=[scale644(c).top,face644(c)];G.modern.miles=false;updateHUD();o.km=[scale644(c).top,$('speed').innerText.includes('km/h')];G.modern.miles=true;updateHUD();
  c=ride644(27,{s:10});for(let i=0;i<30;i++){worldTime+=.05;c.s+=.3;updateHUD()}const h=()=>$('speed').querySelector('[data-hand=power]');o.pull=[h().className,parseFloat(h().style.width)>15];for(let i=0;i<30;i++){worldTime+=.05;c.s-=.2;updateHUD()}o.charge=[h().className,parseFloat(h().style.width)>3];for(let i=0;i<60;i++){worldTime+=.05;updateHUD()}o.steady=parseFloat(h().style.width);
  c=ride644(0);c.hp=55;updateHUD();{const pn=performance.now;performance.now=()=>3500;updateHUD();o.hurt=$('speed').innerText.includes('Damage 45%');performance.now=pn}c.hp=100;updateHUD();o.whole=!$('speed').innerText.includes('Damage');c=ride644(0,{s:30});o.over=$('speed').querySelector('.road-limit').classList.contains('bad');c.s=2;updateHUD();o.under=!$('speed').querySelector('.road-limit').classList.contains('bad');
  washJob={time:1,duration:4};washMeter();o.wash=$('speed').innerText.includes('Foam')||$('speed').innerText.includes('%');washJob=null;updateHUD();o.after=!!$('speed').querySelector('.k-one');
  const svg=$('speed').querySelector('svg');c.s=9;updateHUD();o.kept=$('speed').querySelector('svg')===svg;const t=performance.now();for(let i=0;i<300;i++){c.s=9+i%7;carPanel644(c)}o.ms=+((performance.now()-t)/300).toFixed(3);
  o.hidden=$('speed').querySelector('.dials644').getAttribute('aria-hidden');p.ride=0;updateHUD();o.gone=$('speed').hidden;return o})()""")
 for k,v in r.items():print('  ',k,v)
 assert r['normal']==['one','easy'] and r['sport']==['center','hot',True] and r['eco']==['one','calm'] and r['old']==[85,'one'] and r['km'][1] and r['km'][0]>=140 and r['pull']==['',True] and r['charge']==['back644',True] and r['steady']<15 and r['hurt'] and r['whole'] and r['over'] and r['under'] and r['wash'] and r['after'] and r['kept'] and r['ms']<1.5 and r['hidden']=='true' and r['gone']
 pg.close()
def sizes():
 bad=[]
 for touch,S in ((False,[(1440,900),(1180,770),(1024,668)]),(True,[(390,844),(320,568),(844,390),(667,375),(768,1024)])):
  pg,q=open_city(touch);pg.set_default_timeout(60000);q(SET)
  for w,h in S:
   pg.set_viewport_size({'width':w,'height':h});pg.wait_for_timeout(120)
   for ty in (0,45,30,41,27,20,21):
    q("ride644(%d);G.cash=8500;$('toast').replaceChildren();$('banner').classList.remove('show');lines637=[];updateHUD();0"%ty);pg.wait_for_timeout(40)
    r=q("(()=>{const R=e=>e.getBoundingClientRect(),s=R($('speed')),hit=[];for(const id of ['status','rate','equip','radar-btn','mood','nav','helpbar','shortcuts','stick','touch-buttons','state443','cruise517','prompts']){const e=$(id);if(!e||e.contains($('speed'))||e.hidden)continue;const b=R(e);if(!b.width||getComputedStyle(e).visibility==='hidden'||getComputedStyle(e).display==='none')continue;if(b.left<s.right-1&&b.right>s.left+1&&b.top<s.bottom-1&&b.bottom>s.top+1)hit.push(id)}return [Math.round(s.height),s.right<=innerWidth&&s.left>=0&&s.top>=0,hit]})()")
    if not r[1] or r[2]:bad.append((w,h,ty,r))
  pg.close()
 print('Overlaps',bad);assert not bad,bad
if __name__=='__main__':
 try:cars();sizes();assert not errors,errors;print('PASS · fifty vehicles, hands, modes, units, power, wash, sizes')
 finally:browser.close();pl.stop()
