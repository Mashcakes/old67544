// 664 · More things are things. A gun is one object: you have it when it is on
// you, not because a list says you own one. Loose clutter lies on tables and
// can be moved, taken or thrown out. A car has a glove box you reach from the
// front seats and a trunk you open from behind it.
const junk664={mug:['Coffee mug',.8,'#c96f4a'],plate:['Plate',.9,'#ece6da'],book:['Paperback',.7,'#4f6f9c'],magazine:['Magazine',.3,'#c9566d'],remote:['TV remote',.3,'#23262f'],candle:['Candle',.6,'#efe0b8'],cap:['Ball cap',.3,'#2f5a86'],frame:['Photo in a frame',.9,'#8a6a45'],shells:['Jar of seashells',1.6,'#d9c7ae'],fan:['Hand fan',.2,'#e0a24e'],phone:['Someone’s phone',.4,'#1b1f2a'],keys:['Someone’s keys',.2,'#b9bec8'],umbrella:['Umbrella',1.1,'#39485c'],sunscreen:['Old sunscreen',.5,'#f1c443']};
const loose664=['mug','plate','book','magazine','remote','candle','cap','frame','shells','fan','umbrella','sunscreen'];
const long664=k=>!!parts548[k]?.long;
const mineGun664=k=>things652().objs.find(o=>o.t==='gun'&&o.k===k&&!o.found&&o.own===p.id),foundGun664=k=>(G?.slots651?.objs||[]).find(o=>o.t==='gun'&&o.k===k&&o.found&&on652(o));
function guns664(){
 const s=things652();
 for(const k in parts548){
  const n=moves[k].slot!=null?memberFile()?.goods[moves[k].slot]||0:locker().stock[k]||0,o=mineGun664(k);
  if(n>0&&!o)add652({t:'gun',k,own:p.id,at:long664(k)&&!live651('bag:0')?'shelf':me652(live651('bag:0')?'bag':'pocket:0')});else if(!(n>0)&&o)drop652(o)
 }return s
}
// On you, in reach of your hands. Called often, so the list is only rebuilt
// when what you own changes.
function holds664(k){if(!parts548[k])return true;if(foundGun664(k))return true;let o=mineGun664(k);if(!o){guns664();o=mineGun664(k)}return !!o&&on652(o)}
const small664=o=>o.t==='gun'||o.t==='junk';
const name664=o=>o.t==='gun'?moves[o.k].name:junk664[o.k][0];
const weigh664=o=>o.t==='gun'?long664(o.k)?7.2:2:junk664[o.k][1];
// Clutter: your own rooms start with a few things; other homes too (652).
function clutter664(lot,seed,n,hot=''){
 const r=rng(hash652(seed));r();const spots=roomFurniture().filter(f=>!f.prop&&['desk','table','vanity','bed','bed2','sofa','bench'].includes(f.k)&&capacities550(f)[1]>0);if(!spots.length)return;
 const s=things652();for(let i=0;i<n&&s.objs.length<330;i++){const f=pickSeed(r,spots);add652({t:'junk',k:pickSeed(r,loose664),at:['at',lot,f.k,f.i,f.j,1].join('|'),...(hot?{hot}:{})})}
}
function home664(){if(!p?.lot||p.lot!==homeId()||things652().tidy664===p.lot)return;things652().tidy664=p.lot;clutter664(p.lot,'home'+p.lot,6)}
function junkMesh664(o,x,y,z,a){
 tr(x,z,a);const c=junk664[o.k]?.[2]||'#425260';
 if(o.t==='gun'){box(0,y,0,.05,.05,long664(o.k)?.9:.2,parts548[o.k].col);box(0,y,.07,.045,.045,.12,'#252d35')}
 else if(o.k==='mug'||o.k==='candle'||o.k==='shells'||o.k==='sunscreen')cylinder(0,y,0,.045,o.k==='mug'?.1:.14,c,8);
 else if(o.k==='plate')cylinder(0,y,0,.12,.018,c,12);
 else if(o.k==='cap'){oval(0,y+.05,0,.1,.07,.11,c,7);box(0,y+.03,-.12,.13,.012,.09,c)}
 else if(o.k==='frame'){box(0,y,0,.16,.21,.025,c);box(0,y+.03,-.015,.12,.15,.006,'#b9d3dc')}
 else if(o.k==='umbrella')link([-.3,y+.03,0],[.3,y+.03,0],.028,c,.02,6);
 else box(0,y,0,o.k==='remote'||o.k==='phone'?.055:o.k==='keys'?.05:.15,o.k==='book'?.035:.016,o.k==='remote'||o.k==='phone'?.15:.2,c);
 tr()
}
function top664(f,y){
 const s=G.slots651;if(!s?.objs)return;const key=['at',p.lot,f.k,f.i,f.j,1].join('|');let n=0;
 for(const o of s.objs)if(small664(o)&&o.at===key&&n<6){const h=(hash652(o.id)%100)/100,q=fixturePoint(f,-.36+(n%3)*.34+h*.08,(f.k==='desk'?.3:.05)+Math.floor(n/3)*.2);junkMesh664(o,q.x,y+.012,q.z,f.r*PI/2+h*3);n++}
}
function lay664(o){const q=p.lot?{x:p.x+sin(p.a)*.45,z:p.z-cos(p.a)*.45}:freeFoot(localPoint(p,0,-.6));o.at='floor|'+p.lot+'|'+q.x.toFixed(2)+'|'+q.z.toFixed(2);burden652.at=-9;hudTimer=0;saveTimer=39;if(o.t==='gun'&&!on652(o)&&armedWeapon()===o.k)p.armed=false}
function pick664(o){o.at=me652(live651('bag:0')?'bag':'pocket:0');if(!o.own&&o.hot)burgle652();burden652.at=-9;hudTimer=0;saveTimer=39;useHands('packUp');toast(name664(o)+' picked up.')}
// --- cars. Doors are at the front seats, the trunk is behind the rear bumper.
const rear664=c=>localPoint(c,0,CAR[c.type].l*.5+.62);
function reach664(c,side){
 if(!canReachCar(c))return false;if(c.stored||garageAccess(c)||p.lot)return side!=='trunk'||car()!==c;
 if(isOpenRide(c))return side!=='glove'&&(side!=='trunk'||car()!==c);
 if(side==='trunk')return car()!==c&&dist(p,rear664(c))<1.75;
 return car()===c||[-1,1].some(s=>dist(p,sideSpot(c,s))<1.45)
}
function toTrunk664(c){const q=freeFoot(rear664(c));walkTarget=null;walkTo314(q);hudTimer=0}
function prompt664(a,c){
 const t=nearbyCargo();if(!t)return;const open=isOpenRide(t);
 if(open)return a.push(['z','Ride storage',()=>openStorage(t,t===c?'cabin':'trunk')]);
 if(t===c)return a.push(['z','Glove box & cabin',()=>openStorage(t,'glove')]);
 if(t.stored)return a.push(['z','Garage storage',()=>openStorage(t,'trunk')]);
 if(reach664(t,'trunk'))return a.push(['z','Open trunk',()=>openStorage(t,'trunk')]);
 if(reach664(t,'glove'))return a.push(['z','Glove box & cabin',()=>openStorage(t,'glove')]);
 a.push(['z','Walk round to the trunk',()=>toTrunk664(t)])
}
// Everything you can open from where you stand, one tap each, with how full
// it is. The first one with something in it is open when you arrive.
function reachTabs664(o,list,m){
 return `<nav class="reach664" aria-label="In reach">${list.map(b=>{const n=count550(b)+guests651(b).length,cut=b.name.split(' · ');return `<button type="button" class="${b.id===m.id?'on664':''}" aria-pressed="${b.id===m.id}" ${action(()=>{o.box=b.id;o.result='';if(/^(box|obj:|bagat|packup|fix)/.test(o.pick||''))o.pick='';redraw(true)})}>${ic(b.icon||'box',16)}<span><b>${esc(cut[0])}</b><small>${esc(cut[1]||'')}${n?(cut[1]?' · ':'')+n+(n===1?' thing':' things'):cut[1]?'':'Empty'}</small></span></button>`}).join('')}</nav>`
}
if(window.ResizeObserver)new ResizeObserver(()=>{const q=$('quick');if(q.offsetHeight)$('hud').style.setProperty('--end660',Math.round(q.getBoundingClientRect().bottom)+'px')}).observe($('quick'));
