"""Police strip: only what was seen, heard or read; light bar follows the cars in view; an unseen end of a search is never given away; save, notices, layout; expressway lamps lit."""
from cityChecks349 import open_city,browser,pl,errors
import policeChecks627 as P,os
from PIL import Image
SET=r"""window.set637=(n,o={})=>{boot627(5);G.flags.traffic=false;for(const c of G.cars)if(c.ai)c.removed=true;runs201.clear();police.length=0;forget637();voice523=null;$('toast').replaceChildren();
 const l=leg627([4,3],[3,4]),c=G.cars.find(c=>c.own),at=lanePoint(l,58,3.25);Object.assign(c,at,{s:0,removed:false,stored:false,hp:100,fuel:100});if(!o.foot)sitIn(c);Object.assign(p,o.foot?{...at,lot:''}:coords(c));p.a=l.a;camYaw=l.a;camMode=0;G.heat=o.calm?0:3;G.search=60;
 window.units637=[];for(let i=0;i<n;i++){const q=localPoint({...at,a:l.a},(i%2?3.4:0),(o.ahead?1:-1)*((o.gap??30)+i*2)),u=makeCar(nextCarId(),8,q.x,q.z,l.a,'#253b5d');Object.assign(u,{pursuit:true,vacant:false,duty:'respond'});G.cars.push(u);if(!o.other)police.push(u);units637.push(u)}look637(o.secs??0)};
 window.look637=t=>{for(let i=0;i<Math.max(1,t/.25);i++){worldTime+=.26;senses631.at=-9;readStreet518()}return [$('wanted').innerText.trim().replace(/\n/g,' / '),$('tr').dataset.level637||'',$('tr').dataset.near637||'',$('tr').dataset.lights631||'']};0"""
def main():
 pg,q=open_city();pg.set_default_timeout(150000);q(P.BOOT);q(SET)
 r=q(r"""(()=>{const o={};
  set637(1);o.first=look637(0);o.one=look637(4);set637(2,{secs:4});o.two=look637(0);set637(3,{secs:4});o.three=look637(0);set637(1,{gap:12,secs:4});o.near=look637(0);
  set637(2,{other:true,secs:6});o.notYou=look637(0);
  // Same view, search still on or already over: the words must be the same.
  const lose=end=>{set637(2,{secs:4});for(const u of units637){u.x+=900;u.z+=900}if(end){G.heat=0;G.search=0;G.local.trail=null}return [look637(6)[0],look637(60)[0],look637(100)[0]]};o.lost=lose(false);o.over=lose(true);
  // On file, but never read; then read; then expired.
  set637(0);look637(0);G.local.bolos=[{id:9,kind:'Assault',level:4,person:p.id,at:now(),area:'Bayfront',until:now()+9}];o.unread=look637(1);show('reports',{tab:'account'});closeAll();o.fines=look637(1);show('reports',{tab:'alerts'});closeAll();o.read=look637(1);show('reports',{tab:'alerts'});o.box=$('panel').innerText.includes('What you know they have')||$('panel').innerText.toLowerCase().includes('what you know they have');closeAll();
  G.local.bolos=[];o.stale=look637(1);const raw=JSON.parse(JSON.stringify(G));o.save=JSON.stringify(readState(raw)?.known637)===JSON.stringify(G.known637);show('reports',{tab:'alerts'});closeAll();o.reread=look637(1);
  set637(0);G.known637={[p.id]:{read:'x',order:'<b>',news:{kind:5}}};const bad=readState(JSON.parse(JSON.stringify(G)));o.bad=JSON.stringify(bad.known637);forget637();
  set637(1,{gap:7,secs:5,foot:true,ahead:true});o.plateFoot=JSON.stringify(G.known637?.[p.id]||{});set637(1,{gap:9,secs:5});o.plate=facts637().map(f=>f[1]);
  set637(0);$('toast').replaceChildren();toast('Officer: “Stay in the vehicle.”','var(--red)');o.said=[look637(0)[0],$('toast').innerText];toast('Receipt · $15');o.other=[look637(0)[0],$('toast').innerText];resolveCustody(p);o.clean=[facts637().length,look637(0)[0]];
  return o})()""")
 for k,v in r.items():print('  ',k,v)
 assert 'after you' not in r['first'][0] and r['one'][0].startswith('One police car after you') and r['one'][1]=='1' and r['two'][0].startswith('Two police cars after you') and r['two'][1]=='2' and r['three'][1]=='3' and r['near'][2]=='1' and 'right on you' in r['near'][0]
 assert 'after you' not in r['notYou'][0] and r['notYou'][3]=='police' and r['lost']==r['over'] and r['lost'][0] and 'sign' not in r['lost'][2]
 assert r['unread'][0]==r['fines'][0]=='' and 'your name' in r['read'][0] and r['box'] and r['stale'][0]==r['read'][0] and r['save'] and r['reread'][0]=='' and '<b>' not in r['bad']
 assert r['plate']==['They probably saw your plate'] and 'Stay in the vehicle' in r['said'][0] and not r['said'][1] and 'Receipt' in r['other'][1] and r['clean'][0]==0
 lamps=q("(()=>{const l=cityLamps.filter(a=>a.y);G.h=23;if(p.ride){car().s=0;p.ride=0}const a=l[Math.floor(l.length/2)];return [l.length,Math.min(...l.map(a=>a.y)),l.every(a=>Number.isFinite(a.x+a.y+a.z)&&belt88.some(b=>b&&abs(acrossLeg(b,a))<20))]})()");print('Expressway lamps',lamps);assert lamps[0]>20 and lamps[1]>9 and lamps[2]
 pg.close()
def shots():
 for touch,sizes in ((False,[(1180,770)]),(True,[(390,844),(320,568),(844,390)])):
  pg,q=open_city(touch);pg.set_default_timeout(90000);q(P.BOOT);q(SET)
  for w,h in sizes:
   pg.set_viewport_size({'width':w,'height':h});ims=[]
   for n,js in enumerate(("set637(1,{secs:4,gap:14})","set637(3,{secs:4,gap:14});G.local.bolos=[{id:9,kind:'Assault',level:4,person:p.id,until:now()+9,at:now()}];learn637()","set637(0);G.local.bolos=[{id:9,kind:'Assault',level:4,person:p.id,until:now()+9,at:now()}];learn637()","set637(0);toast('The patrol cars turned off their lights and dropped back.')")):
    q("closeAll();G.h=13;G.weather='Clear';"+js+";rate=0;$('banner').classList.remove('show');hudTimer=0;updateHUD();look637(0);frame54(0);0");pg.wait_for_timeout(120)
    r=q("(()=>{const R=e=>e?.getBoundingClientRect(),w=R($('wanted')),c=R(document.querySelector('.cash518')),hit=[];for(const id of ['status','rate','radar-btn','mood','speed','nav','helpbar','shortcuts']){const e=$(id),b=R(e);if(!e||e.hidden||!b.width||getComputedStyle(e).visibility==='hidden')continue;for(const x of [w,c,R($('equip'))])if(x.width&&b.left<x.right-1&&b.right>x.left+1&&b.top<x.bottom-1&&b.bottom>x.top+1){hit.push(id);break}}const top=()=>['status','rate','equip'].map(i=>R($(i)).top).concat(R(document.querySelector('.cash518')).top).join(),was=top(),kept=$('wanted').innerHTML;$('wanted').innerHTML='';const still=top()===was;$('wanted').innerHTML=kept;const cut=[...$('wanted').querySelectorAll('b,small')].some(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+1),say=R($('toast').firstElementChild);if(say&&say.width&&say.left<w.right&&say.right>w.left&&say.top<w.bottom&&say.bottom>w.top)hit.push('toast');return [w.bottom<=c.top+1&&w.top>=0&&still&&!cut,w.right<=innerWidth,w.left>=0,hit]})()")
    print(w,h,n,r);pg.screenshot(path='/tmp/out/k.png');a=Image.open('/tmp/out/k.png').convert('RGB');ims.append(a);BAD.extend([(w,h,n,r)] if not all(r[:3]) or r[3] else [])
   if os.environ.get('SHOW'):
    im=Image.new('RGB',(sum(a.width for a in ims[:2])if w>h else sum(a.width for a in ims),h*2 if w>h else h))
    for i,a in enumerate(ims):im.paste(a,((i%2)*w,(i//2)*h) if w>h else (i*w,0))
    im.save(f'/tmp/out/know{w}.jpg',quality=88)
  pg.close()
BAD=[]
if __name__=='__main__':
 try:main();shots();assert not BAD,BAD;assert not errors,errors;print('PASS · senses, counts, unseen endings, reading, saves, notices, layout, lamps')
 finally:browser.close();pl.stop()
