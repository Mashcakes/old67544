// 610 · 911 for something short of an emergency. How bad it is decides what
// comes and what happens next. Someone who can stand is treated standing,
// and may say no to the ride. Prices follow average submitted US charges
// (about $1,121 basic non-emergency, $1,637 advanced emergency). The
// charge for a visit without a ride is an assumption: agencies vary widely.
const AMB610={basic:1120,advanced:1640,visit:190};
function tier610(){
 const b=p.bio,q=makeCarePlan(p);
 if(p.down||p.hp<48||b.injury>=9||b.ill>25||q.stay)return 2;
 return p.hp<88||b.injury>=1.2||b.ill>3||worst120(recordOf(p)?.body120)>=12||b.exposure>35||b.stress>88?1:0
}
const quiet610=v=>!!v&&(!!v.empty610||!!v.q.low610);
const share610=m=>m.amb610&&m.gross120?Math.min(m.cost,Math.round(m.cost*m.amb610/m.gross120)):0;
function call610(a,reason){
 const low=a===p&&!p.down&&!p.ward&&tier610()<2,q=dispatch201(a,reason);
 if(q&&low){q.low610=true;saveTimer=38}
 return q
}
function why610(){return p.bio.ill>Math.max(3,p.bio.injury*2)?'illness':'injury'}
function request610(){
 if(myCall201()||p.lot==='clinic'||p.ward)return;
 const r=recordOf(p),tier=tier610(),reason=why610(),est=g=>money(rate120(r?.body120,g).cost);
 if(tier===2)return request201();
 const recent=(r.calls610||[]).filter(d=>G.day-d<4);
 if(!tier&&recent.length)return confirmBox('Nurse navigation','“You’ve called this week and the crew found nothing wrong. I’m going to connect you with a nurse instead of tying up an ambulance.” The call is free.',()=>{closeAll();show('health',{tab:'plan'})},'Talk to the nurse');
 confirmBox(tier?'Ask for an ambulance?':'Call with no symptoms?',(tier?'This doesn’t sound life-threatening, so a crew comes without lights or siren, after any emergencies. ':'Dispatch will send someone, but a crew here can’t be somewhere else. ')+'They check you where you are, then you choose: treated on the spot, about '+est(AMB610.visit)+', or a ride to Mercy, about '+est(AMB610.basic)+'. Bills arrive later. Ground ambulances aren’t covered by the federal surprise-billing law.',()=>{if(!tier)r.calls610=[...recent,G.day];call610(p,reason)},'Call')
}
// Checked, still on their feet, and asked. Nobody is put on a stretcher first.
const ask610=()=>{const v=myCall201();return v&&v.q.phase===1&&v.q.low610&&!v.q.choice610&&v.ask610>0?v:null};
function hold610(v,d){
 const {q}=v;if(v.a!==p||q.phase!==1||!q.low610||q.choice610||!v.foot432)return;
 const at=v.foot432.total-1.72;if(q.age<at)return;q.age=at;
 if(!v.ask610){hudTimer=0;banner(v.crew[1].name,tier610()?'“Your vitals are okay. Do you want to go in?”':'“Everything looks normal. What’s going on today?”',5200)}
 v.ask610=(v.ask610||0)+d;if(v.ask610>25)answer610(false)
}
function prompts610(){
 return ask610()?[['e','Ride to Mercy · '+money(rate120(recordOf(p)?.body120,AMB610.basic).cost),()=>answer610(true)],['r','Stay here · sign refusal',()=>answer610(false)]]:null
}
function answer610(go){
 const v=ask610()||myCall201();if(!v||v.q.phase!==1||v.q.choice610)return;
 v.q.choice610=go?'go':'stay';hudTimer=0;Sound.play('select');if(ui.length)closeAll();
 if(go)return toast(v.crew[1].name.split(' ')[0]+': “Okay. Bring your ID and a phone charger.”');
 const r=recordOf(p),sick=tier610(),name=v.crew[1].name.split(' ')[0];
 // The crew goes home with an empty stretcher. The patient is free to go.
 const k610=personalId();runs201.delete(k610);delete r.rescue201;
 v.key='empty610:'+v.c.id;v.empty610=true;v.remote=true;v.r={face:v.a.f};v.a={f:v.a.f,source:v.key,gone:true,hp:100,...coords(v.q)};runs201.set(v.key,v);
 // The stretcher was left between the patient and the van, not under them.
 Object.assign(v.q,freeFoot(localPoint({...coords(p),a:angle(p,localPoint(v.c,0,-4))},0,2.1)));
 v.q.phase=2;v.q.age=0;v.q.at=0;v.q.speed=0;v.wait=0;v.phase432=null;prepare432(v);
 Object.assign(p,{inCare:false,ward:false,down:false,flavor:''});p.where='';p.q=[];camMode=0;camHold=0;shot95=null;resetKeys();
 if(sick){p.hp=Math.min(100,p.hp+9);r.well=p.hp;p.bio.injury=Math.max(0,p.bio.injury-2.2);changeNeed({comfort:8});stress(-14)}else stress(4);
 const fee=rate120(r.body120,AMB610.visit);claim120(r.body120||body120(p),fee,'EMS visit · no transport');r.receipts=(r.receipts||0)+fee.cost;r.debt=(r.debt||0)+fee.cost;
 line421(p.id,'Mercy EMS','Evaluated on scene, transport refused. '+money(fee.cost)+' will be added to your medical balance.');
 toast(name+(sick?': “Sign here. If it gets worse, call back. We mean that.”':': “Sign here. Drink some water.”'));saveTimer=39
}
// A ride in for something small ends in the waiting room, not a ward bed.
function arrive610(key,q){
 if(careOf(p)?.stay)return;
 const wait=1.2+Math.min(2.6,guests.filter(a=>!a.gone).length*.2+(busyHour()?1.1:0)+(G.h>18||G.h<3?1.3:.3));
 resumeCitizen(key,'clinic');advance(wait);
 const m=careOf(p)||recordOf(p).bill;
 toast('Seen after '+durationText(wait)+' in the waiting room.');
 if(m&&!ui.length)show('health',{tab:'bill'});saveTimer=39
}
