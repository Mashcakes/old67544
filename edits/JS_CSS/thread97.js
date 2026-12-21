// Garments, not profile sliders. The dye actually changes the selected
// copy. Saved outfits follow its serial number, including a failed batch.
const fabric97=[['Cotton',9,0,1],['Denim',15,1,1],['Rayon',17,2,1],['Polyester',12,2,2],['Silk',29,4,1]];
const finishNames97=['Plain','Contrast hem','Twin stripe','Pocket patch','Piped yoke'];
const dyes97=[['All-purpose',4,.36],['Fiber reactive',11,.12],['Disperse',15,.13],['Studio service',32,0]];
const parts97=['Top / dress','Bottom / skirt','Trim'];
const toolNames97=['No tools','Hand sewing kit','Tabletop machine'];
const threadLink97=()=>tile('shirt','Tailoring & dye','Sew, repair or dye individual pieces',()=>openAtelier97());
const piece97=(a,id)=>a?.rack96?.look.find(t=>t.id===(id??worn96(a)));
function wearDown97(a,n,id){const t=piece97(a,id);if(t)t.condition=cl(t.condition-Math.max(1,Math.round(n*(1.55-t.quality*.009))),0,100)}
function wearFeel97(a){const t=piece97(a);if(!t)return;
 if(t.condition<53||t.quality<35){moodlet('uncomfortable','The seams could use another pass.',2.5,32,a);changeNeed({comfort:-7},a)}
 else if(t.quality>=85){changeNeed({comfort:8},a);moodlet('confident','It fits just right.',3,24,a)}
}
function finish97(f,hip,waist,should,w,wide,preview){
 const b=preview?current()?.arg:null;
 const t=b?.model97===f?b.finish97:preview&&current()?.id==='look'?match96(f,'look'):piece97(faceActors.get(f));
 if(!t||t.model!==f.look||!t.trim&&t.condition>42)return;
 const col=f.pal.accent;
 if(t.trim===1)clothBand(hip+.008,hip+.056,.251*wide,.19,.242*wide,.187,col);
 if(t.trim===2)for(const n of [0,1]){const y=should-.138-.064*n;clothBand(y,y+.032,w*(1-.046*n),.19,w*(1.01-.046*n),.189,col)}
 if(t.trim===3){box(-.093*wide,should-.214,-.183,.108*wide,.112,.029,col);box(-.093*wide,should-.127,-.2,.104*wide,.008,.006,f.pal.shirt)}
 if(t.trim===4)for(const s of [-1,1])link([s*w*.84,should+.019,-.147],[0,should-.141,-.189],.019,col,.018,5);
 if(t.condition<43)for(let i=0;i<(t.condition<30?5:2);i++)box(.147*wide,waist+.03*i,-.157,.079,.018,.024,tint(f.pal.shirt,1.46))
}
function swatchMix97(a,b,t){return '#'+blend(a,b,t).map(c=>Math.round(cl(c,0,1)*255).toString(16).padStart(2,'0')).join('')}
function dyePlan97(o){
 const d=dyes97[o.dye],t=piece97(p,o.id),fabric=fabric97[t.material],k=o.area,shade=t.colors[k];
 const dark=rgb(shade).reduce((a,b)=>a+b,0)<rgb(o.color).reduce((a,b)=>a+b,0)-.34;
 const pro=o.dye===3,wrong=!pro&&o.dye&&o.dye!==fabric[3],skill=rack96().skill;
 const risk=pro?0:cl(d[2]+(wrong?.38:0)+.027*fabric[2]+(100-t.condition)*.0027-skill*.021-(o.test?.111:0),.018,.88);
 const uptake=pro?1:cl(.91-(wrong?.48:o.dye===0?.14:0)-(dark?.36:0)+skill*.01,.12,1);
 const result=swatchMix97(shade,o.color,uptake);
 return {fee:d[1]+(!pro&&o.test?3:0),h:pro?.84:(o.test?.82:.62),label:'Dye '+parts97[k].toLowerCase(),risk,wrong,dark,pro,result,shade,t,part:k}
}
function order97(){
 const i=mod(G.seed+G.day*37,6),model=[1,8,12,3,15,4][i];
 return {model,material:[0,1,2,0,3,4][i],trim:[2,3,4,1,3,0][i],quality:44+5*i,price:62+17*i,client:['The campus choir','A bike messenger','A wedding guest','The dance club','A delivery team','A film stylist'][i]}
}
function tailorPlan97(o){
 const b=rack96(),sew=o.tab==='cut',job=o.tab==='orders',t=piece97(p,o.id),workshop=clothShop96(),dye=o.tab==='dye';
 const laundry=p.lot==='laundry',atHome=atShelf()||!!(L[p.lot]?.dorm&&holdsKey(p.lot));
 const f=workshop?closestFixture(['counter','fit','rack']):dye?closestFixture(['sink','washer']):closestFixture(['table','desk']);
 const kit=Math.max(b.kit,workshop?1:0),tool=kit===2,material=fabric97[o.fabric],skill=b.skill;
 const difficulty=material[2]+(o.trim?1:0)+(wardrobe[o.model][2]>72?1:0);
 const fee=material[1]+(o.trim?5:0)+Math.floor(wardrobe[o.model][2]*.105)+(o.mock?4:0)+(workshop&&!b.kit?3:0);
 const h=(1.14+.16*difficulty+(o.mock?.39:0))*(tool?.71:1)*(1-.028*skill);
 const estimate=cl(52+5.35*skill+(tool?12:0)+(o.mock?13:0)-4.6*difficulty,20,98);
 const plan=dye?dyePlan97(o):sew||job?{fee,h,label:job?'Sew commission':'Sew outfit',estimate,job}: {fee:6,h:tool?.33:.59,label:'Mend outfit',t};
 const w=washPiece79(p,t.id);
 plan.issue=G.access?.forced||p.ride||G.heat||inFacility()||p.q.length?'Finish your current activity first.':!workshop&&(!atHome&&(!dye||!laundry)||plan.pro)?'Use a clothing store workbench.':!dye&&!kit?'Buy tools in a clothing store to sew at home.':!f?dye?'Use a working sink or washer.':'Use a desk or table.':!floorReady(L[p.lot],plan.h)?'Not enough time before closing.':job&&!workshop?'Meet the client at a clothing store.':job&&b.trade===G.day?'You finished today’s commission.':sew&&b.look.length>=310?'Wardrobe full.':!sew&&!job&&t.id===worn96(p)?'Change out of this piece first.':!sew&&!job&&(w?.spot||w?.until>now())?'Wash and dry this piece first.':dye&&t.condition<30?'Mend the fabric first.':dye&&plan.shade===o.color?'Choose a different dye color.':o.tab==='mend'&&t.condition>=100?'This piece needs no repairs.':G.cash<plan.fee?'Not enough cash.':'';
 return {...plan,station:f}
}
function work97(o){
 const v=tailorPlan97(o),a=p,where=p.lot,b=rack96(),day=G.day,job=order97(),lab=text(o.name,'',22),draft=clone(o.model97),test=o.test;
 if(v.issue)return toast(v.issue);
 const desc=o.tab==='dye'?'This permanently changes copy '+linenName96(o.id)+'. '+Math.round(v.risk*100)+'% chance of uneven dye or damage. Drying takes 2 hours.':v.job?'Paid if the stitching reaches '+job.quality+'% quality. Otherwise keep the piece.':o.tab==='cut'?'Add a separate outfit to your wardrobe.':'Improve fabric condition without changing its color.';
 confirmBox(v.label,desc+' '+spanLabel(v.h)+' · supplies '+money(v.fee)+'.',()=>{back();guardTime(v.h,()=>{
  if(a!==p||where!==p.lot||tailorPlan97(o).issue)return;
  perform(o.tab==='dye'?'sink':'notes',v.label,v.h,v.fee,()=>{
   if(p!==a||p.lot!==where||G.day!==day||v.job&&b.trade===day||!spend(v.fee,'Tailoring · '+v.label))return;
   const roll=rng((G.seed+Math.imul(++b.work,45413)+day*9839)>>>0);roll();let line='';
   if(v.t){
    const t=v.t;
    if(o.tab==='dye'){
     const fail=roll()<v.risk;
     const damage=fail?Math.round(roll(13,41)*(test?.65:1)):o.dye===0?4:0;
     const color=fail?swatchMix97(v.result,roll()<.5?'#633c2d':'#314556',roll(.33,.74)):v.result;
     t.colors[v.part]=color;t.condition=cl(t.condition-damage,0,100);t.source='dye';
     for(const f of a.outfits)if(f.copy96===t.id)paintItem96(f,'look',t);
     linen79(a).pieces[t.id]={use:0,until:now()+v.h+2};
     line=(fail?'Uneven color · ':'Dyed · ')+color.toUpperCase()+' · '+t.condition+'% condition · dry in 2h'
    }else{t.condition=Math.min(100,t.condition+Math.round(roll(42,64)+b.skill*4));t.quality=Math.min(100,t.quality+3);line='Repaired · '+t.condition+'% condition'}
   }else{
    const quality=Math.round(cl(v.estimate+roll(-9,10),15,100));
    if(v.job)b.trade=day;
    if(v.job&&quality>=job.quality){b.income+=pay(job.price,'Willow · '+job.client);line=job.client+' accepted · '+money(job.price)+' · '+quality+'% quality'}
    else{
     const fresh=!wearingOwned('look',draft.look);if(fresh)ownPieces().look.push(draft.look);
     const newPiece=Object.assign(tagPiece96(draft,'look',fresh?draft.look:b.next++,'sewn'),{trim:o.trim,material:o.fabric,quality,label:lab||'Handmade '+(b.work)});
     b.look.push(newPiece);line=(v.job?'Returned by the client. ':'')+newPiece.label+' · '+quality+'% quality · added to wardrobe'
    }
   }
   b.skill=cl(b.skill+(v.job?.59:v.t?.31:.53),0,10);skill('art',.17);changeNeed({energy:-v.h*4,fun:7});advance(v.h);saveTimer=38;toast(esc(line));msg('Willow Atelier',line)
  },v.station)
 })},v.label+' · '+money(v.fee))
}