// 652 · Things. Stage 651 gave counted goods a place. Some things are not
// counted: this license, those keys, somebody's wallet, the television you
// are holding. Each is one object with an id and one place, `at`:
//   me:<person>:wallet | pocket:0-6 | bag | hands     on somebody
//   shelf | car:.. | at|lot|kind|i|j|side | spot:..    in a container
//   floor|lot|x|z                                      put down
// Your own papers and keys are made from the records the game already keeps,
// so an old save gets them, and a revoked license or a sold car loses them.
const mine652='id license bank home car'.split(' '),worn652={eyes:'Eyes',wrist:'Wrist',neck:'Neck & ears'};
const things652=()=>{const s=store651();s.objs??=[];s.loot??={};s.pay??='cash';s.seq??=0;return s};
const add652=o=>{const s=things652();o.id??='x'+(++s.seq);s.objs.push(o);return o};
const drop652=o=>{const s=things652(),i=s.objs.indexOf(o);if(i>=0)s.objs.splice(i,1)};
const me652=at=>'me:'+p.id+':'+at,on652=o=>o.at.startsWith(me652('')),spot652=o=>on652(o)?o.at.slice(me652('').length):'';
const engine652=c=>c.own&&!lightRide(c)&&!c.loan;
let seen652=null;
function ensure652(){
 home664();const s=guns664(),r=residentCard(),want=new Set(['bank','home']);
 if(r.card)want.add('id');if(['D','M','B','P'].some(k=>qualified(k)))want.add('license');
 for(const c of G.cars)if(engine652(c))want.add('car:'+c.id);
 const key=[...want].join()+p.id+s.objs.map(o=>o.at).join()+pocketCount651()+G.carry.wear+Object.keys(worn652).map(wearing652);
 if(seen652?.g===G&&seen652.key===key&&seen652.t===worldTime)return s;
 for(const o of [...s.objs])if(o.own===p.id&&mine652.includes(o.t)){const k=o.t+(o.ref?':'+o.ref:'');if(!want.delete(k))drop652(o)}
 for(const k of want){const [t,ref]=k.split(':');add652({id:k+'@'+p.id,t,own:p.id,...(ref?{ref:+ref}:{}),at:me652(t==='home'||t==='car'?live651('pocket:1')?'pocket:1':'pocket:0':'wallet')})}
 for(const o of [...s.objs]){
  // The same glasses cannot be on your nose and in your pocket.
  if(worn652[o.t]&&o.own===p.id&&wearing652(o.t)===o.v){drop652(o);continue}
  if(on652(o)){const a=spot652(o);if(a!=='wallet'&&a!=='hands'&&!live651(a==='bag'?'bag:0':a))o.at=me652('pocket:0')}
  else if(!o.at.startsWith('me:')&&!o.at.startsWith('floor|')&&!place652(o.at))o.own||o.at.startsWith('car:')?o.at='shelf':drop652(o)
 }
 seen652={g:G,key,t:worldTime};return s
}
const place652=at=>real651(at)||at.startsWith('at|')&&!!G.slots651.loot?.[at.split('|')[1]]||at.startsWith('spot:')&&!!G.places550?.spots.some(t=>'spot:'+t.id===at);
const find652=(t,ref)=>ensure652().objs.find(o=>o.t===t&&o.own===p.id&&(ref==null||o.ref===ref));
const has652=(t,ref)=>{const o=find652(t,ref);return !!o&&on652(o)&&(spot652(o)!=='wallet'||wallet651())};
const whereIs652=o=>on652(o)?spot652(o)==='wallet'?wallet651()?'in your wallet':'in your wallet: '+where651(store651().wallets[p.id].key).toLowerCase():'with you':o.at.startsWith('floor|')?'where you put it down':where651(o.at).replace(/^In /,'in ');
// --- names, pictures, weight in pounds
const wearName652=(t,v)=>t==='eyes'?optics[v]?.[0]:t==='wrist'?wristItems[v]?.[0]:adornments[v]?.[0];
const wearing652=t=>t==='eyes'?glassChoice(p.f):p.f[t==='wrist'?'wrist':'jewel']||0;
function wear652(t,v){if(t==='eyes'){p.f.shades=v===1;p.f.frames=v>1?v-1:0}else p.f[t==='wrist'?'wrist':'jewel']=v;hudTimer=0}
function name652(o){
 if(o.t==='id')return 'Resident ID';if(o.t==='license')return 'Driver license · '+licenseList(residentCard());if(o.t==='bank')return 'Palmera Trust card';
 if(o.t==='home')return 'Home keys';if(o.t==='car'){const c=G.cars.find(c=>c.id===o.ref);return 'Keys · '+(c?CAR[c.type].n:'car')}
 if(o.t==='wallet')return o.n+'’s wallet';if(o.t==='notes')return money(o.cash)+' in cash';
 if(small664(o))return name664(o);if(worn652[o.t])return wearName652(o.t,o.v)||'Accessory';return FURN[o.k]?.[0]||'Thing'
}
const icon652=o=>({id:'file',license:'file',bank:'cards',home:'key',car:'key',wallet:'cards',notes:'money',eyes:'eye',wrist:'clock',neck:'star',gun:'shield',junk:'box'})[o.t]||FURN[o.k]?.[7]||'box';
const sub652=o=>o.t==='wallet'?(o.cash?money(o.cash)+' inside':'Empty')+' · '+o.cards.join(', '):o.t==='furn'?lbs652(weigh652(o))+' · '+haul652kinds[o.k][1]+' L · '+Math.round(o.c)+'% condition'+(o.hot?' · taken from '+(L[o.hot]?.n||'an address'):''):o.t==='gun'?lbs652(weigh652(o))+(o.found?' · not yours, no receipt':' · yours')+' · '+(on652(o)?'on you':'not on you'):o.t==='junk'?lbs652(weigh652(o)):mine652.includes(o.t)?(on652(o)?'With you':'Not with you')+' · yours':'Yours';
// What one person can lift, [pounds, litres]. The rest stays in the room.
const haul652kinds={tv:[38,90],panel82:[12,45],tube82:[46,85],vista82:[88,260],radio82:[4,8],stereo:[24,50],console82:[62,170],speakers:[96,190],coffeemaker:[9,14],phone:[2,3],lamp:[11,30],chess:[18,45],plant:[22,45],easel:[9,35],weights:[60,40],rug:[20,60],yoga:[3,10],vanity:[85,240],desk:[95,320],table:[70,300],shelf:[78,260],mirror:[68,220],bike:[92,260],crib:[45,190],aquarium:[110,120],piano:[480,900],sofa:[150,900],fridge:[210,620],stove:[165,420],washer:[185,430],bed:[140,1100],bed2:[190,1300],arcade:[250,700],bench:[60,260]};
const pound652={snack:.6,meal:1.4,coffee:.8,water:1.1,soda:.8,gift:1,med:2,kit:16,fish:3,parts:7,canvas:5,groceries:9,petfood:8,seed:.1,fruit:1,detergent:3.2,tea:.4,pass:.1,fuel:2,toy:2,case390:14,juice64:4.4,appleBag:2.2,crisps:.8,grainBox:2.4,bagel4:1,milkJug:4.4};
const unit652=k=>pound652[k]??liters(k)*1;
const bagLb652={none:0,belt:.5,tote:1.4,pack:2.2,trail:4.6,sling:.7,mini:1.1,satchel:2.4,roller:2.6,duffel:2};
const lbs652=n=>G.modern.miles===false?(n*.4536).toFixed(1)+' kg':(n<10?+n.toFixed(1):Math.round(n))+' lb';
const weigh652=o=>small664(o)?weigh664(o):o.t==='furn'?haul652kinds[o.k]?.[0]||60:o.t==='home'||o.t==='car'?.2:o.t==='wallet'?.4:.1;
function load652(){
 let n=bagLb652[G.carry.wear]||0;for(const k in G.inv)if(own(ITEMS,k)&&G.inv[k]>0)n+=G.inv[k]*unit652(k);
 for(const u of units300())if(u.data.place300===carried300())n+=volume300(u.id)*1.1;
 for(const o of G.slots651?.objs||[])if(on652(o))n+=weigh652(o);
 return n+(wallet651()?.4:0)+.4
}
// Comfortable for a day: about 35 lb for most adults, more with training.
const comfort652=()=>Math.round((35+p.skills.body*4+(trait('athlete')?9:0))*(p.bio.injury>3?.7:1));
const lift652=()=>70+p.skills.body*8+(trait('athlete')?15:0);
let burden652={at:-9,r:0};
function strain652(){if(worldTime-burden652.at>.5||worldTime<burden652.at||burden652.p!==p)burden652={at:worldTime,p,r:load652()/comfort652()};return burden652.r>1||!!haul652()}
const slow652=()=>strain652()?cl(1.12-burden652.r*.16,.56,.96):1;
// --- both hands full
const haul652=()=>G?.slots651?.objs?.find(o=>o.t==='furn'&&o.at===me652('hands'));
const theft652=()=>!!p.lot&&!mineLot652(p.lot)&&(G.access?.forced&&G.access.id===p.lot||!!L[p.lot]?.private);
const mineLot652=lot=>lot===homeId()||residing246(lot)||holdsKey(lot)||!!ownerKey(L[lot])||!!G.property.fitted262?.[lot];
function burgle652(){
 G.access??={id:p.lot};if(G.access.burgled652)return;G.access.burgled652=true;
 changeHeat(1,G.access.forced?'Burglary':'Theft of personal belongings');G.rep=cl((G.rep||0)-3,-100,100)
}
const cars652=()=>{const c=nearbyCargo();return c&&canReachCar(c)&&!isOpenRide(c)?c:null};
const carRoom652=c=>cargoLimit(c,'trunk')-usedSpace(storageFor(c).trunk)-foldedVolume(c);
const loaded652=c=>(G?.slots651?.objs||[]).reduce((n,o)=>n+(o.t==='furn'&&o.at==='car:'+c.id+':trunk'?haul652kinds[o.k]?.[1]||0:0),0);
function takeFurn652(f){
 if(haul652())return toast('Your hands are full.');const lb=haul652kinds[f.k]?.[0];
 if(!lb||f.prop||!nearPiece550(f)||!theft652())return;
 if(lb>lift652())return toast('Too heavy to lift alone · '+lbs652(lb)+'.');
 if(goods652(f))return toast('Empty it first.');
 const lot=p.lot,room=roomFurniture(),i=room.indexOf(f);if(i<0)return;
 const s=things652(),l=s.loot[lot]??={day:G.day,gone:[]};
 room.splice(i,1);l.gone.push([f.k,f.i,f.j].join('|'));
 add652({t:'furn',k:f.k,c:Math.round(f.condition??80),up:int(f.upgrade,0,0,2),col:isColor(f.col)?f.col:'',hot:lot,at:me652('hands')});
 burden652.at=-9;burgle652();useHands('packUp');hudTimer=0;saveTimer=39;toast(FURN[f.k][0]+' in your arms · '+lbs652(lb))
}
const goods652=f=>places550().spots.some(t=>t.lot===p.lot&&t.fixed.startsWith(f.k+':'+(f.prop||'')+':'+(f.i+f.j*11)+':')&&itemCount(t.bag))||things652().objs.some(o=>o.at.startsWith(['at',p.lot,f.k,f.i,f.j,''].join('|')));
function setDown652(o=haul652()){
 if(!o)return;const q=p.lot?{x:p.x+sin(p.a)*.5,z:p.z-cos(p.a)*.5}:freeFoot(localPoint(p,0,.9));
 o.at='floor|'+p.lot+'|'+q.x.toFixed(2)+'|'+q.z.toFixed(2);burden652.at=-9;hudTimer=0;saveTimer=39;toast(name652(o)+' put down.')
}
function stow652(c,o=haul652()){
 if(!o||!canReachCar(c)||isOpenRide(c))return;if(!reach664(c,'trunk'))return toTrunk664(c);const v=haul652kinds[o.k][1],room=carRoom652(c);
 if(v>room)return toast('It needs '+v+' L. This trunk has '+Math.max(0,room)+' L free.');
 o.at='car:'+c.id+':trunk';burden652.at=-9;hudTimer=0;saveTimer=39;useHands('packUp');toast(name652(o)+' in the '+CAR[c.type].n+' trunk.')
}
function store652(o=haul652()){
 if(!o||!atShelf())return;if(G.room.stock.length>=90)return toast('Your furniture storage is full.');
 G.room.stock.push({k:o.k,r:0,condition:o.c,upgrade:o.up||0,col:o.col||''});drop652(o);burden652.at=-9;hudTimer=0;saveTimer=39;toast(FURN[o.k][0]+' put in home storage · place it with '+keyHint('b')+', or sell it at Pawn Kings.')
}
const floor652=o=>{const [,lot,x,z]=o.at.split('|');return {lot,x:+x,z:+z}};
const nearFloor652=()=>(G.slots651?.objs||[]).find(o=>o.at.startsWith('floor|')&&floor652(o).lot===p.lot&&dist(floor652(o),p)<1.8);
function lift652up(o){if(o.t!=='furn'){if(small664(o))return pick664(o);o.at=me652('pocket:0');hudTimer=0;saveTimer=39;return}if(haul652())return toast('Your hands are full.');if(weigh652(o)>lift652())return toast('Too heavy to lift alone.');o.at=me652('hands');burden652.at=-9;hudTimer=0;saveTimer=39;useHands('packUp')}
function prompt652(rows){
 if(!G||!p||p.ride||dialogue||playerStop()||p.q.length||inFacility()||exchange)return;const o=haul652();
 if(o){
  for(let i=rows.length-1;i>=0;i--)if(rows[i][0]==='r')rows.splice(i,1);
  const c=!p.lot&&cars652();rows.unshift(c?['r',reach664(c,'trunk')?'Load the '+name652(o).split(' · ')[0].toLowerCase()+' into the trunk':'Carry it to the trunk',()=>stow652(c)]:atShelf()?['r','Put it in home storage',()=>store652()]:['r','Put it down',()=>setDown652()]);return
 }
 const rob=G.access?.forced&&theft652(),f=nearFloor652();if(rob)for(let i=rows.length-1;i>=0;i--)if(rows[i][0]==='r')rows.splice(i,1);
 if(rows.some(v=>v[0]==='r'))return;
 if(f)return rows.push(['r','Pick up the '+name652(f).split(' · ')[0].toLowerCase(),()=>lift652up(f)]);
 if(rob)rows.push(['r','Search',()=>show('bag')])
}
function tick652(){
 const o=haul652();if(!o)return;
 if(p.ride||p.down||p.ward||swimming()){const c=car();if(c?.own&&!isOpenRide(c)&&haul652kinds[o.k][1]<=carRoom652(c))o.at='car:'+c.id+':trunk';else setDown652(o)}
}
// Taken into custody: other people's things do not come out with you.
function seize652(){for(const o of [...(G?.slots651?.objs||[])])if(on652(o)&&(o.hot||o.t==='wallet'))drop652(o)}
// --- what is in somebody else's rooms. The same place holds the same things
// until about ten days after a break-in, when the owner has replaced them.
function hash652(t){let h=G.seed^0x652;for(const c of t)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0}
function seedLot652(){
 if(!theft652())return;const s=things652(),lot=p.lot;
 for(const id in s.loot)if(G.day-s.loot[id].day>=10)forgetLot652(id);
 if(s.loot[lot])return;
 const ids=Object.keys(s.loot);if(ids.length>=12)forgetLot652(ids.sort((a,b)=>s.loot[a].day-s.loot[b].day)[0]);
 s.loot[lot]={day:G.day,gone:[]};
 const r=rng(hash652(lot+':'+Math.floor(G.day/10)));r();const home=!!L[lot].private,sex=r()<.5?'woman':'man',who=pickSeed(r,firstNames[sex])+' '+pickSeed(r,familyNames);let wallet=home&&r()<.62;
 if(home)clutter664(lot,'loot'+lot+Math.floor(G.day/10),4,lot);
 const cash=(f,i,v)=>add652({t:'notes',cash:Math.round(v),hot:lot,at:['at',lot,f.k,f.i,f.j,i].join('|')});
 for(const f of roomFurniture()){
  const caps=capacities550(f),put=(side,bag)=>{if(caps[side]>0&&places550().spots.length<440)addSpot550(furnPos(f),lot,clean550(bag,caps[side]),'',true,f.k+':'+(f.prop||'')+':'+(f.i+f.j*11)+':'+side)};
  if(f.prop){if(f.prop==='till'&&caps[1]&&r()<.75)cash(f,1,20+r()*110);continue}
  if(!home&&!['desk','shelf','fridge','mirror'].includes(f.k))continue;
  if(f.k==='fridge')put(0,{water:1+Math.floor(r()*3),fruit:Math.floor(r()*3),snack:Math.floor(r()*2)});
  if(f.k==='shelf')put(0,r()<.5?{med:1,parts:Math.floor(r()*2)}:{tea:1,canvas:Math.floor(r()*2)});
  if(f.k==='sink')put(0,{detergent:1});
  if(f.k==='desk'){if(r()<.6)cash(f,0,8+r()*62);put(1,{pass:r()<.4?1:0,coffee:r()<.4?1:0})}
  if(f.k==='mirror'&&r()<.45)put(0,{gift:1});
  if(wallet&&['desk','table','vanity','bed','bed2','sofa'].includes(f.k)&&r()<.5){wallet=false;add652({t:'wallet',n:who,cash:Math.round(12+r()*78),cards:['Driver license','Bank card'],hot:lot,at:['at',lot,f.k,f.i,f.j,caps[1]?1:0].join('|')})}
 }
}
function forgetLot652(id){
 const s=things652();delete s.loot[id];delete publicRooms[id];
 for(const o of [...s.objs])if(o.at.startsWith('at|'+id+'|'))drop652(o);
 const v=places550().spots;for(let i=v.length-1;i>=0;i--)if(v[i].lot===id&&v[i].private&&v[i].fixed)v.splice(i,1)
}
const thin652=(lot,fs)=>{const l=G?.slots651?.loot?.[lot];return l?.gone.length?fs.filter(f=>!l.gone.includes([f.k,f.i,f.j].join('|'))):fs};
// --- the worn bag is a thing too: hang it up, leave it in the car, or put it
// down with everything still in it.
function bagDown652(){
 const kit=bagLocations(),w=kit.wear;if(w==='none'||p.ride||p.q.length||inFacility()||G.surrender||exchange)return;
 if(load300()||printLoad363())return toast('Take the laptop, phones and library books out first.');
 if(places550().spots.length>=500)return;const K=kit651(),bag={},cells=[];
 for(const e of K.at)if(slotType651(e.s)==='bag'){bag[e.k]=(bag[e.k]||0)+e.n;cells.push({s:'box:'+slotNo651(e.s),k:e.k,n:e.n})}
 for(const k in bag)G.inv[k]-=bag[k];
 const t=addSpot550(p.lot?p:freeFoot(localPoint(p,0,.6)),p.lot,bag,bagTypes[w].name+' · Yours');Object.assign(t,{pack:w,color:kit.colors[w]||''});store651().box['spot:'+t.id]=cells;
 kit.owned=kit.owned.filter(k=>k!==w);delete kit.stowed[w];kit.wear='none';kit651();burden652.at=-9;hudTimer=0;saveTimer=39;return t
}
function bagUp652(t){
 const kit=bagLocations();if(!t?.pack||!spotNear550(t))return;if(kit.wear!=='none')return toast('Take off the bag you are wearing first.');
 const K=kit651(),cells=box651({id:'spot:'+t.id,spot:t,bin:t.bag});kit.wear=t.pack;if(!kit.owned.includes(t.pack))kit.owned.push(t.pack);if(t.color)kit.colors[t.pack]=t.color;
 for(const k in t.bag)G.inv[k]=(G.inv[k]||0)+t.bag[k];for(const e of cells)K.at.push({s:'bag:'+slotNo651(e.s),k:e.k,n:e.n});
 const v=places550().spots;v.splice(v.indexOf(t),1);delete store651().box['spot:'+t.id];kit651();burden652.at=-9;hudTimer=0;saveTimer=39;return true
}
// --- paying. Off by default: cash only, as before. With the card in the
// wallet you carry, the wallet can also pay by card by itself.
const noCard652=/^(Street incident|Lucky Mesa|Private purchase|Farm stand|Repayment)/;
let cashOnly652=false;
const card652=()=>wallet651()&&(()=>{const o=find652('bank');return !!o&&spot652(o)==='wallet'})();
const auto652=()=>!cashOnly652&&G?.slots651?.pay&&G.slots651.pay!=='cash'&&card652();
function charge652(v,t){
 if(v>=0||cheats.rich||!auto652()||noCard652.test(t))return 0;
 const need=-v,bank=G.slots651.pay==='card'?Math.min(Math.floor(G.bank),need):Math.max(0,Math.ceil(need-G.cash));
 if(bank<=0||bank>G.bank||need-bank>G.cash)return 0;
 return bankChange(-bank,'Card · '+t)?bank:0
}
// --- keys
function keyless652(c){
 if(!engine652(c))return false;const k=find652('car',c.id);
 if(!k||on652(k)&&(spot652(k)!=='wallet'||wallet651())||k.at.startsWith('car:'+c.id+':'))return false;
 toast('No keys to this car on you. They are '+whereIs652(k)+'.','var(--gold)');return true
}
function lockedOut652(){
 if(has652('home'))return false;const a=G.house.map(id=>G.people[id]).find(a=>a&&a!==p&&!a.dead&&a.lot===homeId());
 if(a){toast(shortName(a)+' let you in.');return false}
 const k=find652('home'),pay=purse607()>=95,h=pay?.5:2;
 confirmBox('Locked out','Your home keys are '+whereIs652(k)+'. '+(pay?'A locksmith can open the door and cut a new set. $95, 30 minutes.':'You cannot pay a locksmith. The building manager can let you in and lend you a set in about 2 hours.'),()=>{
  if(pay&&!spend(95,'Locksmith'))return back();closeAll();k.at=me652('pocket:0');advance(h);if(!G.over&&!p.lot)enterLot(homeId())
 },pay?'Call locksmith · $95':'Wait 2 hours');
 return true
}
// --- the inventory screen
function read652(o,ref){
 if(ref==='pack')return G.carry.wear==='none'?null:{ref,type:'pack',icon:'bag',name:bagTypes[G.carry.wear].name,sub:'Worn · '+bagTypes[G.carry.wear].space+' L · '+lbs652(bagLb652[G.carry.wear])};
 const m=boxOf651(o),[t,x]=[ref.slice(0,ref.indexOf(':')),ref.slice(ref.indexOf(':')+1)];
 if(t==='worn'){const v=wearing652(x);return v?{ref,type:'worn',slot:x,v,icon:x==='eyes'?'eye':x==='wrist'?'clock':'star',name:wearName652(x,v),sub:'Worn'}:null}
 if(t==='bagat')return m&&storedAt652(m).includes(x)?{ref,type:'bagat',k:x,box:true,icon:'bag',name:bagTypes[x].name,sub:bagTypes[x].space+' L · stored'}:null;
 if(ref==='packup:')return m?.spot?.pack?{ref,type:'packup',box:true,icon:'bag',name:bagTypes[m.spot.pack].name,sub:itemCount(m.spot.bag)+' things inside'}:null;
 if(t==='fix'){const f=m?.f;return f&&furn652(f)&&x===f.k?{ref,type:'fix',f,box:true,icon:FURN[f.k][7],name:FURN[f.k][0],sub:lbs652(haul652kinds[f.k][0])+' · '+haul652kinds[f.k][1]+' L'}:null}
 if(t==='obj'){const q=ensure652().objs.find(v=>v.id===x);if(!q)return null;const here=on652(q)&&(spot652(q)!=='wallet'||wallet651());return here||m&&q.at===key651(m)?{ref,type:'obj',q,box:!here,icon:icon652(q),name:name652(q),sub:sub652(q)}:null}
 return null
}
const furn652=f=>theft652()&&!f.prop&&!!haul652kinds[f.k];
const storedAt652=m=>{const c=m.side==='trunk'&&G.cars.find(c=>m.id==='car:'+c.id+':trunk');return m.id==='shelf'&&atShelf()?G.carry.owned.filter(k=>k!=='none'&&storedBag(k)==='home'):c?G.carry.owned.filter(k=>storedBag(k)===c):[]};
function guests652(m){
 const out=[],key=key651(m);if(key)for(const q of ensure652().objs)if(q.at===key)out.push({ref:'obj:'+q.id,icon:icon652(q),name:name652(q),sub:sub652(q)});
 for(const k of storedAt652(m))out.push({ref:'bagat:'+k,icon:'bag',name:bagTypes[k].name,sub:'Bag'});
 if(m.spot?.pack)out.push({ref:'packup:',icon:'bag',name:bagTypes[m.spot.pack].name,sub:'Your bag'});
 if(m.f&&furn652(m.f))out.push({ref:'fix:'+m.f.k,icon:FURN[m.f.k][7],name:FURN[m.f.k][0]+' · '+lbs652(haul652kinds[m.f.k][0]),sub:'Furniture'});
 return out
}
const slims652=(K,s)=>ensure652().objs.filter(q=>q.at===me652(s)&&(s!=='wallet'||wallet651())).map(q=>['obj:'+q.id,icon652(q),q.t==='license'?'Driver license':name652(q)]);
function move652(o,a,dest,m){
 const no=t=>{o.result=t;Sound.play('move');redraw(true)},done=t=>{o.pick='';say651(o,t)},t=slotType651(dest),toBox=dest.startsWith('box'),q=a.q;
 if(a.type==='pack'){
  if(!toBox||!m)return no('Hang it at home, put it in your trunk, or put it down.');
  const c=G.cars.find(c=>m.id==='car:'+c.id+':trunk');
  if(m.id==='shelf'&&atShelf())return exchangeBag('none');if(c)return exchangeBag('none',c);
  if(m.id==='ground'||m.spot&&!m.spot.fixed){const v=bagDown652();if(!v)return no('Not now.');o.box='spot:'+v.id;return done('Bag put down, with everything in it.')}
  return no('A bag goes on the floor, on the home shelves or in a trunk.')
 }
 if(a.type==='bagat')return exchangeBag(a.k,G.cars.find(c=>m.id==='car:'+c.id+':trunk')||null);
 if(a.type==='packup')return bagUp652(m.spot)?done('Bag on.'):no('Take off the bag you are wearing first.');
 if(a.type==='fix'){takeFurn652(a.f);o.pick='';return redraw(true)}
 if(a.type==='worn'){
  if(toBox&&(!m||m.private||m.id==='ground'))return no('Keep it on you, or put it somewhere of yours.');if(!toBox&&!['pocket','bag'].includes(t))return no('It goes in a pocket or the bag.');
  const at=toBox?key651(m):me652(t==='bag'?'bag':dest);if(!at)return no('Not there.');add652({t:a.slot,v:a.v,own:p.id,at});wear652(a.slot,0);return done(a.name+' taken off.')
 }
 const doc=['id','license','bank'].includes(q.t);
 if(toBox&&!a.box&&m?.id==='ground'){lay664(q);return done(name652(q)+' put down.')}
 if(!toBox&&q.t==='gun'&&long664(q.k)&&t==='pocket')return no('Too long for a pocket.');
 if(q.t==='junk'&&q.k==='umbrella'&&t==='pocket')return no('Too big for a pocket.');
 if(q.t==='furn'){
  if(!toBox){if(!a.box)return;if(m.private)robbed662(m);lift652up(q);return done(haul652()===q?name652(q)+' in your arms.':'')}
  if(a.box)return;const c=G.cars.find(c=>m?.id==='car:'+c.id+':trunk');if(c)stow652(c,q);else if(m?.id==='shelf')store652(q);else if(m?.id==='ground'||m?.spot)setDown652(q);else return no('Too big to go there.');return done(on652(q)?'':'Put away.')
 }
 if(q.t==='notes'){if(toBox)return;if(m?.private)robbed662(m);const n=q.cash;drop652(q);G.cash+=n;const K=kit651(),s=dest==='wallet'&&wallet651()?'':t==='bag'?'bag':t==='pocket'?dest:'pocket:0';if(s)K.loose[s]=(K.loose[s]||0)+n;return done(money(n)+' taken.')}
 if(toBox){
  const key=key651(m);if(a.box)return;if(!key||(q.own?!safe651(m):m.private))return no(q.own?'Leave this at home or in your own car, not here.':'Not here.');
  q.at=key;return done(name652(q)+' → '+m.name)
 }
 if(dest==='wallet'){if(!doc)return no('Only cash and cards fit in a wallet.');if(!wallet651())return no('Your wallet is not with you.');q.at=me652('wallet')}
 else{if(!['pocket','bag'].includes(t))return no('It goes in a pocket or the bag.');if(a.box&&m?.private)robbed662(m);q.at=me652(t==='bag'?'bag':dest)}
 done(name652(q)+' → '+(dest==='wallet'?'wallet':t==='bag'?'bag':slotName651(dest).toLowerCase()))
}
function acts652(o,a,m){
 const go=(l,d,off)=>btn(l,()=>move651(o,a.ref,d),'small',off),pocket=live651('pocket:1')?'pocket:1':'pocket:0';
 if(a.type==='pack')return btn('Bags',()=>show('packs'),'small')+(m?go(m.id==='shelf'?'Hang up':m.id.endsWith('trunk')?'Put in trunk':'Put down','box',!(m.id==='shelf'||m.id.endsWith('trunk')||m.id==='ground'||m.spot&&!m.spot.fixed)):'');
 if(a.type==='bagat'||a.type==='packup')return go('Put on','bag');
 if(a.type==='fix')return go(haul652kinds[a.f.k][0]>lift652()?'Too heavy alone':'Lift with both hands','hand:r',haul652kinds[a.f.k][0]>lift652()||!!haul652());
 if(a.type==='worn')return go('Take off',pocket)+btn('Change',()=>openLook(),'small',!!p.ride||!!G.heat||inFacility()||!!p.q.length);
 const q=a.q,box=m?go(m.id==='ground'?'Put down':'Put in '+m.name.split(' · ')[0].toLowerCase(),'box',q.t==='furn'?!(m.id==='shelf'||m.id.endsWith('trunk')||m.id==='ground'||m.spot):m.id==='ground'?false:q.own?!safe651(m):!key651(m)||!!m.private):'';
 if(q.t==='furn')return a.box?go('Lift','hand:r',!!haul652()):box;
 if(q.t==='notes')return go('Take','pocket:0');
 if(small664(q))return (a.box?go('Take',live651('bag:0')?'bag':pocket):(q.t==='gun'?btn('Use this one',()=>{locker().choice=q.k;hudTimer=0;say651(o,name664(q)+' selected. '+keyHint('h')+' draws it.')},'small'):btn('Throw away',()=>{drop652(q);o.pick='';say651(o,'Gone.')},'small'))+(q.t==='gun'&&long664(q.k)?'':go('To pocket',pocket)))+(a.box?'':box);
 let h=a.box?go('Take',['id','license','bank'].includes(q.t)&&wallet651()?'wallet':pocket):'';
 if(q.t==='wallet'&&!a.box&&q.cash)h+=btn('Take out '+money(q.cash),()=>{const n=q.cash;q.cash=0;G.cash+=n;const K=kit651();K.loose['pocket:0']=(K.loose['pocket:0']||0)+n;say651(o,money(n)+' taken out.')},'small');
 if(q.t==='wallet'&&!a.box&&!q.cash)h+=btn('Throw away',()=>{drop652(q);o.pick='';say651(o,'Gone.')},'small');
 if(worn652[q.t]&&!a.box)h+=btn('Wear',()=>{const was=wearing652(q.t);wear652(q.t,q.v);if(was)q.v=was;else drop652(q);o.pick='';say651(o,'On.')},'small');
 if(!a.box&&['id','license','bank'].includes(q.t))h+=spot652(q)==='wallet'?go('To pocket','pocket:0'):go('To wallet','wallet',!wallet651());
 if(!a.box&&['id','license'].includes(q.t))h+=btn('Documents',()=>show('credentials'),'small');
 return h+(a.box?'':box)
}
const paying652=()=>{const s=things652();return `<div class="pay652">${select('Pay with',s.pay,{cash:'Cash only',both:'Cash, then card',card:'Card, then cash'},v=>{s.pay=valid(v,['cash','both','card'],'cash');saveTimer=39;redraw(true)})}<small>${s.pay==='cash'?'Shops take cash from you. Your card is used only where you choose it.':card652()?'Uses the card in this wallet. '+money(G.bank)+' in Palmera Trust.':'Needs your bank card in the wallet you carry.'}</small></div>`};
const loadLine652=()=>{const n=load652(),c=comfort652();return `<div class="load652"><span>Carrying <b>${lbs652(n)}</b></span><small>${n>c?'Over your comfortable '+lbs652(c)+' · no running'+(n>c*1.5?', slower':''):'Comfortable up to '+lbs652(c)}</small>${meter(cl(n/c*100,0,100),n>c?'var(--gold)':'var(--green)')}</div>`};
// --- saved games
function restore652(raw,s,g){
 const at=v=>typeof v==='string'&&v.length<90&&(/^me:[\w-]+:(wallet|bag|hands|pocket:[0-6])$/.test(v)&&own(g.people,v.split(':')[1])||/^(shelf|car:\d{1,9}:(cabin|trunk|glove)|spot:\d{1,9}|at\|[\w-]+\|\w+\|\d{1,2}\|\d{1,2}\|[01]|floor\|[\w-]*\|-?\d{1,5}(\.\d+)?\|-?\d{1,5}(\.\d+)?)$/.test(v));
 s.objs=[];s.loot={};s.seq=int(raw.seq,0,0,1e9);if(own(L,raw.tidy664||''))s.tidy664=raw.tidy664;s.pay=valid(raw.pay,['cash','both','card'],'cash');const seen=new Set();let hands=0;
 for(const o of arr(raw.objs).slice(0,400)){
  if(!o||typeof o.id!=='string'||!/^[\w:@-]{1,40}$/.test(o.id)||seen.has(o.id)||!at(o.at))continue;const q={id:o.id,t:o.t,at:o.at};
  if(mine652.includes(o.t)||own(worn652,o.t)){if(!own(g.people,o.own))continue;q.own=o.own;if(o.t==='car')q.ref=int(o.ref,0,1);if(own(worn652,o.t)){q.v=int(o.v,0,0,20);if(!q.v)continue}}
  else if(o.t==='wallet')Object.assign(q,{n:text(o.n,'Someone',40),cash:int(o.cash,0,0,1e6),cards:arr(o.cards).slice(0,4).map(c=>text(c,'Card',24))});
  else if(o.t==='gun'&&own(parts548,o.k)){q.k=o.k;if(o.found)q.found=true;else{if(!own(g.people,o.own))continue;q.own=o.own}}
  else if(o.t==='junk'&&own(junk664,o.k))q.k=o.k;
  else if(o.t==='notes')q.cash=int(o.cash,0,0,1e6);
  else if(o.t==='furn'&&own(haul652kinds,o.k)){Object.assign(q,{k:o.k,c:num(o.c,80,0,100),up:int(o.up,0,0,2),col:isColor(o.col)?o.col:''});if(o.at.endsWith(':hands')&&hands++)continue}else continue;
  if(own(L,o.hot||''))q.hot=o.hot;seen.add(q.id);s.objs.push(q)
 }
 for(const id of Object.keys(raw.loot||{}).slice(0,14))if(own(L,id))s.loot[id]={day:int(raw.loot[id]?.day,1,0,g.day),gone:arr(raw.loot[id]?.gone).filter(k=>typeof k==='string'&&/^\w+\|\d{1,2}\|\d{1,2}$/.test(k)).slice(0,60)}
}
// --- seen in the world
function furnMesh652(o,x,z,a,y){
 const k=o.k,c=o.col||({lamp:'#8a6a4b',plant:'#4d7a4b',radio82:'#3f5269',coffeemaker:'#30343f',stereo:'#2b2f3a',tube82:'#4b4540',yoga:'#6f8fae',rug:'#a35d4d'})[k]||'#7d6350',v=cl(Math.cbrt(haul652kinds[k][1])*.105,.22,.78);
 tr(x,z,a,y);
 if(['tv','panel82','vista82'].includes(k)){const w=k==='panel82'?.72:k==='tv'?1.02:1.42;box(0,0,0,w,w*.58,.06,'#1d212b');box(0,.03,-.034,w*.94,w*.5,.008,'#0c0f16');box(0,.06,-.04,w*.3,w*.2,.004,'#2c3a50')}
 else if(k==='lamp'){cylinder(0,0,0,.1,.03,c,8);cylinder(0,.02,0,.018,.72,c,6);cylinder(0,.7,0,.17,.24,'#f3dcae',9,.11)}
 else if(k==='plant'){cylinder(0,0,0,.13,.22,'#a56a4b',8,.16);oval(0,.45,0,.24,.26,.24,c,7)}
 else if(k==='rug'||k==='yoga')link([-.55,.09,0],[.55,.09,0],k==='rug'?.13:.07,c,k==='rug'?.13:.07,8);
 else{box(0,0,0,v*1.25,v*.8,v*.8,c);box(0,v*.8,0,v*1.27,.02,v*.82,tint(c,1.2));box(0,v*.2,-v*.41,v*.7,v*.4,.01,tint(c,.55))}
 tr()
}
function floorThings652(){
 for(const o of G.slots651?.objs||[])if(o.at.startsWith('floor|')){const q=floor652(o);if(o.t!=='furn'){if(q.lot===p.lot&&dist(q,p)<22)junkMesh664(o,q.x,.05,q.z,1);continue}if(q.lot===p.lot&&dist(q,p)<34)furnMesh652(o,q.x,q.z,0,.045)}
 for(const t of G.places550?.spots||[])if(t.pack&&t.lot===p.lot&&dist(t,p)<32){const c=packColor(t.pack,t.color),w=.24+bagTypes[t.pack].space*.004;tr(t.x,t.z,.4,.04);tapered(0,0,.2,w,.3,.2,w*.8,.16,c);box(0,.05,.31,w*.7,.14,.04,tint(c,.6));box(0,.3,.2,.06,.05,.02,tint(c,.5));tr()}
}
// --- 653 · Cloth hangs. Everything drawn with the torso used to turn with it
// as one stiff piece, so a skirt or a long coat stuck out behind a person who
// bent over. Below the hip it now falls straight and rests on the thighs.
let hang652=null,fold652=[0,.46];
