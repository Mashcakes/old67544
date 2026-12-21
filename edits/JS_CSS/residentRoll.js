Object.assign(pathsToWork,{
 finance:['meridian quay','Business',[1,4,15],'coffee pass'],advocacy:['lyle','General Studies',[0,1,2],'tea pass'],realty:['quay meridian','Business',[0,4,6],'coffee water'],stage:['lyric club','Fine Arts',[1,6,7],'water fruit'],horticulture:['growers','Health Sciences',[4,6,12],'seed fruit']
});
pathsToWork.maker[0]='studio lens';pathsToWork.kitchen[0]='diner bistro';pathsToWork.housekeeping[0]='wellness chemist';pathsToWork.service[0]='club diner wellness';
const cutFor=f=>{const type=f.gender==='woman'?'Female':f.gender==='man'?'Male':'';return type&&[type,'Unisex'].includes(wardrobe[f.look][1])?type+' + Unisex':'All'};
const matchesCut=(k,x)=>k==='All'||k===x||k.split(' + ').includes(x);
function interestChoices(f){const {nonbinary,...common}=orientations;return f.orientation==='nonbinary'?{...common,nonbinary:'Custom · see More options'}:common}
function identityOptions(f,refresh){return select('Additional romantic preferences',f.orientation,orientations,v=>{current().arg.choseInterest=true;f.orientation=v;refresh()})+select('Family planning',f.capacity,capacities,v=>f.capacity=v)+toggle('Simulate monthly rhythms',f.cycle,v=>{f.cycle=v;refresh()})+postureField(f)+select('Recreation support',f.protection,kitOptions,v=>f.protection=v)+`<small>Automatic settings follow your selection. Personal choices take priority.</small>`}
function otherDefaults(f,kit=false){return `<details class="note more-care"><summary>More options</summary>${postureField(f)}${kit?select('Recreation support',f.protection,kitOptions,v=>{f.protection=v;redraw(true)}):''}</details>`}
const rollKey=f=>JSON.stringify([int(f.age,27,18,99),f.background,f.trait,f.training,f.likes,f.asp,f.look]);
function nextHistory(f){
 if(f.background!=='new')return f.background;
 const pool=['new','service','courier','repair','kitchen','housekeeping','carer','horticulture','maker','team','stage'];
 if(+f.age<=27)pool.push('study','study','team','lifeguard');if(+f.age>20)pool.push('finance','realty','advocacy');
 if(f.asp==='knowledge'||f.trait==='scholar')pool.push('study','study','advocacy');if(f.asp==='fortune')pool.push('finance','realty');
 if(f.training==='strength'||f.trait==='athlete')pool.push('team','lifeguard');
 const recommendations={Sports:'team',Music:'stage',Dance:'stage',Cars:'repair',Photography:'maker',Art:'maker',Cooking:'kitchen',Gardening:'horticulture',Travel:'courier',Books:'study',Fashion:'service',Volunteering:'carer'};
 for(const like of f.likes)if(recommendations[like])pool.push(recommendations[like],recommendations[like]);return pick(pool)
}
function rollReveal(o,f){
 if(!o.roll||o.roll.key!==rollKey(f)){
  const history=nextHistory(f),g=newState(profile({...f,background:history}),'free',draftFlags),a=g.people.me,c=g.cars[0],j=a.job,d=careers[j?.id],l=L[g.property.home];
  o.roll={key:rollKey(f),seed:g.seed,history,role:g.uni?g.uni.dept+' student':d[5][j.level],where:g.uni?'Westgate University · term paid':L[j.id].n+' · '+clock(d[2])+'–'+clock(d[3]),home:l.n,area:l.parcel.area,car:CAR[c.type].n,cash:g.cash,bank:g.bank,bag:bagTypes[g.carry.wear].name,items:Object.entries(g.inv).map(([k,v])=>ITEMS[k][0]+(v>1?' ×'+v:'')).join(' · ')}
 }
 const r=o.roll;
 return `<div class="reveal"><div class="between"><b>Free life · your roll</b>${btn('Reroll',()=>{delete o.roll;redraw(true)},'small',false,'shuffle')}</div><div class="life-intro">${ic('job',25)}<div><strong>${r.role}</strong><small>${r.where}</small></div></div>${timeFact('Background',historySkills[r.history][0].split(' · ')[0])}${timeFact('Own home',r.home)}${timeFact('Vehicle',r.car)}${timeFact('Cash / savings',money(r.cash)+' / '+money(r.bank))}<small>${r.area} · ${r.bag}: ${r.items}</small><p>${f.background==='new'?'Based on your age, interests and training.':'Your chosen background stays fixed.'} Start game keeps this roll.</p>${btn('Edit background',()=>{o.tab='life';redraw()},'small fill',false,'user')}</div>`
}
function styleVenue(quote){
 const l=L[p.lot],here=counterOpen(l),shop=here&&['outfit','boathouse'].includes(l.template),salon=here&&l.template==='salon';
 if(quote.newItems.length&&!shop)return 'outfit';if(quote.hair&&!salon)return 'salon';
 if(!shop&&!salon&&!atShelf()&&!(l?.dorm&&holdsKey(l.id)))return homeId();return ''
}
const styleRouteLabel=id=>id===homeId()?'Find home':id==='salon'?'Find salon':'Find clothing store';
function styleNotice(){const l=L[p.lot],q=styleQuote(editModel),route=styleVenue(q);
 const notice=q.hair&&q.newItems.length?'Shop for clothes and get a haircut separately. Reset one before checking out.':route===homeId()?'Preview only. Change at home, in a fitting room or in your dorm.':route==='salon'?'Haircuts and hair color are salon services.':route==='outfit'?'Preview only. Buy pieces at an open clothing store.':l?.template==='salon'?'Salon · styling and hair services':atShelf()?'Home · wear your own pieces here.':'Try on a look before confirming.';
 return `<p class="fit-notice">${notice}</p>`
}
