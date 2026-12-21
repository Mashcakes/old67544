// The same off-camera ledger pays for the food shown in the close-up.
function consume323(a,item){
 const b=a.kit322;if(!b?.[item])return false;
 b[item]--;b.uses++;const drink=item==='water';
 changeNeed(drink?{water:49,bladder:-6}:{food:36,water:-2,comfort:3},a);
 if(!drink)a.bio.nutrition=cl(a.bio.nutrition+7,0,100);
 remember322(b,drink?'Drank a packed bottle':'Ate a packed snack');return true
}
function free323(a,types){
 if(!a.lot||a.lot!==p.lot||!types.length)return;
 const fits=f=>types.includes(f.prop)||types.includes(f.k);
 return roomFurniture().filter(f=>fits(f)&&stationAvailable(f)&&!reserved(f)&&!p.q.some(t=>t.station===f)&&!people().some(b=>b!==a&&b.seated&&b.lot===a.lot&&dist(b,furnPos(f))<1.2)).sort((f,g)=>dist(a,furnPos(f))-dist(a,furnPos(g)))[0]
}
function begin323(a,what,label,f,kind,need='fun',item=''){
 if(residentSteps.has(a)||!a.kit322||a.lot!==p.lot||a.down||a.inCare||a.ward||a.ride||a.seated||a===routineGuest()||journeys65.has(a)||callerBusy(a)||speakingWith(a)||a.flee>worldTime||detained(a)||peerTalking65(a)||isSceneActor(a)||a===incoming?.a)return false;
 const q=prepareStep({kind,label,need,item,every323:what,mark323:f&&stamp315(f),spot323:a.where},f||null,a);
 q.path=routeStep(a,q);if(!q.path)return false;
 q.total=what==='bag'?3.82:what==='phone'?4.34:what==='shift'?6.88:5.08;
 a.target=null;a.motion=0;residentSteps.set(a,q);return true
}
function need323(a,n,h,sleep){
 if(!a.kit322||!independent322(a)||sleep||a.ward||!G.flags.motives)return false;
 const item=n==='food'?'snack':n==='water'?'water':'';
 const present=h<.03&&a.lot===p.lot&&dist(a,p)<48;
 if(present&&residentSteps.has(a))return true;
 if(!present&&residentSteps.get(a)?.every323)residentSteps.delete(a);
 if(!item||!a.kit322[item])return false;
 if(!present)return consume323(a,item);
 if(journeys65.has(a)||a.ride||a.seated||speakingWith(a)||a.flee>worldTime||callerBusy(a))return a.need[n]>10;
 const f=free323(a,['sofa','booth','seat','table']);
 const label=item==='snack'?'Eating a packed snack':'Taking a water break';
 return begin323(a,'bag',label,f,'packUp',n,item)||begin323(a,'bag',label,null,'packUp',n,item)||a.need[n]>10
}
const atWork323={desk:'Working at the computer',counter:'Sorting orders',till:'Checking receipts',shelf:'Organizing the shelves',stove:'Preparing orders',easel:'Working on a painting',terminal:'Checking the terminal',coffeemaker:'Making coffee',bench:'Checking tools',piano:'Rehearsing',weights:'Practicing a set'};
function idle323(a,distance){
 const b=a.kit322;
 if(!b||!G.flags.autonomy||!independent322(a)||b.next>now()||a.pause>worldTime||a.reactUntil>worldTime||distance>41||a.flee>worldTime||a===routineGuest()||meetingPlace(a)||groupDance(a))return false;
 const def=DEF[a.id],seed=mix69(G.seed,def.i||1,Math.floor(now()*4));
 b.next=now()+.24+(seed%17)*.021;
 if(a.where===def.home&&(G.h<6.1||G.h>22.5)||distance<1.43)return false;
 const duty=isOnDuty(a),study=def.student||a.where==='library',phone=b.charge>4;
 let f;
 if(duty&&a.lot){
  const keys=a.where==='gym'?['weights','counter']:a.where==='studio'?['easel','piano']:a.where==='diner'?['stove','counter','coffeemaker']:a.where==='cafe'?['coffeemaker','counter']:['desk','terminal','till','counter','shelf','bench'];
  f=free323(a,keys);if(f)return begin323(a,'shift',atWork323[f.k]||'Working',f,['desk','stove','easel','piano','weights','coffeemaker'].includes(f.k)?f.k:'packUp');
  return false
 }
 if(duty)return false;
 if(study&&a.lot&&(f=free323(a,['shelf','desk','table'])))return begin323(a,'study',f.k==='desk'?'Working on coursework':'Reading',f,f.k==='desk'?'desk':'shelf');
 if(a.lot&&seed%4===0&&(f=free323(a,['piano','easel','arcade','shelf'])))return begin323(a,'hobby',f.k==='shelf'?'Reading':'Taking a break',f,f.k);
 if(seed%5===1&&b.idle<=now()&&a.need.social<74&&phone)return begin323(a,'call','Calling a friend',null,'packUp','social');
 if(phone&&b.idle<=now()&&(a.need.fun<73||seed%3===0))return begin323(a,'phone','Checking '+handsetModels[b.phone][0],free323(a,['sofa','booth','seat']),'packUp','fun');
 if(!phone&&a.lot&&(f=free323(a,['desk'])))return begin323(a,'power','Charging a phone',f,'packUp');
 return false
}
function pose323(a,q,u,kind,tilt,sipTime,aim,chair){
 const f=q.station;
 if(f?.k==='sofa'){aim(-.43,.18,PI);chair(.636)}
 else if(f?.k==='table'){aim(f.prop==='seat'||f.prop==='booth'?0:-.68,.56);chair(.54)}
 if(q.every323==='call')kind='dial';
 else if(q.every323==='bag'){kind=u<.21?'packUp':q.item==='snack'?'bite':'sip';sipTime=(u-.21)/.79}
 else if(q.every323==='phone'||q.every323==='power'){kind='texting';tilt=.115}
 else if(q.every323==='study'&&f.k==='table')kind='reading';
 return {kind,tilt,sipTime}
}
function complete323(a,q){
 const b=a.kit322;if(!b||!independent322(a))return;
 if(q.item)return consume323(a,q.item);
 if(q.every323==='call'||q.every323==='phone'){
  if(b.charge<1)return;b.idle=now()+1.37;b.charge=Math.max(0,b.charge-(q.every323==='call'?3.31:1.83));b.reads++;changeNeed({[q.need]:8},a)
 }else if(q.every323==='power')b.charge=Math.min(100,b.charge+9);
 else if(q.every323!=='shift'){changeNeed({fun:6,comfort:2},a);stress(-1,a)}
 remember322(b,q.label)
}
function service323(a,v){
 const f=v.atObject323;if(v.act323||!f||!v.focus||!a.lot||dist(a,v.focus)>2.16||!roomFurniture().includes(f)||reserved(f)||f.condition<=0||p.q.some(t=>t.station===f))return;
 const task=f.k==='desk'||f.prop==='terminal'?'typing':v.aim==='lunch'&&v.r.bite250===G.day?'bite':v.aim==='breakfast'?'sip':v.aim==='study'?'reading':v.aim==='work'?'packUp':v.job==='Student'?'reading':'texting';
 v.act323=true;a.react=task;a.reactUntil=worldTime+3.6+v.roll%3
}
