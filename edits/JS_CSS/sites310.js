// The public-space network is deliberately independent of storefront IDs.
// site310 = local weekday, program, time, district note, short sign.
const stops310=[
 ['point310','Cormorant Point',9,-7,467,center(-7),'#6fcebf','Sketch the seabirds','Nature','sketch','art',0,0.5,5,21,[5,'Shorebird walk',8,'The long sand spit shelters a nesting colony. Stay on the marked path between the rushes.','POINT']],
 ['dunes310','Rail End Dunes',-2,9,center(-2),466,'#f1b36a','Draw the old signal tower','Travel','sketch','art',0,0.75,6,21,[6,'Sunset sketch club',17.5,'Passenger trains used to terminate at this windswept platform. The station is gone, but the signal still marks the shore.','RAIL END']],
 ['arcades310','The Arcade',3,5,road(3),center(5),'#ec9ab8','Try a linocut print','Art','sketch','art',4,0.5,10,21,[4,'Printmakers’ row',17,'A pedestrian passage through the garment district. Artists set up under the striped canvas awnings on Fridays.','PRINTS']],
 ['forge310','Forge Plaza',-2,6,road(-2),center(6),'#ffbd75','Taste a neighborhood recipe','Cooking','meal','cooking',7,0.5,9,19,[2,'Foundry lunch market',12,'The old loading street now connects the workshops to a row of food stalls. Wednesday is market day.','MARKET']]
].map(([id,n,i,j,x,z,col,desc,interest,pose,skillName,cost,duration,a,b,site310],v)=>{
 spot(id,n,i,j,x-center(i),z-center(j),'life',['C','R','A','F'][v],desc,true);
 const l=Object.assign(L[id],{col,coast:v<2,hours:[a,b],site310,sight:{interest,pose,skillName,cost,duration}});
 sights.push(l);return l
});
const stories310={
 point310:['A cormorant lifts its wings to dry. How do you start the sketch?','Trace its silhouette','Mark the waterline','You catch the angle of its wings just in time.','A second bird slips into the reflection.'],
 dunes310:['The sun catches the old signal. Which side of the tower do you draw?','Face the bay','Face the rails','The lantern glows above a field of mint-green water.','Tufts of rye grass grow through the sleepers.'],
 arcades310:['The ink is ready. What goes on your print?','The old storefronts','An abstract pattern','Your print shows three generations of shop signs.','A visitor asks if you used the tile floor as inspiration.'],
 forge310:['The cook offers you a taste of the dockworkers’ stew. What do you add?','Smoked peppers','Lemon and herbs','A slow heat comes through after the first bite.','The cook tells you which stall grows the herbs.']
};
const visitKey310=l=>'tour310_'+p.id+'_'+l.id;
function tour310(l,n){
 return !!(G.flags.socialEvents&&mod(n-1,7)===l.site310[0]&&G.cool[visitKey310(l)]!==n)
}
function dates310(day,add){
 for(const l of stops310)if(tour310(l,day)){
  const [,label,start]=l.site310,{cost,duration}=l.sight;
  add('walk310:'+l.id,label,l.coast?'sun':'star',start,start+duration,l.n+' · '+(cost?money(cost):'Free')+' · Meet on foot',()=>show('place',{id:l.id}),l.id,'extra')
 }
}
function visit310(l){
 const [weekday,name,time,note]=l.site310;
 let day=G.day+mod(weekday-mod(G.day-1,7),7);
 if(day===G.day&&(time+l.sight.duration<=G.h||!tour310(l,day)))day+=7;
 const slot=day<=100000&&tour310(l,day)&&dailySlots(day).find(t=>t.key==='walk310:'+l.id);
 const active=slot&&slot.from<=now()&&slot.to>now();
 const links=slot&&day<G.day+7?btn('Find time',()=>opening308(day,stamp272(slot)),'small',false,'calendar'):'';
 const body=slot?`<b>${esc(name)}</b><p>${active?'Under way · Use the activity above to join':short227(day,true)+' · '+plannerClock227(time)+' – '+plannerClock227(time+l.sight.duration)}</p><div class="actions">${!active?links+remind272(slot,day):''}${btn('Calendar',()=>show('calendar',{day}),'small')}</div>`:'';
 return `<div class="box"><p>${note}</p>${body}</div>`
}
function finish310(l){
 const [,name,time]=l.site310;
 if(!tour310(l,G.day)||G.h<time+l.sight.duration-.007||G.h>time+2*l.sight.duration+.007)return;
 G.cool[visitKey310(l)]=G.day;changeNeed({social:10});skill(l.sight.skillName,.24);
 logMemory(name+' · '+l.n,'inspired');saveTimer=39
}