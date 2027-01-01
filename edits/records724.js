// The FHWA 2026 report puts licensing at 87% of the 16+ population in
// 2024. That's not a rate for owners. Keep the existing age-based roll
// for non-drivers; a life with an established vehicle has a driving history.
function classes724(vehicles,history,job,age){
 const types=new Set(vehicles.map(driverClass).filter(Boolean));
 if(history==='rider')types.add('M');
 if(history==='transit'&&age>=21){types.add('B');types.add('P')}
 if(job==='taxi'&&age>=21)types.add('P');
 if(job==='post'||job==='drivingSchool'||history==='courier')types.add('D');
 return types.size?licenseTypes.filter(t=>t==='D'||types.has(t)):[]
}
function overview724(o,f){
 const d=o.edits||{},b=o.roll,ride={type:+(d.vehicle??b.type)},list=classes724([ride],b.history,d.role||b.id,f.age);
 return timeFact('On file','ID · Home title'+(driverClass(ride)?' · Registration':'')+(list.length?' · Class '+list.join(' / '):''))
}
function opening724(g,join=false,successor=''){
 const id=successor||'me',a=g.people[id],who=g.municipal.people[id],home=L[g.property.home],owner=g.property.deeds[home?.id]==='house',job=a.job,work=careers[job?.id],fleet=g.cars.filter(c=>c.own&&!c.loan&&!c.stolen),motor=fleet.filter(driverClass),day=g.day;
 if(!who||a.f.age<18)return g;
 // Same validity windows and services used by City Hall and DMV. Vary
 // time remaining without expiring a new player's documents at spawn.
 if(home&&(owner||work||fleet.length||g.uni||who.license))Object.assign(who,{card:day,social:day,address:home.id,proof:day+13});
 const classes=classes724(motor,a.f.background,job?.id,a.f.age);
 const term=(n,lo)=>day+lo+Math.floor(rng(g.seed*39+n*173+724)()*(28-lo));
 const hasD=classes.length||credentialData(g,id,{}).license;
 who.license=hasD?term(2,6):0;who.endorsements=classes.slice(1);
 // A new chapter changes only the person. The shared car, its renewal
 // date and the household's existing deed are not new purchases.
 if(successor)return g;
 for(const c of fleet)if(driverClass(c))g.municipal.fleet[c.id]=term(c.id+41,4);else delete g.municipal.fleet[c.id];
 // A creator re-roll replaces the draft records, not a resident's existing
 // signed agreements. No second purchase, insurance charge or loan.
 if(!join)g.harbor358=null;
 if(!owner&&!work)return g;
 const h=g.harbor358??={next:1000,policies:[],claims:[],docs:[],draft:null,call:null,check:0};
 const issue=(kind,ref,title,party,value,terms)=>h.docs.unshift({id:h.next++,owner:'me',kind,ref,title,party,value,terms,at:(day-1)*24+g.h,until:0,method:'On file',signer:a.f.name,end:'',closed:0});
 if(owner)issue('deed',home.id,'Title · '+home.n,'OpenDoor Realty',home.parcel?.price||0,'Primary residence. The household holds title. No outstanding purchase loan. Property upkeep applies when housing bills are on.');
 if(work)issue('employment','me',work[5][job.level],L[job.id].n,work[4],work[5][job.level]+' at '+L[job.id].n+'. Monday–Friday. Start '+clock(work[2])+'–'+clock(lastClockIn(job.id))+'. Base pay before seniority, performance and bonuses. Leave and attendance are recorded in Work.');
 return g
}
function file724(a){
 const owned=registeredFleet(),current=a.address&&a.address===homeId(),proof=a.proof>=G.day;
 let html=current?timeFact('Address',esc(homeLot().n))+(proof?timeFact('Proof valid through',short227(a.proof)):''):'';
 if(records360().some(d=>d.kind==='deed'&&d.ref===homeId()&&live360(d)))html+=tile('home','Home title',homeLot().n,()=>papers360('deed',homeId()));
 if(owned.length)html+='<h3>Registration & liability</h3><div class="stack">'+owned.map(c=>{const end=vehicleTerm(c);return registryLink('motorOffice',CAR[c.type].n,plate62(c)+' · '+termText(end),tag(end<G.day?'Expired':end-G.day<7?'Renew soon':'Active',end-G.day<7?'gold':'good'))}).join('')+'</div>';
 return html
}
