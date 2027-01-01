// Work is registered once for the starting roll, vacancies, interviews,
// employer doors, hands-on shifts, pay, coworkers and promotion histories.
function age780(id){return id==='addr198'?26:id==='station'?21:18}
post350('station','Police patrol','logic',7,18,217,'Police cadet|Police officer|Senior officer|Patrol sergeant|Watch commander','counter case shelf counter','#31435d',16,'patrol & evidence','Take witness statements, reconcile dispatch calls and document property. The watch commander reviews your handoff.',[
 'Call review|A caller sees a cyclist down at a crossing.|Request medical assistance|Log it as parking|Medics receive the correct location.',
 'Property intake|The tag number and report disagree.|Check the chain of custody|Relabel from memory|The owner gets the right property.',
 'Witness account|Two statements give different timelines.|Record them separately|Combine both into one|The investigator gets both accounts.',
 'Patrol handoff|Road work blocks a school crossing.|Ask for traffic control|End the watch|An officer covers the crossing.'
],'A witness has arrived as the next watch signs in.')
post350('junctionCare','Emergency medical services','body',7,18,216,'EMT trainee|EMT|Paramedic|Field training medic|EMS supervisor','counter supply cot counter','#37647a',54,'ambulance readiness','Restock response bags, receive calls at Junction Clinic and transfer patients to the receiving team.',[
 'Unit check|The prior crew left a supply bag unsealed.|Audit the bag|Mark the unit ready|The missing pack is replaced.',
 'Dispatch|A second caller reports a blocked entrance.|Relay the access change|Use the old route|The incoming crew reroutes.',
 'Transfer|A patient arrived without their care summary.|Request a crew handoff|Close the call|The receiving nurse gets the missing notes.',
 'Restock|A sealed kit is past its date.|Exchange it with supply|Leave it in the bag|Your unit clears inspection.'
],'A relief unit is waiting for the call summary.')
post350('addr198','Clinical medicine','logic',7,18,311,'Resident physician|Staff doctor|Attending physician|Clinical lead|Medical director','counter supply cot counter','#588d90',16,'patient care','Conduct rounds at Goodway Health. Resolve chart issues, check on patients and coordinate follow-up.',[
 'Chart review|Two charts have the same last name.|Confirm both identifiers|Use the room number|You have the right chart.',
 'Consultation|A family wants the results before the patient.|Check patient consent|Share them immediately|The patient chooses who is present.',
 'Rounds|A patient needs help understanding a referral.|Call an interpreter|Skip the explanation|The next appointment is confirmed.',
 'Discharge|The clinic has no record of a follow-up visit.|Confirm it with scheduling|Send them home anyway|A return visit is on the calendar.'
],'A colleague needs a second chart check.')
post350('forge','Towing & roadside service','drive',6,19,198,'Tow apprentice|Tow truck driver|Recovery operator|Lead operator|Fleet supervisor','counter tools pallet shelf','#d28635',17,'recovery dispatch','Inspect the carrier, confirm the vehicle and take recovery calls from West Yards Works.',[
 'Vehicle match|Two vehicles have identical paint.|Check the tag and order|Use the nearest|Dispatch verifies the job.',
 'Equipment check|The trailer log flags a worn strap.|Tag it out of service|Sign the load sheet|A replacement arrives.',
 'Road service|The owner has returned before loading.|Check the release with dispatch|Take the car anyway|The work order is updated.',
 'Lot intake|The inspection notes mention a broken lens.|Log the damage at intake|Leave the sheet blank|Both parties get a signed record.'
],'A second driver needs the destination and bay number.')
post350('dealer','Dealership sales','social',9,16,186,'Sales trainee|Car salesperson|Product specialist|Floor manager|Dealer principal','counter desk desk counter','#36526d',16,'vehicle sales','Find a vehicle within budget, compare loan terms and walk a customer through delivery.',[
 'Needs interview|A commuter has nowhere to charge overnight.|Compare fuel and hybrid options|Assume home charging|The buyer chooses a practical shortlist.',
 'Test drive|A customer wants to try the display car.|Check license and availability|Give them the keys|The test drive is logged.',
 'Purchase quote|The buyer asks what the payment excludes.|Give an itemized total|Quote only the payment|They see the full cost.',
 'Delivery day|The buyer spots different wheels on the paperwork.|Reconcile the build sheet|Promise to call next month|The correct equipment is listed.'
],'A buyer wants to compare two trade-in offers.')
post350('publicWorks','Municipal services','mechanic',6,16,182,'Municipal worker|Street maintenance worker|Equipment operator|Crew supervisor|Public works director','counter tools pallet desk','#ca8339',17,'street maintenance','Handle road hazards, stage replacement parts and schedule city crews.',[
 'Service call|A resident reports an open utility cover.|Flag an urgent hazard|Add to next month’s list|The crew gets a priority call.',
 'Tool crib|An inspection tag is missing.|Request a safety check|Return the tool to service|The equipment is cleared.',
 'Parts run|Two different work orders claim the last signal head.|Ask dispatch to triage|Sign out two heads|The live fault takes priority.',
 'Street opening|A contractor has left barriers in the bike lane.|Request a safe detour|Close the ticket|A marked route is arranged.'
],'The evening crew needs a summary of unfinished repairs.')
function duty780(j){
 const d=local350[j.id];if(!d)return '';
 return `<div class="note"><b>${esc(careers[j.id][0])}</b><p>${esc(d.detail)}</p></div>`
}
