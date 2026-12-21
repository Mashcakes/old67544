// Daily kit of an independent resident. Store only ids and counts. The
// active household keeps its real separately stowed inventories and devices.
const owners322=new WeakMap();
const independent322=a=>a&&a!==p&&DEF[a.id]&&knownActor(a)&&!G.house.includes(a.id);
const tone322=['#4f6258','#72443c','#bc6d44','#b79b73','#793e58','#3c5162','#293345','#397580','#ad754d'];
const load322=b=>1+b.water*liters('water')+b.snack*liters('snack')+b.books;
const room322=(a,b)=>bagTypes[b.wear].space+pocketSize(a.f)-load322(b);
function readKit322(a,x={}){
 const d=DEF[a.id]||{},n=mix69(a.f.name.length+13,322,d.i||a.id.length),study=!!d.student||d.work==='college',sport=['gym','race','court'].includes(d.work)||a.f.likes.includes('Sports'),trade=['depot','walt','paint','cannery'].includes(d.work),office=['office','bank','library'].includes(d.work);
 const pool=study?['pack','roller','satchel']:sport?['duffel','pack','mini']:trade?['trail','roller','belt']:office?['satchel','tote','sling']:['mini','sling','belt','tote','pack','satchel'];
 const device=(study?['cove','moto','leaf']:office?['nova','lime','pixel']:['leaf','mini','cove','moto','pixel'])[n%(study||office?3:5)];
 const b={wear:own(bagTypes,x.wear)&&x.wear!=='none'?x.wear:pool[n%pool.length],color:isColor(x.color)?x.color:tone322[(n>>>6)%tone322.length],phone:own(handsetModels,x.phone)?x.phone:device,charge:num(x.charge,61+n%36,0,100),books:study?2:trade?1:0,water:int(x.water,1,0,2),snack:int(x.snack,1,0,2),normal:int(x.normal,a.f.look,0,wardrobe.length-1),shoes:int(x.shoes,a.f.shoes||0,0,footwear.length-1),wrist:int(x.wrist,a.f.wrist||0,0,wristItems.length-1),jewel:int(x.jewel,a.f.jewel||0,0,adornments.length-1),weather:!!x.weather,washed:int(x.washed),bought:int(x.bought),soil:num(x.soil,0,0,1),next:num(x.next,0,0,24e5),idle:num(x.idle,0,0,24e5),uses:int(x.uses),reads:int(x.reads),last:text(x.last,'',58),at:num(x.at,0,0,24e5)};
 while(b.snack>0&&room322(a,b)<0)b.snack--;
 while(b.water>0&&room322(a,b)<0)b.water--;
 return b
}
function kit322(a){return a.kit322??=readKit322(a)}
function remember322(b,last){b.last=last;b.at=now()}
function streetKit322(a,v){
 const n=v.roll,wear=({'Food service':['mini','belt','tote'],'Office hours':['satchel','roller','tote'],Student:['roller','pack','mini'],'Evening retail':['sling','mini','tote'],'Early shift':['pack','belt','trail']})[v.job]||['sling','pack','satchel'];
 const shift=v.at===v.work&&G.h>=v.start&&G.h<v.end;
 v.kit322={wear:wear[n%3],color:tone322[(n>>>5)%tone322.length],phone:['cove','moto','leaf','pixel'][(n>>>12)%4]};
 const f=a.f,base=v.attire322??={look:f.look,shirt:f.pal.shirt,pants:f.pal.pants,wrist:f.wrist||0,jewel:f.jewel||0,shades:f.shades};
 // This uniform is returned at clock-out. Do not recolor a shared outfit.
 const spec=shift&&({'Food service':[54,'#6c3842'],'Early shift':[17,'#3f5d72'],'Office hours':[16,'#e3d5bb'],'Evening retail':[54,'#356863']})[v.job];
 f.pal={...f.pal,shirt:spec?spec[1]:base.shirt,pants:spec?'#2a303e':base.pants};
 f.look=spec?spec[0]:base.look;f.wrist=base.wrist||((n>>>3)%3===1?1:0);f.jewel=shift?0:base.jewel||(!v.at&&n%7===2?4:0);f.shades=!!base.shades&&!v.at
}
function bag322(f,act){
 const a=owners322.get(f);if(!a||a===p||a.down||a.ward||a.inCare||a.seated||a.ride||f.mobility||['breathe','rest','curl','yoga','squat','bike','dance','wash','seated','sleep','reach'].includes(act))return;
 if(a.local250)return schedules250()&&!a.lot?a.local250.kit322:null;
 if(G.house.includes(a.id)){
  const v=G.carry?.away?.[a.id];return v?.wear&&a.lot!==homeId()?{wear:v.wear,color:G.carry.colors?.[v.wear]}:null
 }
 if(!G.flags.autonomy||!a.kit322||a.lot&&(a.lot===DEF[a.id]?.home||isOnDuty(a))||DEF[a.id]?.guard&&isOnDuty(a)||residentSteps.get(a)?.elapsed)return;
 return a.kit322
}
function arrive322(a,d){
 if(!independent322(a)||a.down||a.ward||a.inCare)return;
 const b=kit322(a),home=a.where===d.home||!!a.afters?.house&&a.where===a.afters.house;
 const work=isOnDuty(a),student=!!d.student,move=['gym','court','pitch','libertyTrack'].includes(a.where),shop=['walt','paint','depot','harbor','cannery'].includes(a.where),night=['club','sol','terrace','liveHall','moon'].includes(a.where),dress=work&&['bank','office','college'].includes(d.work)&&!student;
 const seed=mix69(G.seed,322,d.i||1),f=a.f,allowed=outfitsFor(f.gender),sport=move||(f.likes.includes('Sports')&&!work),outdoor=!a.lot&&!L[a.where]?.entry;
 const pick=list=>list.find(k=>allowed.includes(k))??b.normal;
 // Style follows fit, work, taste and the weather. Never change a public
 // swimmer's outfit, a chosen household look or a saved service uniform.
 const role=shop?pick([17,47,28]):dress?pick([38,21,20,43,16]):move?pick([67,61,11]):work&&['clinic','cafe','diner','shelter'].includes(d.work)?54:night?pick([b.normal,69]):b.normal;
 const rain=G.weather==='Rain'&&!home&&!work,desired=rain?40:home&&G.h<6?pick([1,0]):role;
 const closet=a.closet??=readCloset(a),owned=(k,i)=>{if(!closet[k].includes(i))closet[k].push(i)};
 const shoe=shop||rain?3:dress?1:move?4:b.shoes;
 owned('look',desired);owned('shoes',shoe);
 const list=rack96(a);
 for(const [k,id] of [['look',desired],['shoes',shoe]])if(!list[k].some(t=>t.model===id)){
  const item=tagPiece96({...f,[k]:id},k,id,'owned');
  if(k==='look'&&id!==b.normal)item.colors[0]=rain?'#436181':shop?'#51758a':dress?'#424556':move?'#246960':tone322[seed%9];list[k].push(item)
 }
 const fresh=t=>!!t.condition&&!damp183(washPiece79(a,t.id))&&!worn79(washPiece79(a,t.id));
 const top=list.look.find(t=>t.model===desired&&fresh(t))||list.look.find(t=>t.model===b.normal&&fresh(t))||list.look.find(fresh);
 if(top)paintItem96(f,'look',top);paintItem96(f,'shoes',list.shoes.find(t=>t.model===shoe));
 f.wrist=b.wrist||(sport?2:shop?6:dress?1:seed%3===0?4:0);f.jewel=shop||work&&['cafe','diner','clinic'].includes(a.where)?0:b.jewel||(!work&&f.likes.includes('Music')?4:night?(seed%2?13:3):0);
 if(!f.frames)f.shades=!!(outdoor&&G.weather==='Clear'&&G.h>=9&&G.h<18&&seed%5<3);
 owned('wrist',f.wrist);owned('jewel',f.jewel);owned('glasses',glassChoice(f));
 if(home&&G.flags.motives&&b.washed!==G.day){
  const used=list.look.filter(t=>t.id!==worn96(a)&&worn79(washPiece79(a,t.id)));
  if(used.length&&a.purse>=4){a.purse-=4;b.washed=G.day;
   for(const t of used)linen79(a).pieces[t.id]={use:0,odor183:0,until:now()+2.5};remember322(b,'Washed a load of clothes')}
 }
 b.next=Math.max(b.next,now()+.036+seed%9*.005)
}
function day322(a,d,h,sleep){
 if(!independent322(a)||watching)return;
 const b=kit322(a),home=a.where===d.home||a.afters?.house&&a.where===a.afters.house;
 const dock=home&&!journeys65.has(a)&&!a.ride&&(sleep||b.charge<37)||a.where===d.work&&!a.ride&&b.charge<9&&!d.guard;
 const speed=handsetModels[b.phone][4];b.charge=cl(b.charge+h*(dock?26/speed:-(sleep?.31:1.74/Math.sqrt(speed))),0,100);
 if(!G.flags.motives)return;
 b.soil+=h;
 if(b.soil>=.16){const cloth=linen79(a).pieces[worn96(a)]??={use:0};soil183(a,cloth,b.soil,sleep);b.soil=0}
 if(b.bought!==G.day&&!journeys65.has(a)&&!a.ride&&(home||['bodega','market','cafe','diner','commons'].includes(a.where))&&!sleep&&(!b.water||!b.snack)){
  let receipt=0;
  for(const [item,price] of [['water',home?0:2],['snack',home?2:4]])if(!b[item]&&a.purse>=price&&room322(a,b)>=liters(item)){a.purse-=price;receipt+=price;b[item]++}
  b.bought=G.day;remember322(b,receipt?'Packed supplies · '+money(receipt):'Refilled a bottle')
 }
}
function wait322(a,v){
 if(!G.flags.autonomy||!independent322(a)||a.dead||a.noContact||now()-v.at>48)return false;
 const b=kit322(a);
 return b.charge<1||a.inCare||a.ride||callerBusy(a)||residentSteps.has(a)||a.seated||((G.h<6||G.h>23.5)&&a.where===DEF[a.id]?.home)
}
function readPhone322(a){
 if(!G.flags.autonomy||!independent322(a))return;
 const b=kit322(a);b.reads++;b.charge=cl(b.charge-.73,0,100);remember322(b,'Replied on '+handsetModels[b.phone][0]);
 if(a.lot===p.lot&&dist(a,p)<45&&!journeys65.has(a)&&!speakingWith(a)){a.react='texting';a.motion=0;a.reactUntil=a.pause=worldTime+3.15}
}
function canShare322(a){
 if(!independent322(a)||!G.flags.autonomy||!G.flags.motives||unavailable(a)||!nearby(a,3)||a.ride||p.ride||a.inCare||G.heat||!relation(a.id).met)return '';
 const b=kit322(a),k=a.need.water<58&&G.inv.water?'water':a.need.food<58&&G.inv.snack?'snack':'';
 return k&&room322(a,b)>=liters(k)&&b[k]<2?k:''
}
function share322(a,k){
 if(k!==canShare322(a)||!k||!take(k,1))return false;
 const b=kit322(a);b[k]++;b.next=0;remember322(b,'Packed '+(k==='water'?'a bottle':'a snack'));changeRel(a,2);saveTimer=39;return true
}
function beside322(a){
 if(!independent322(a)||!a.kit322)return '';
 const b=a.kit322,k=canShare322(a),bag=bag322(a.f,'');
 const action=residentSteps.get(a)?.label||(a.react==='texting'&&a.reactUntil>worldTime?'Texting on '+handsetModels[b.phone][0]:'');
 return `<div class="box"><b>${esc(action||wardrobe[a.f.look][0])}</b><p>${[action&&wardrobe[a.f.look][0],footwear[a.f.shoes][0],bag&&bagTypes[bag.wear].name,a.f.wrist&&wristItems[a.f.wrist][0]].filter(Boolean).map(esc).join(' · ')}</p>${k?btn('Offer '+(k==='water'?'water':'a snack'),()=>{if(share322(a,k))toast(shortName(a)+' put it away.');redraw(true)},'small',false,'bag'):''}</div>`
}
