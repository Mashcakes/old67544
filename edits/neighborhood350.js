// Palmera pay bands are game values, scaled once by the existing district economy.
// The five roles at the salon are support positions, not cosmetology licenses.
const local350={};
function post350(id,name,skill,start,close,pay,ranks,stations,tint,uniform,focus,detail,cases,handoff){
 careers[id]=[name,skill,start,close,pay,ranks.split('|')];
 local350[id]={stations:stations.split(' '),color:tint,uniform,focus,detail,cases:cases.map(t=>t.split('|')),handoff}
}
post350('salon','Salon operations','social',9,19,151,'Salon receptionist|Booking coordinator|Guest specialist|Floor lead|Salon manager','counter stylist sink counter','#745672',54,'bookings & sanitation','You run the front desk and service stations. Only licensed stylists handle cuts and chemical treatments.',[
 'Check-in|The calendar shows a color touch-up. The guest asks for a full change.|Consult the stylist first|Keep the shorter slot|The stylist quotes the extra time before starting.',
 'Chair turnover|The combs have been used. The next guest is here.|Clean and disinfect tools|Wipe them with a towel|The station is ready for the next guest.',
 'Color consult|A client mentions a reaction to a previous color service.|Flag it for the stylist|Offer a stronger formula|The stylist reviews the allergy history in private.',
 'Close the ticket|An unquoted treatment is on the receipt.|Verify the charge|Close at the listed total|The guest pays only for the agreed service.'
],'Two stylists need the last clean station.');
post350('taxi','Cab dispatch','logic',7,20,159,'Dispatch assistant|Radio operator|Fleet coordinator|Shift controller|Dispatch manager','desk dispatch phone counter','#334977',16,'safe pickups','Coordinate trips from the dispatch office. A passenger endorsement is needed to drive, not for this desk job.',[
 'Dispatch log|One driver has gone off duty but still appears online.|Radio for status|Assign the airport trip|Dispatch confirms the driver is off the clock.',
 'Access request|A rider needs a ramp-equipped vehicle.|Match an accessible cab|Send the closest compact|The rider confirms the pickup.',
 'Street closure|A detour blocks the requested curb.|Agree a safe pickup|Send the car into traffic|The driver and rider meet on the next block.',
 'Lost property|Someone asks for a passenger’s home address.|Open a return ticket|Read the trip log aloud|The dispatch office arranges a private return.'
],'The night dispatcher needs the status of two late cars.');
post350('cannery','Parcel fulfillment','body',6,20,161,'Parcel sorter|Receiving clerk|Route dispatcher|Dock supervisor|Fulfillment manager','desk pallet bench shelf','#215a61',17,'scan accuracy','Sort outgoing parcels, check the manifest and prepare driver handoffs. Unverified items stay on the dock.',[
 'Receiving|Two cartons have the same tracking number.|Set both aside and rescan|Load the first one|The duplicate is caught before loading.',
 'Sort lane|The scanner shows Westgate but the new label says Harbor.|Check the address update|Trust the old scan|The parcel makes the right truck.',
 'Safe lift|A large carton is marked as a two-person lift.|Request a team lift|Carry it alone|The team loads the carton safely.',
 'Route close|The van is leaving without a signature on a restricted parcel.|Hold it at dispatch|Mark it delivered|The parcel stays in the secured bay.'
],'The evening driver has an extra carton.');
post350('outfit','Apparel retail','art',9,20,141,'Fitting room host|Sales associate|Visual merchandiser|Floor supervisor|Store manager','counter rack fit counter','#8a5365',54,'fit & returns','Assist shoppers and look after the fitting rooms. Size and style come from the customer, not assumptions.',[
 'Sizing|A guest wants a different cut than the one on their saved profile.|Ask how it should fit|Choose by gender|The guest finds a comfortable fit.',
 'Stock count|The last shirt in a popular size has a torn seam.|Flag it for repair|Put it on display|It is routed to alterations.',
 'Fitting room|A hanger falls behind a closed curtain.|Knock and wait|Step behind the curtain|The shopper appreciates the privacy.',
 'Returns|A receipt shows an earlier sale price.|Verify the refund amount|Pay full retail|The register and receipt agree.'
],'A shopper needs an exchange while the return line grows.');
post350('shelter','Animal care','cleaning',9,19,145,'Shelter aide|Kennel attendant|Adoption assistant|Volunteer lead|Shelter director','counter kennel sink counter','#356f58',54,'animal handling','Prepare clean enclosures and assist with adoptions. Hand medical concerns to the veterinary team.',[
 'Intake|An arriving dog is frightened by the busy lobby.|Prepare a quiet space|Bring over the group|The dog settles in safely.',
 'Kennel card|The food on the cart differs from the diet on file.|Verify the feeding plan|Use the nearest bowl|The allergy note is honored.',
 'Cleaning|Two enclosures need to be cleaned.|Use separate clean tools|Share the same cloth|Both enclosures pass inspection.',
 'Adoption|A visitor wants to leave without the pet’s care notes.|Review the care plan|Skip the handoff|The adopter knows when to return.'
],'The next volunteer needs a feeding update.');
post350('motel','Hotel operations','social',7,20,155,'Guest agent|Reservations clerk|Guest services lead|Duty manager|Hotel manager','counter phone counter counter','#52639a',16,'guest privacy','Resolve reservations and room changes. Verify names before discussing a stay.',[
 'Front desk|A guest needs a replacement room key.|Check ID privately|Use only the room number|You replace the key for the right guest.',
 'Late arrival|A train delay will push check-in past midnight.|Confirm late check-in|Release the room|The room remains booked.',
 'Maintenance|A guest reports a loose handrail.|Isolate it and call repair|Wait for checkout|The corridor is made safe.',
 'Checkout|A minibar charge appears twice.|Review the itemized bill|Charge both entries|The duplicate is removed.'
],'Housekeeping needs a room release before check-in.');
post350('laundry','Laundry service','cleaning',6,20,136,'Laundry attendant|Wash technician|Route coordinator|Operations lead|Laundry manager','counter washer sink table','#44657b',17,'fabric care','Tag customer loads, check care labels and reconcile the pickup shelf.',[
 'Sort loads|Two customers dropped identical blue bags.|Tag each order|Start one large load|Each bag has a traceable ticket.',
 'Wash cycle|One garment is marked cold wash only.|Separate the garment|Use the hot cycle|Its color holds.',
 'Out of service|A washer leaks onto the tile floor.|Block the area and report|Start another load|The aisle stays safe.',
 'Pickup shelf|A customer has lost the ticket.|Verify their order|Offer the matching bag|They collect only their own pieces.'
],'There is a rush order in the folding area.');
post350('bodega','Grocery pickup','logic',7,21,145,'Order picker|Stock associate|Pickup coordinator|Shift lead|Market manager','till grocery fridge till','#27766b',54,'substitutions','Pick grocery orders, handle allergies and stage chilled bags for couriers.',[
 'Pick list|The customer declined substitutions. The item is gone.|Remove and refund|Swap the brand|The total reflects the missing item.',
 'Allergy alert|The replacement contains a listed allergen.|Flag the item|Use the cheaper option|The bag is checked before release.',
 'Cold storage|The courier is delayed in traffic.|Refrigerate the chilled bag|Leave it by the register|The order stays cold.',
 'Pickup code|Two drivers give the same first name.|Match the order number|Hand over the first bag|The driver has the right order.'
],'A delayed courier has three bags to collect.');
post350('bank','Branch operations','logic',9,18,167,'Lobby associate|Service banker|Account coordinator|Branch lead|Branch manager','counter desk counter desk','#2c5861',16,'account privacy','Triage appointments, handle documents and reconcile the branch register.',[
 'Appointments|A visitor asks for details of another person’s account.|Check authorization|Read the balance|The visitor is referred to an account specialist.',
 'Cash desk|Your drawer is short after a cash deposit.|Recount with a colleague|Change the receipt|The counter catches a stuck note.',
 'Lost card|A customer reports a lost card during lunch.|Refer to card services|Wait until closing|The report goes in immediately.',
 'Closing check|The last two deposits have different invoice totals.|Balance the records|Sign for both|The totals match the receipts.'
],'A counter needs another pair of eyes on the end-of-day total.');
const jobs350=Object.keys(local350);
function trade350(seed,old){
 if(old==='Student'||seed%5>=2)return '';
 const roles={'Food service':['bodega','shelter'],'Evening retail':['salon','outfit'],'Office hours':['bank','taxi'],'Early shift':['cannery','laundry'],Freelance:['motel','salon']};
 return roles[old]?.[(seed>>>11)&1]||''
}
function range350(id){const d=careers[id];return [[id==='cannery'?'warehouse':L[id].template],d[2],Math.min(d[2]+2,d[3]-4),id]}
function localPay350(s){
 if(closed297(L[s.work]))return 0;
 const h=Math.max(0,s.end-s.start-1),rate=careers[s.role350][4]/4;
 return Math.round(h*rate*wageArea73(s.work)/wageArea73(s.role350))
}
function readAttend350(v,day){return v?.day===day?{day,hours:num(v.hours,0,0,4)}:null}
function attend350(a,d,h){
 if(a.job?.id!==d.work||a.job.last===G.day||a.where!==d.work||a.ward||a.dead||a.down||a.ride||a.visit>now()||detained(a)||G.house.includes(a.id)||closed297(L[d.work]))return;
 const [open,end]=L[d.work].hours||[0,24];
 const time=Math.max(0,Math.min(G.h,d.end,end>open?end:24)-Math.max(G.h-h,d.start,open));if(!time)return;
 if(a.attend350?.day!==G.day)a.attend350={day:G.day,hours:0};
 a.attend350.hours=Math.min(4,a.attend350.hours+time)
}
function settle350(a,d){
 const t=a.attend350,j=a.job;if(!j||j.id!==d.work||j.last===G.day||!t||t.day!==G.day||!t.hours)return 0;
 const hours=Math.min(4,t.hours),role=careers[j.id],k=role[1];
 const wages=Math.round(role[4]*(1+j.level*.5)*shiftMultiplier(k,a)*hours/4);
 j.last=G.day;j.days++;j.perf=cl(j.perf+hours*(a.bio.stress>65?1.4:3.2),0,100);skill(k,hours*.09,a);
 workSlip50(a,'team',wages,hours);
 if(j.level<4&&j.perf>=85&&a.skills[k]>=1+j.level*1.45){j.level++;j.perf=15;personalNews65(a,'I got the '+role[5][j.level]+' position at '+L[j.id].n+'.','confident')}
 return wages
}
function brief350(id,day){
 const v=local350[id],seed=mix69(G.seed,day,vacancySeed(id),350),key=seed%4;
 return {label:v.cases[key][0],key,focus:v.focus,task:careers[id][0],targets:[0,1,2].map(i=>(seed>>>(3+i*3))&1),ref:'W'+day+'-'+(100+(seed>>>9)%900)}
}
function options350(c,right){
 const [,prompt,good,bad,reply]=c;
 const retry='Your lead steps in. Review the procedure together.';
 return [prompt,...(right?[bad,good,retry,reply]:[good,bad,reply,retry])]
}
function screen350(id){
 const brief=brief350(id,G.day),choice=options350(local350[id].cases[(brief.key+3)%4],brief.targets[0]);
 return {seconds:11.8,category:'service',title:'Interview',parts:['Introductions','Practical question','Review the role'],speaker:'Hiring manager · '+L[id].n,detail:choice[0],choice:choice.slice(1,3),yes:brief.targets[0],replies:choice.slice(3)}
}
function station350(s){
 const b=s.brief,v=local350[s.site];
 for(let i=0;i<3;i++){
  const k=(b.key+i)%4,task=v.cases[k],spot=v.stations[k];
  const pose=['pallet','shelf','washer','kennel','grocery','rack','fridge','table'].includes(spot)?'packUp':spot==='desk'?'desk':spot==='counter'?'speaking':'notes';
  s.tasks[i]=[spot,task[0],pose,...options350(task,b.targets[i])]
 }
}
function handover350(s){
 const v=local350[s.site];if(!v)return;
 const worker=guests.find(w=>w.local250?.work===s.site&&w.role==='Staff'&&!w.gone&&!w.down);
 const ticket=s.ticket113;if(worker)ticket.person=shortName(worker);
 ticket.task.splice(0,ticket.task.length,v.stations[2],'Team handoff','notes',v.handoff,'Check the log yourself','Bring in a teammate','You update the shift notes.','Your teammate checks the queue.')
}
function live350(s,v){
 v.speaker=s.brief.ref+' · '+(s.index===2?s.ticket113.person:L[s.site].n)+' · '+(s.index+1)+'/4';
 if(s.index===1&&s.calls[0]!==s.brief.targets[0])v.detail='The first ticket needs a correction. '+v.detail;
 if(s.index===3&&!s.handled113)v.detail='Check the handoff notes. '+v.detail
}
function workpad350(o){
 return `<button class="local350" ${action(()=>{o.sector='city350';redraw(true)})}><span>${ic('job',21)}</span><span><b>Explore local shifts</b><small>${jobs350.length} teams · Salon, dispatch, retail & more</small></span>${ic('right',16)}</button>`
}
function place350(id){
 const v=local350[id];if(!v)return '';
 const team=walkers.filter(a=>a.local250?.work===id&&a.local250.at===id&&a.local250.aim==='work'&&!a.down&&!a.inCare&&!a.inCustody);
 const lead=lead50(id),known=lead&&isOnDuty(lead)?shortName(lead):'';
 const d=careers[id],rate=d[4]*degreeRate(d[1])/4,ticket=brief350(id,G.day);
 const path=d[5].map((v,i)=>`<div><span>${v}</span><b>$${(rate*(1+i*.5)).toFixed(2)}/h</b></div>`).join('');
 const names=[known,...team.slice(0,3).map(a=>shortName(a))].filter(Boolean);
 return `<section class="role350"><div><b>${esc(ticket.ref)} · ${ticket.label}</b>${ic('file',17)}</div><p>${v.detail}</p>${names.length?`<p>On site · ${esc(names.join(', '))}</p>`:''}<details><summary>Pay ladder · 4-hour shifts</summary>${path}<small>Before skill pay, perks and bonuses.</small></details></section>`
}
