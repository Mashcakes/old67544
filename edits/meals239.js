// Times, method and the mid-prep decision for the existing recipe IDs.
const methods239=[
 [38,'Simmer','The chowder is bubbling at the edge. How do you finish the base?','Lower the heat','Boil it hard','The broth stays smooth.','The dairy separates.'],
 [23,'Sauté','The skillet is crowded and the vegetables are steaming.','Cook in batches','Cover the pan','The edges brown nicely.','The vegetables turn soft.'],
 [9,'Layer','The fruit is juicy. When should the crunchy layer go on?','Just before serving','Mix it in now','The layers hold their crunch.','The grain soaks through.'],
 [34,'Bake','The flatbread is getting heavy under the filling.','Spread a thin layer','Pile it up','Crisp crust, all the way to the middle.','The middle stays soft.'],
 [26,'Sear','Steam is rising from the fish. The tortillas are ready.','Rest, then fill','Wrap immediately','The shells stay crisp.','The steam softens the shells.'],
 [32,'Steam','The liquid is absorbed. How do you finish the grains?','Rest off heat','Keep stirring','The grains separate with a fork.','The rice clumps together.'],
 [45,'Bake','The fruit has released a lot of juice.','Drain the filling','Pour it all in','The bottom crust is golden.','The bottom crust is soggy.'],
 [8,'Blend','The drink is thick and frothy. How do you finish it?','Pulse the spice in','Blend on high again','Smooth with a light foam.','The foam spills over.'],
 [28,'Stir-fry','The fish is done but the rice still needs a little color.','Set the fish aside','Stir them together','The fish flakes stay intact.','The fish breaks up.'],
 [17,'Toast','The bread is browning before the cheese melts.','Turn the heat down','Turn it up','A crisp melt.','The crust scorches.'],
 [24,'Pan cook','Your ingredients are cooking at different speeds.','Stagger the additions','Add all at once','Each bite keeps its texture.','The texture is uneven.']
];
const dishName239=i=>recipes[i]?.[0]||'House special';
const tileFood239=k=>16+Object.keys(foodDefs).indexOf(k);
const dishPic239=i=>i>=0?24+i:23;
const cold239=i=>i===2||i===7;
const shelfLife239=i=>cold239(i)?24:recipes[i]?.[1].includes('fish')?36:48;
const keeper239=()=>G.room.fs.find(f=>f.k==='fridge'&&!f.prop&&f.condition>0);
function readMeals239(x,g){
 const time=(g.day-1)*24+g.h;
 return arr(x).filter(v=>v&&Number.isInteger(v.i)&&v.i>=-1&&v.i<recipes.length&&Number.isFinite(v.at)&&v.at>=0&&v.at<=time+.001).slice(0,6).map(v=>({i:v.i,quality:int(v.quality,52,20,100),at:v.at,until:num(v.until,v.at,v.at,v.at+shelfLife239(v.i)),chef:text(v.chef,'Home',30)}))
}
function cool239(dt,lost){
 const warm=keeper239()?lost:dt;if(warm<=0)return;
 for(const m of G.chilled239)if(m.until>now())m.until=Math.max(m.at,m.until-warm*11)
}
function kitchenLink239(f){
 if(f.k!=='fridge'||!(atShelf()||holdsKey(p.lot)))return '';
 const saved=atShelf()?G.chilled239.length:0;
 return tile('food',saved?'Leftovers · '+saved+'/6':'Kitchen',saved?'Check dates, serve or clear portions':'Prepare a meal or a cold dish',()=>show('cook',{section:saved?'fridge':'prep'}))
}
function measures239(ing,batch=1){const counts={};for(const k of ing)counts[k]=(counts[k]||0)+batch;return Object.entries(counts)}
const shortage239=(ing,batch)=>measures239(ing,batch).filter(([k,n])=>availablePortions(k)<n).map(([k,n])=>foodDefs[k]+' × '+(n-availablePortions(k)));
const labelMeal239=v=>v>=88?'Excellent':v>=68?'Tasty':v>=50?'Simple':'Uneven';
const ticket239=i=>{
 const [min,verb,detail,first,second,good,poor]=methods239[i<0?recipes.length:i];
 const right=mix69(G.seed,239,G.day,i)%2;
 return {min,verb,detail,right,choice:right?[second,first]:[first,second],replies:right?[poor,good]:[good,poor]}
};
function selection239(o){
 const home=atShelf(),ing=(o.ingredients||[]).filter(k=>own(foodDefs,k)).slice(0,3),batch=home&&o.batch===2?2:1,keep=home&&!!o.keep;
 const i=ing.length===3?recipes.findIndex(r=>[...r[1]].sort().join()===ing.slice().sort().join()):-1;
 const cold=cold239(i),store=keep?batch:batch-1,desk=cold?'fridge':'stove';
 const f=p.lot&&(desk==='stove'&&roomFurniture().includes(o.stove239)&&o.stove239.condition>0?o.stove239:closestFixture([desk]));
 const missing=shortage239(ing,batch),t=ticket239(i),minutes=Math.max(5,Math.round((t.min+(batch-1)*(cold?4:9))*(1-.06*skillTier(p,'cooking')-.042*(f?.upgrade||0))));
 const issue=!home&&!holdsKey(p.lot)?'Use your home or dorm kitchen.':ing.length<3?'Choose three portions.':missing.length?'Missing: '+missing.join(', '):!f?'A working '+desk+' is needed.':store&&!keeper239()?'Place or repair a fridge first.':store+G.chilled239.length>6?'Not enough fridge space.':fault114(cold?'fridge':'stove')||((cold||store)&&outage114()===1?'Wait for power to return.':p.q.length?'Finish your current activity first.':'');
 return {i,t,ing,home,batch,f,cold,minutes,issue,missing,store,keep}
}
function stoveCheck239(q){
 const b=q.live.cook239;
 if(b.home!==atShelf()||!b.home&&!holdsKey(p.lot))return 'The kitchen is no longer available.';
 if(b.home&&outage114()===1)return 'Power interrupted. Ingredients kept.';
 if(b.store&&(!keeper239()||G.chilled239.length+b.store>6))return 'Check fridge space. Ingredients kept.';
 if(shortage239(b.ing,b.batch).length)return 'Check your ingredients.';
 return ''
}
function meterCook239(q){
 const v=q.live,b=v.cook239,h=(v.passed||0)-(v.metered239||0);
 if(h<=0||!b.home)return '';
 v.metered239=v.passed;const scale=1-(b.f.upgrade||0)*.105;
 useMeter114(h*(b.cold?.06:1.57)*scale,outage114()===2?0:h/q.duration*(b.cold?1:3)*scale);
 return stoveCheck239(q)
}
function taste239(m,a=p,saved=false){
 const r=recipes[m.i],quality=m.quality-(saved?Math.floor((now()-m.at)/7):0);
 changeNeed({food:Math.round((r?.[2]||55)*(.58+quality*.005)),water:cold239(m.i)?21:10,fun:quality>=70?16:6,comfort:10},a);
 a.bio.nutrition=cl(a.bio.nutrition+(r?29:13),0,100);
 moodlet(quality>=70&&r?r[3]:'content',(saved?'Enjoyed leftover ':'Made ')+dishName239(m.i)+'.',4,Math.round(quality*.52),a,quality>78)
}
function finish239(b,v){
 if(stoveCheck239({live:v}))return;
 for(const [k,n] of measures239(b.ing,b.batch))if(b.home)G.pantry[k]-=n;else take('ing_'+k,n);
 const perfect=v.answer===b.t.right,quality=Math.round(cl((b.i>=0?57:38)+(perfect?18:-12)+p.skills.cooking*2.65+b.f.upgrade*3-(100-b.f.condition)*.12,23,100));
 const meal={i:b.i,quality,at:now(),until:now()+shelfLife239(b.i),chef:shortName(p)};
 const discovered=b.i>=0&&!G.recipes.includes(b.i);
 if(discovered){G.recipes.push(b.i);wish('recipe')}
 if(!b.keep)taste239(meal);
 for(let n=0;n<b.store;n++)G.chilled239.push({...meal});
 if(b.home&&!b.cold)steam182('stove');
 if(b.home&&G.flags.accidents)b.f.condition=Math.max(0,b.f.condition-(b.cold?1:3)/(1+b.f.upgrade));
 if(G.party&&!b.keep)G.party.score+=perfect?23:10;
 skill('cooking',(.25+b.minutes/94)*(perfect?1.18:.83));wish('cook');hudTimer=0;saveTimer=38;
 banner(dishName239(b.i),[labelMeal239(quality),discovered?'Recipe learned':'',b.keep?'':'Served',b.store?b.store+' chilled':''].filter(Boolean).join(' · '),2800)
}
function start239(o){
 const b=selection239(o);if(b.issue)return toast(b.issue);
 const {i,t,f,cold,keep,minutes}=b,title=dishName239(i),duration=minutes/60;
 const v={category:'solo',title,speaker:title+' · '+t.verb,parts:['Prep portions',t.verb,keep?'Pack & label':'Plate & serve'],motions:['packUp',cold?'packUp':'stove',keep?'packUp':'meal'],seconds:cl(5+minutes*.117,5.6,11.3)*(1+handEffort120(p)),detail:t.detail,choice:t.choice,replies:t.replies,cook239:b,dish239:i};
 guardTime(duration,()=>livedStep(cold?'packUp':'stove',title,duration,0,f,v,()=>finish239(b,v)))
}
function serve239(m,id){
 const a=G.people[id],f=keeper239(),ok=()=>atShelf()&&keeper239()===f&&G.chilled239.includes(m)&&a&&G.house.includes(id)&&a.lot===p.lot&&!a.dead&&!a.ward&&!a.ride;
 if(!ok()||p.q.length||m.until<=now())return toast('Check the fridge and your household.');
 const self=a===p,l=closestFixture(['table'])||f;
 const v={category:'solo',title:dishName239(m.i),parts:['Unpack',self?'Eat':'Serve','Clear plate'],motions:['packUp',self?'meal':'speaking','packUp'],seconds:5.37,dish239:m.i};
 guardTime(.2,()=>livedStep(self?'meal':'packUp',dishName239(m.i),.2,0,l,v,()=>{
  if(!ok()||m.until<=now())return toast(m.until<=now()?'Past its use-by time.':'Nobody to serve. Food stays in the fridge.');
  G.chilled239.splice(G.chilled239.indexOf(m),1);taste239(m,a,true);
  if(!self){changeNeed({social:6});changeNeed({social:6},a);if(G.party)G.party.score+=6}
  saveTimer=38;banner(dishName239(m.i),'Served to '+shortName(a))
 }))
}
function fridge239(){
 const list=G.chilled239;
 if(!atShelf())return '<p>Stored meals are in your kitchen at home.</p>';
 if(!list.length)return `<div class="empty239">${ic('food',29)}<strong>No leftovers yet</strong><p>Choose Save for later or cook an extra serving. The household fridge holds six portions.</p></div>`;
 const people=G.house.map(k=>G.people[k]).filter(a=>a&&a!==p&&!a.dead&&!a.ride&&!a.ward&&a.lot===p.lot);
 const f=keeper239();return `<p>${!f?'No working fridge. Food will spoil faster.':outage114()===1?'Power is out. Food will spoil faster.':'Use the oldest portions first. Each row is one serving.'}</p>`+list.slice().sort((a,b)=>a.until-b.until).map(m=>{
  const old=m.until<=now(),short=m.until<=now()+.2;
  const drop=()=>{const at=list.indexOf(m);if(at>=0)list.splice(at,1);saveTimer=38;redraw(true)};
  return `<article class="left239"><div class="dish239"><i>${image214(dishPic239(m.i))}</i><div><strong>${dishName239(m.i)}</strong><small>${esc(m.chef)} · ${stamp232(m.at)} · ${labelMeal239(m.quality)}</small><small class="${short?'bad':''}">${old?'Expired':'Use by'} ${stamp232(m.until)}</small></div></div><div class="actions">${!old&&f?btn('Eat · 12 min',()=>serve239(m,p.id),'small primary',short||!!p.q.length)+people.map(a=>btn('Serve '+esc(shortName(a)),()=>serve239(m,a.id),'small',short||!!p.q.length)).join(''):''}${btn('Discard',()=>old?drop():confirmBox('Discard this portion?',dishName239(m.i)+' · '+stamp232(m.at),()=>{back();drop()},'Discard'),'small')}</div></article>`
 }).join('')
}
function recipes239(o){
 return `<p>Pick a recipe to set out the ingredients. Make it once to mark it in your book.</p>`+recipes.map(([name,ing],i)=>{
  const gap=shortage239(ing,1),known=G.recipes.includes(i);
  return `<button class="dish239 recipe239" ${action(()=>{o.ingredients=ing.slice();o.batch=1;o.section='prep';redraw()})}><i>${image214(dishPic239(i))}</i><div><strong>${name} ${known?ic('check',14):''}</strong><small>${ing.map(k=>foodDefs[k]).join(' · ')}</small><small class="${gap.length?'':'good'}">${ticket239(i).verb} · ${gap.length?'Need '+gap.join(', '):'In stock'}</small></div>${ic('right',16)}</button>`
 }).join('')
}
function prep239(o,b){
 const {i,t,cold,home,ing,missing,minutes,issue,batch,store,keep}=b,full=ing.length===3;
 const hero=`<div class="foodHero239">${image214(full?dishPic239(i):10)}<div><small>${full?(cold?'Cold prep':'Stovetop')+' · '+t.verb:'Mixing bowl · '+ing.length+'/3'}</small><strong>${full?dishName239(i):'What’s cooking?'}</strong><span>${full?minutes+' min · '+batch+' serving'+(batch===1?'':'s'):'Pick three portions or try a recipe'}</span></div></div>`;
 const slots=[0,1,2].map((_,n)=>{const k=ing[n];return k?`<button aria-label="Remove ${foodDefs[k]}" ${action(()=>{ing.splice(n,1);o.ingredients=ing;redraw(true)})}>${foodDefs[k]} ${ic('close',13)}</button>`:`<span>${ic('plus',15)}</span>`}).join('');
 const shelf=Object.entries(foodDefs).map(([k,name])=>{
  const n=Math.max(0,availablePortions(k)-ing.filter(id=>id===k).length*batch);
  return `<button aria-label="Add ${name}" ${action(()=>{o.ingredients=ing.concat(k);redraw(true)})} ${full||n<batch?'disabled':''} class="${!n?'out239':''}"><i>${image214(tileFood239(k))}</i><span>${name}</span><b>${n}</b></button>`
 }).join('');
 const serve=home&&full?`<div class="portion239"><div>${btn('−',()=>{o.batch=1;redraw(true)},'small',batch===1)}<b>${batch}</b>${btn('+',()=>{o.batch=2;redraw(true)},'small',batch===2)}</div>${['Eat now','Save for later'].map((label,n)=>`<button aria-pressed="${!!n===keep}" ${action(()=>{o.keep=!!n;redraw(true)})}>${label}</button>`).join('')}</div>`:'';
 const shop=missing.length?btn('Shopping list',()=>show('jotWrite228',{title:dishName239(i),list:true,body:missing.join('\n')}),'small',false,'file'):'';
 const summary=issue&&full?issue:store?'Chill '+store+' · Use within '+shelfLife239(i)+' hours.':full?'Serve one portion when ready.':'';
 return hero+`<div class="slots239">${slots}</div><div class="between"><h3>${home?'Pantry':'Carried portions'}</h3><small>${home?'At home':'Dorm kitchen'}</small></div><div class="shelf239">${shelf}</div>${serve}${summary?`<p class="${issue?'gold':''}">${esc(summary)}</p>`:''}<div class="actions">${shop}${pantryShortcut()}${G.inv.groceries?btn('Unpack groceries · '+G.inv.groceries,()=>useItem('groceries'),'small'):''}${G.inv.fish?btn('Unpack fish · '+G.inv.fish,()=>useItem('fish'),'small'):''}${btn('Market',()=>openMap('market'),'small',false,'pin')}</div>`
}
V.cook=o=>{
 const tab=o.section||'prep',b=selection239(o),prep=tab==='prep';
 const options={prep:'Prepare',book:'Recipes '+G.recipes.length+'/'+recipes.length,...(b.home?{fridge:'Fridge '+G.chilled239.length+'/6'}:{})};
 const head=tabs(options,tab,k=>{o.section=k;redraw()});
 return panel('The kitchen',short227(G.day,true)+' · Cooking '+p.skills.cooking.toFixed(1),head+(prep?prep239(o,b):tab==='book'?recipes239(o):fridge239()),btn('Back',back,'grow')+(prep?btn(b.ing.length<3?'Prepare':(b.cold?'Prepare':'Cook')+' · '+b.minutes+' min',()=>start239(o),'primary grow',!!b.issue,'food'):btn('Prepare',()=>{o.section='prep';redraw()},'primary grow',false,'food')),'narrow pantry239','food')
};
