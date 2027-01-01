function streetChoices771(a,busy){
 const off=busy||!!scene||minor662(a)||!a.f;
 return choice('Demand a payment','Extortion · the person can refuse or call for help',()=>beginPressure771(a,'extort'),off)+choice('Claim a bogus fee','Fraud · a false claim can be reported',()=>beginPressure771(a,'fee'),off)
}
const pressure771={wallet:'Wallet demand',till:'At the register',extort:'Extortion',fee:'Bogus fee'};
function beginPressure771(a,type,extra={}){
 if(!a||a===p||a.unit||a.down||a.dead||a.ride||a.gone||busy662(a)||minor662(a)||householdKey(personKey(a))||scene||!aware(a,p,p.lot,5.5))return toast('They’ve moved on.');
 const s={out:true,type,kind:pressure771[type],fraud:type==='fee',gun:!!parts548[armedWeapon()],...extra},d=open771(a,s);
 if(type==='wallet')return commit771(d);
 const act=type==='till'?'Demand cash':type==='fee'?'Claim the fee':'Threaten them';
 beat771(d,type==='till'?'Can I help you with something?':'Hey, what’s going on?',[[act,'demand','e'],['Walk away','leave','8']])
}
function wordsPressure771(d,cmd){
 const s=d.risk771;
 if(cmd==='take')return s.type==='wallet'?'Just give me the wallet.':'Okay. Hand it over.';
 if(cmd==='release')return 'Keep it. I’m leaving.';
 if(cmd==='cash')return 'Keep the wallet. Just the cash.';
 return {wallet:'Hand over your wallet.',till:'Give me the cash from the register.',extort:'Give me money or I’ll make trouble for you.',fee:'You owe a fee for being here. I collect it.'}[s.type]
}
function commit771(d){
 const s=d.risk771,a=d.a;if(s.committed||!availableForScene(a))return endDialogue();
 if(s.type==='till'&&G.cool[s.key]===G.day)return endDialogue();
 s.committed=true;a.robbed662=now()+48;
 if(s.type==='till')G.cool[s.key]=G.day;else G.cool['pick52_'+p.id]=now()+.7;
 s.kind=s.type==='wallet'?s.gun?'Armed robbery':'Strong-arm robbery':s.type==='till'?'Attempted robbery':s.fraud?'Attempted fraud':'Extortion';
 remember745(a,p,s.kind);
 const e=s.report=changeHeat(s.gun?3:s.fraud?1:2,s.kind,{victim:a,place:s.l?.id||p.lot});
 if(e)e.victimKey=personKey(a);
 if(knownActor(a)){changeRel(a,s.fraud?-12:-34);relation(a.id).tension=Math.min(100,relation(a.id).tension+40)}
 G.rep=cl((G.rep||0)-(s.fraud?2:6),-100,100);stress(9);hudTimer=0;saveTimer=39;
 const r=citizen(a),how=s.fraud?Math.random()<cl(.48-(r?.sense||.5)*.47,.05,.45)?'comply':'refuse':s.type==='till'?till745(a,p,s.l)?'comply':'refuse':respond662(a,s.gun);
 s.how=how;if(s.type==='wallet'){
  d.said=wordsPressure771(d,'demand');d.choices=[['Back off','leave','8']];d.rev++;d.tone='boundary';d.next={cmd:'respond',when:worldTime+.9};d.updated=worldTime;d.label=s.kind;renderDialogue();paint771(d);return
 }
 return reaction771(d)
}
function reaction771(d){
 const a=d.a,s=d.risk771,ok=s.how==='comply'||s.how==='freeze';
 s.offer=ok;s.until=worldTime+(ok?10:2.1);
 const reply=ok?s.type==='till'?'Please don’t hurt anyone. I can open the drawer.':s.fraud?'I didn’t see a sign. Is this enough?':s.type==='wallet'?'Okay, it’s in my pocket. Can I keep my ID?':'I don’t have much. Just let me go.':s.fraud?'That’s not a real charge. I’m reporting you.':s.how==='draw'?'Stay back! I’m armed!':s.how==='fight'?'Get away from me!':'No! Somebody help!';
 s.reaction=!ok&&['draw','fight'].includes(s.how)?s.how:'flee';
 beat771(d,reply,ok?[[s.type==='wallet'?'Take wallet':'Take cash','take','e'],...(s.type==='wallet'?[['Cash only','cash','r']]:[]),['Let them go','release','8']]:[['Back off','leave','8']]);
 if(!ok&&s.reaction==='flee')a.shout='Help!'
}
function outcomePressure771(d,cmd){
 const s=d.risk771,a=d.a;
 if(cmd==='demand')return commit771(d);
 if(cmd==='respond')return reaction771(d);
 if(cmd==='release')return endDialogue('I’m leaving.');
 if(!s.offer||s.paid)return endDialogue();
 if(!s.take){
  s.take=true;s.until=0;s.action=cmd;
  if(!p.armed)useHands('reach',1.1);
  beat771(d,s.type==='till'?'I’m opening it. Please, stay there.':'Here. Take it.',[['Back off','leave','8']]);
  d.next={cmd:'exchange',when:worldTime+.89};return
 }
 if(dist(p,a)>(s.type==='till'?3.7:2.48)){
  s.take=false;s.until=worldTime+7;return beat771(d,'I can’t reach you from here.',[['Collect when closer',s.action,'e'],['Leave','leave','8']])
 }
 if(!availableForScene(a)||a.down||!aware(a,p,p.lot,4))return endDialogue();
 s.paid=true;let cash=0,what='Nothing taken';
 if(s.type==='wallet'&&s.action!=='cash'){
  const w=wallet662(a);if(w){cash=w.cash;what='Wallet · '+money(cash)}
 }else{
  cash=s.type==='till'?draw745(s.l,s.amount):civilSpend(personKey(a),s.fraud?14:s.type==='wallet'?65:31);
  if(cash){pay(cash,s.l?.n||s.kind,false);what=money(cash)+' taken';if(s.l)G.stat.stores++}
 }
 if(s.report){s.report.loss=cash;if(cash&&s.type==='till')s.report.kind='Store robbery';if(cash&&s.fraud)s.report.kind='Fraud'}
 recordCase('Incident',s.kind,what);endDialogue();toast(what,'var(--gold)');saveTimer=39
}
