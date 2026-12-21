// Alcohol and impairment. Fictional Palmera rules and brands. The numbers
// follow the Widmark relation used for estimates in the USA: one standard
// drink is 14 g of alcohol, spread over about 68% of body mass for men and
// 55% for women, and the body clears about 0.015 a hour. It is a game model,
// not a way to judge whether a real person can drive.
Object.assign(ITEMS,{
 lager:['Tidewater lager',7,'1 standard drink · ages 21+',{water:5,bladder:-14,fun:6,comfort:3}],
 wine:['Canyon red · glass',11,'1.2 standard drinks · ages 21+',{bladder:-10,fun:7,comfort:5}],
 whiskey:['Rail End whiskey · double',14,'2 standard drinks · ages 21+',{bladder:-6,fun:8,comfort:4}]
});
const alcohol341={lager:1,wine:1.2,whiskey:2},LIMIT341=.08,MINOR341=.02;
const shelves341={bodega:['lager','wine'],market:['lager','wine','whiskey'],forecourt:['lager'],diner:['lager','wine'],harbor:['lager']};
const bac341=(a=p)=>a?.bio?.bac341||0;
const limit341=(a=p)=>a.f.age<21?MINOR341:LIMIT341;
function mass341(f){const h=cl(f.height>1.35?f.height/1.72:f.height||1,.8,1.25);return cl(70*h*h*(f.gender==='woman'?.88:f.gender==='man'?1.06:.97),44,125)}
function perDrink341(f){return 14/((f.gender==='woman'?.55:f.gender==='man'?.68:.615)*mass341(f)*1000)*100}
// Shops only offer alcohol to an adult who is not already visibly drunk.
function stock341(id,goods){
 const add=shelves341[id];if(!add||!p||p.f.age<21||bac341()>=.15)return goods;
 return goods.concat(add.filter(k=>!goods.includes(k)))
}
function drink341(k,a=p){
 const n=alcohol341[k];if(!n)return;
 const b=a.bio,room=Math.max(0,.36-(b.bac341||0)-(b.gut341||0));
 b.gut341=(b.gut341||0)+Math.min(room,n*perDrink341(a.f)*(a.need.food>60?.85:1));
 b.rounds341=(b.rounds341||0)+n;
 if(a===p){useHands('sip',2.15);stress(-2-n);if(car()&&atWheel())toast('Open container at the wheel.','var(--gold)')}
}
// Called for every person on every step of the city clock. dt is in hours.
function sober341(a,dt){
 const b=a.bio;if(!b||!a.need)return;
 if(b.warned341>0)b.warned341=Math.max(0,b.warned341-dt);
 if(b.hang341>0){b.hang341=Math.max(0,b.hang341-dt);if(!b.hang341&&a===p)toast('The hangover has passed.','var(--green)')}
 if(!(b.bac341>0)&&!(b.gut341>0))return;
 const take=(b.gut341||0)*cl(dt/(a.need.food>60?1:.5),0,1);
 b.gut341=(b.gut341||0)-take;if(b.gut341<.0004){b.bac341=(b.bac341||0)+b.gut341;b.gut341=0}
 b.bac341=Math.max(0,(b.bac341||0)+take-.015*dt);b.peak341=Math.max(b.peak341||0,b.bac341);
 a.need.water=cl(a.need.water-dt*b.bac341*70,0,100);a.need.bladder=cl(a.need.bladder-dt*b.bac341*90,0,100);
 if(b.bac341>=.25){a.hp=cl(a.hp-dt*6,1,100);if(!b.sick341){b.sick341=true;moodlet('unwell','I drank far too much.',5,70,a,true)}}
 else if(b.bac341>=.15&&!b.dizzy341){b.dizzy341=true;moodlet('unwell','The room is spinning.',3,52,a)}
 if(b.bac341<=0&&!b.gut341){
  if(b.peak341>=.1){b.hang341=cl(b.peak341*55,5,12);changeNeed({water:-18,energy:-12,comfort:-10},a);moodlet('unwell','Hangover. Water and rest will help.',6,58,a,true)}
  b.peak341=0;b.rounds341=0;b.sick341=b.dizzy341=false
 }
}
const tier341=v=>v<=0?'Sober':v<.02?'Trace':v<.05?'Light':v<.08?'Impaired':v<.15?'Over the limit':'Heavily intoxicated';
function alcoholText341(a=p){
 const b=a.bio,v=bac341(a),hours=v>0?v/.015:0;
 return v>0||b.gut341>0?v.toFixed(3)+' · '+tier341(v)+(b.gut341>.002?' · still rising':' · clear in about '+(hours<1?Math.ceil(hours*60)+' min':hours.toFixed(1)+' h')):b.hang341>0?'None · hangover '+b.hang341.toFixed(1)+' h':'None'
}
// Steering drifts with impairment. Nothing below 0.03; strong above 0.15.
function sway341(){
 const v=bac341();if(v<.03)return 0;
 const amp=cl((v-.03)*4.2,0,.5);return amp*(sin(worldTime*1.31)*.6+sin(worldTime*.47+1.7)*.4)
}
// A patrol that watches an impaired driver long enough sees the weaving.
function weave341(c,dt,mine){
 if(!mine||bac341()<.06||abs(c.s)<4){if(c)c.weave341=0;return ''}
 c.weave341=(c.weave341||0)+dt*cl((bac341()-.03)*10,.3,1.6);return c.weave341>2.2?'Weaving':''
}
