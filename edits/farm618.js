// 618 · A day on the farm. Wages, prices and yields are game tuning.
const crops618={straw:['Strawberries','fruit',3,14,7,4,'#4f8a41','#d23a3c'],tomato:['Tomatoes','veg',4,12,9,3,'#4b7f3d','#d8472f'],chile:['Chiles','spice',5,16,6,6,'#3f7a3f','#c42b2b']};
const bed618=i=>at617(172+(i%3)*4.6,218+Math.floor(i/3)*9.4);
const farm618=()=>G.farm618??={beds:Array(6).fill(null),work:0,fed:0,met:0};
function readFarm618(v){
 return {beds:Array.from({length:6},(_,i)=>{const b=v?.beds?.[i];return b&&own(crops618,b.k)?{k:b.k,grow:int(b.grow,0,0,30),dry:int(b.dry,0,0,9),wet:int(b.wet),dead:b.dead===true}:null}),work:int(v?.work),fed:int(v?.fed),met:int(v?.met)}
}
const farmOpen618=()=>G.h>=7&&G.h<18;
// Midnight: a watered or rained-on bed grows a day. Three dry days kill it.
function farmDay618(day){
 const f=G.farm618;if(!f)return;
 for(const b of f.beds){if(!b||b.dead)continue;if(b.wet>=day||G.weather==='Rain'){b.grow++;b.dry=0}else if(++b.dry>=3)b.dead=true}
}
const ripe618=b=>b&&!b.dead&&b.grow>=crops618[b.k][2];
function step618(label,h,fee,lines,motions,done){
 if(p.lot||!flats617(p))return;closeAll();
 guardTime(h,()=>livedStep('notes',label,h,fee,null,{outdoors:true,category:'excursion',title:label,speaker:'Odell Pruitt',seconds:cl(5+h*2,5.5,11),parts:lines.map((_,i)=>['Start','Work','Finish'][i]),motions,lines},done))
}
function shift618(){
 const f=farm618();if(f.work===G.day||G.h<6||G.h>14||!G.flags.motives&&false)return;
 step618('Field shift',3,0,['Gloves are in the bucket. Hat’s not optional.','Fill the flat, not your pockets.','That’s a good morning’s work.'],['exercise','exercise','stretch'],()=>{
  f.work=G.day;pay(57,'Field work');changeNeed({energy:-20,water:-28,hygiene:-24,food:-14,comfort:-10,social:8});
  if(G.flags.biology){p.bio.load=cl(p.bio.load+17,0,100);p.bio.sore+=1.1;p.bio.fitness=cl(p.bio.fitness+1,0,100);if(G.weather!=='Rain'&&tempNow()>31)p.bio.exposure=cl(p.bio.exposure+9,0,100)}
  skill('body',.3);if(!G.parole.free)compliance(2);saveTimer=39
 })
}
function pickOwn618(){
 step618('Pick strawberries',.5,8,['One basket each. We weigh the kids too.','Red all the way up, or leave it.','You ate more than you paid for. Everybody does.'],['stretch','exercise','stretch'],()=>{G.pantry.fruit=(G.pantry.fruit||0)+3;changeNeed({fun:20,food:9,social:5,hygiene:-4});toast('+3 fruit for your kitchen','var(--green)');saveTimer=39})
}
function goats618(){
 const f=farm618();step618('Feed the goats',.25,3,['Flat hand. That one’s Escrow. Don’t trust her.','They like you. They like anybody.','Check your shoelaces before you go.'],['reach','reach','stretch'],()=>{f.fed=G.day;changeNeed({fun:17,comfort:4});stress(-9);saveTimer=39})
}
function basket618(k,cost,n){if(!farmOpen618()||!spend(cost,'Farm stand'))return;G.pantry[k]=(G.pantry[k]||0)+n;saveTimer=38;toast('+'+n+' '+foodDefs[k].toLowerCase()+' for your kitchen','var(--green)');redraw(true)}
function plant618(i,k){const f=farm618(),c=crops618[k];if(f.beds[i]&&!f.beds[i].dead||!spend(c[3],'Plant starts · '+c[0]))return;f.beds[i]={k,grow:0,dry:0,wet:G.day,dead:false};changeNeed({hygiene:-3,fun:5});saveTimer=38;redraw(true)}
function water618(i=-1){const f=farm618();let n=0;f.beds.forEach((b,j)=>{if(b&&!b.dead&&b.wet!==G.day&&(i<0||i===j)){b.wet=G.day;n++}});if(n){advance(.05*n);Sound.play('select');saveTimer=38}redraw(true)}
function harvest618(i,sell){
 const f=farm618(),b=f.beds[i];if(!ripe618(b))return;const c=crops618[b.k];f.beds[i]=null;
 if(sell)pay(c[4]*c[5],c[0]+' · farm stand');else G.pantry[c[1]]=(G.pantry[c[1]]||0)+c[4];
 skill('cook',.1);changeNeed({fun:9});wish('earn',sell?c[4]*c[5]:0);toast(sell?'Sold to the stand · '+money(c[4]*c[5]):'+'+c[4]+' '+foodDefs[c[1]].toLowerCase()+' for your kitchen','var(--green)');saveTimer=39;redraw(true)
}
V.farm618=o=>{
 const f=farm618(),tab=o.tab||'stand',open=farmOpen618();let b='';
 if(tab==='stand'){
  b=`<div class="speech">“${open?f.met?['The bank called. I told them the corn’s in a meeting.','Tomatoes are ugly this year. Taste better for it.','Drone says I’m efficient. Back says otherwise.'][mod(G.day,3)]:'Odell Pruitt. Third generation, fourth lender. Look around.':'Stand’s closed. Back at seven, same as the chickens.'}”</div><div class="stack">${[['fruit',9,3,'Strawberries, picked this morning'],['veg',8,4,'Greens, corn and ugly tomatoes'],['dairy',10,3,'Goat cheese and eggs'],['spice',6,2,'Dried chiles']].map(([k,c,n,t])=>tile('bag',foodDefs[k]+' · '+n,t+' · '+money(c),()=>basket618(k,c,n),'',!open||purse607()<c)).join('')}</div>`;f.met=G.day
 }else if(tab==='work'){
  const late=G.h<6||G.h>14,done=f.work===G.day;
  b=`<div class="stack">${tile('job','Field shift · 3 h','Paid the same day · '+money(57)+(done?' · done today':late?' · starts 6 AM to 2 PM':' · bring water'),shift618,'',done||late||!sportReady())}${tile('food','Pick your own · 30 min','Strawberries · '+money(8)+' a basket',pickOwn618,'',!open||purse607()<8)}${tile('heart','Feed the goats · 15 min',money(3)+' for a cup of feed',goats618,'',!open||purse607()<3)}</div><p>Piece rates, sore knees and a view of the hills. Honest work counts with your parole officer.</p>`
 }else{
  b=`<p>Rent a bed by planting it. Water every day, or let the rain. Three dry days and it’s compost.</p><div class="stack">${f.beds.map((v,i)=>{
   if(!v||v.dead)return `<div class="box"><b>Bed ${i+1}${v?' · dried out':' · empty'}</b><div class="actions">${Object.entries(crops618).map(([k,c])=>btn(c[0]+' · '+money(c[3]),()=>plant618(i,k),'small',purse607()<c[3])).join('')}</div></div>`;
   const c=crops618[v.k],ripe=ripe618(v),wet=v.wet===G.day;
   return `<div class="box"><b>Bed ${i+1} · ${c[0]}</b>${bar(ripe?'Ready to pick':'Day '+v.grow+' of '+c[2]+(v.dry?' · '+v.dry+' dry':''),Math.min(100,100*v.grow/c[2]),ripe?'var(--green)':'var(--gold)')}<div class="actions">${ripe?btn('Sell · '+money(c[4]*c[5]),()=>harvest618(i,true),'small primary')+btn('Take home · '+c[4]+' '+foodDefs[c[1]].toLowerCase(),()=>harvest618(i,false),'small'):btn(wet?'Watered today':'Water',()=>water618(i),'small',wet)}</div></div>`}).join('')}</div>${f.beds.some(v=>v&&!v.dead&&v.wet!==G.day)?btn('Water everything',()=>water618(),'fill'):''}`
 }
 return panel(FARM617.n,'Tule Flats · '+(open?'Open until 6 PM':'Closed · opens 7 AM'),tabs({stand:'Farm stand',work:'Work & visit',beds:'Your beds'},tab,k=>{o.tab=k;redraw()})+b,btn('Close',closeAll),'narrow','leaf')
};
function prompts618(a){
 if(!flats617(p)||p.ride||p.q.length||G.heat)return a;
 const spot=[[at617(131,217),7,'Farm stand','stand'],[bed618(1),9,'Your beds','beds'],[at617(74,232),17,'Goats & field work','work'],[at617(212,250),15,'Pick strawberries','work']].map(v=>[dist(p,v[0]),...v]).filter(v=>v[0]<v[2]).sort((x,y)=>x[0]-y[0])[0];
 if(spot&&!a.some(v=>v[0]==='e'))a.push(['e',spot[3],()=>show('farm618',{tab:spot[4]})]);return a
}
// Everything alive, drawn only near enough to be seen.
function life618(){
 if(watching||p.lot||dist(p,FARM617)>150&&!flats617(p))return;const t=worldTime,pen=at617(74,232);
 for(let i=0;i<5;i++){
  const x=pen.x+9*sin(t*.045+i*2.1)+(i%2?1:-1),z=pen.z+6*cos(t*.038+i*1.7),q={x,z};if(dist(q,p)>85||!visible(q,2))continue;
  const a=Math.atan2(cos(t*.045+i*2.1)*.4,sin(t*.038+i*1.7)*.23),graze=.5+.5*sin(t*.4+i*2),fur=['#efe7da','#8a6a4f','#d9c6a5','#5a4a44','#c9b08c'][i];
  tr(x,z,a);oval(0,.62,0,.23,.25,.46,fur,7);for(const s of [-1,1])for(const k of [-1,1])box(s*.14,.02,k*.3+.06*sin(t*3+i+s*k),.07,.46,.07,'#4b3b33');link([0,.72,-.36],[0,1.02-.55*graze,-.62],.11,fur,.09,6);oval(0,1.06-.6*graze,-.72,.1,.1,.17,fur,6);for(const s of [-1,1])link([s*.05,1.14-.6*graze,-.64],[s*.1,1.32-.6*graze,-.5],.025,'#3b322c',.012,4);tr()
 }
 for(let i=0;i<9;i++){
  const c=at617(112+i*2.7+3*sin(t*.09+i*3),236+4*cos(t*.07+i*2));if(dist(c,p)>55||!visible(c,1))continue;const peck=Math.max(0,sin(t*2.1+i*1.9));
  tr(c.x,c.z,t*.09+i*2);oval(0,.24,0,.12,.13,.18,i%3?'#b5673c':'#f2ebdd',6);oval(0,.42-.24*peck,-.17-.05*peck,.065,.08,.07,i%3?'#b5673c':'#f2ebdd',5);box(0,.47-.24*peck,-.18,.02,.06,.07,'#c93b32');for(const s of [-1,1])box(s*.05,0,0,.02,.14,.02,'#d79a3b');tr()
 }
 if(farmOpen618()){const q=at617(131.4,215.4);if(dist(q,p)<70&&visible(q,2)){const f=rescueLook325(1),o={...f,hair:5,shades:false,pal:{...f.pal,shirt:'#6d7f55',pants:'#46536a',accent:'#e8d9b4',hair:'#c9c3bb'}};humanoid(o,q.x,q.z,dist(p,q)<9?angle(q,p):PI,t*2,0,0,1,dist(p,q)<9?'talk':'');tr(q.x,q.z);cylinder(0,1.72,0,.3,.05,'#d9bd7c',12,.3);cylinder(0,1.76,0,.16,.15,'#d9bd7c',10,.14);tr()}}
 const f=G.farm618;if(f)f.beds.forEach((b,i)=>{if(!b)return;const at=bed618(i);if(dist(at,p)>60)return;const c=crops618[b.k],u=cl((b.grow+.35)/c[2],.12,1);for(let k=0;k<8;k++){const x=at.x+(k%2?.42:-.42),z=at.z-2.4+Math.floor(k/2)*1.6,h=(b.dead?.22:.85*u)*(1+.08*sin(k*7));tapered(x,.28,z,.2+.5*u,h,.2+.5*u,.1+.2*u,.1+.2*u,b.dead?'#8c7a4d':c[6]);if(ripe618(b))for(const s of [-1,1])oval(x+s*.2,.28+h*.62,z+s*.12,.08,.09,.08,c[7],6)}if(b.wet===G.day)flat(at.x,.305,at.z,1.8,5.9,'#43301f')})
}
