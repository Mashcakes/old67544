// The conversation is transient; money, actual property, reports, injuries,
// boundaries and witness statements belong to the existing city records.
const severe771=s=>s.style==='armed771'||s.style==='hold771';
const tail771=s=>['stalking','follow745','resent745','advance771','pressure'].includes(s.style);
const threats771={
 armed771:['Armed robbery','A gun was pointed at me during a demand for money.','Speak calmly'],
 hold771:['Attempted kidnapping','Someone tried to force me to go with them.','Tell them to let go'],
 cover771:['Cover charge fraud','Someone demanded a second cover charge.','Check with the door'],
 ride771:['Fake ride pickup','Someone claimed to be my driver and tried to charge me.','Check the booking'],
 advance771:['Unwanted advances','Someone continued to pressure me after I said no.','Say no again'],
 drink771:['Nightlife harassment','Someone kept pushing a drink on me after I declined.','Decline firmly']
};
for(const [k,v] of Object.entries(threats771)){
 if(k==='advance771'||k==='drink771')biasTypes[k]=v;
 personalTypes[k]=[...v,'Leave, seek support or report what happened.']
}
function options771(a,late,night,inside,t,offer){
 if(minor662(a)||!a.f||a.role==='Staff'||a.ride||a.unit)return;
 const club=inside&&L[p.lot]?.template==='club',busy=club||night;
 if((carries662(a)||t.crew&&owns662(a))&&!a.gun662&&!((recordOf(a)?.lost744||0)&4))offer('armed771',late?3.4:.95);
 if(busy){offer('cover771',.64);if(!inside)offer('ride771',.74)}
 if(!G.flags.biasStories)return;
 if(busy)offer('drink771',.72);
 if(busy||late||t.impulse>.63)offer('advance771',busy?.73:.26);
 if(!inside&&!t.alerted&&(late||t.impulse>.78))offer('hold771',.08+t.impulse*.15)
}
function line771(s){
 const line={armed771:'Don’t move. Give me the cash. Keep your hands where I can see them.',hold771:'You’re coming with me. Now.',cover771:'You still owe me for the cover. Pay up or you’re out.',ride771:'I’m your ride. Come on, pay me now. We’re leaving.',advance771:'Why do you keep saying no? Come outside with me.',drink771:'Come on, I bought it for you. Just take the drink.',
 shove:'Watch where you’re going! You want a problem?',grab:'Let go of the bag!',bill:'Empty your pockets. Right now.',rival:'I know who you run with. You owe us.',cargo:'Give me that package!',stalking:'You didn’t answer my calls. Who were you with?',follow745:'I’m not going anywhere until you talk to me.',resent745:'You don’t get to walk out on me like that.',pressure:'People like you aren’t welcome here. Leave or I’ll make you.',sexist:p.f.gender==='woman'?'Women shouldn’t be out here alone. You hear me?':p.f.gender==='man'?'What’s wrong? Not man enough to face me?':'Look at what you’re wearing. You don’t belong here.',surrenderRide:'Get out of the car. Leave the keys and step away.',driver:'You cut me off! You’re paying for this.',parking:'You can’t park here without paying me.',short:'Can you break this bill? I’m in a hurry.',hustle:'This is private property. There’s a fee to come through here.',scam:'Last two tickets, cash only. You want them?',pass52:'I’ve got a spare pass. Pay me and you’re in.',charity52:'Cash donation? It’s for a local family.',meter52:'I’ll collect your parking fee right here.'};
 return line[s.style]||incidentWords(s)[1]
}
function open771(a,s){
 if(dialogue)endDialogue();if(ui.length)closeAll();forgetHello();clearPeer65();walkTarget=null;
 if(document.pointerLockElement)document.exitPointerLock();$('incoming').hidden=true;lastHello='';
 const known=knownActor(a),yaw=angle(p,a);
 const d=dialogue={a,known,r:known?relation(a.id):{trust:0,known:[]},risk771:s,phone:false,lot:p.lot,owner:p.id,busy:true,round:0,rev:0,revPaint:-1,born:worldTime,feedback:'',side:ad(camYaw,yaw)<0?-1:1,yaw,played:new Set(),view:0};
 if(rate>1)rate=1;a.pause=worldTime+.66;a.a=angle(a,p);a.motion=a.moving=0;a.path=null;
 if(!p.ride&&!p.seated){p.a=yaw;if(!p.armed&&!freeLook&&!camHold&&abs(ad(camYaw,yaw))>1.15)camYaw=yaw}
 d.mark772=camYaw;
 return d
}
function pose771(a){
 if(a===scene?.actor&&scene.style==='armed771'&&!scene.event&&!scene.back771&&(scene.stage==='decision'||scene.plan745?.watch))return 'aim662';
 const d=dialogue,s=d?.risk771;if(!s||a!==d.a)return '';
 if(s.held771)return 'reach';if(s.out&&s.committed)return s.take?'reach':s.fraud?'talk':'hands';
 return physical530(s)&&!d.next&&!s.back771?'reach':''
}
function meter771(d){return `<aside class="safety771"><span></span><b></b><i><em></em></i></aside>`}
function paint771(d){
 const box=$('dialogue').querySelector('.safety771');if(!box)return;
 const s=d.risk771,nowOpen=!s.out&&opening745(s),contact=physical530(s),progress=s.out?(worldTime-d.born)/24:s.age/13;
 const state=s.out?s.take?'Handing it over':s.committed?'Witnesses can react':'You can still leave':s.back771?'They’re stepping back':nowOpen?'Opening · break away':s.held771?'Pull away or shout':contact?'Watch their grip':tail771(s)?'Get some distance':s.style==='armed771'?'Weapon drawn':s.driverCar?'You can drive away':'You can walk away';
 const gap=usDistance44(Math.max(1,Math.round(dist(p,d.a))));
 if(d.pad772!==box||d.w772!==W||d.h772!==H){d.pad772=box;d.w772=W;d.h772=H;$('touch').style.setProperty('--chat772',Math.round($('dialogue').getBoundingClientRect().height)+'px')}
 if(box.children[0].textContent!==state)box.children[0].textContent=state;
 if(box.children[1].textContent!==gap)box.children[1].textContent=gap;
 box.classList.toggle('clear771',!!(nowOpen||s.back771));box.lastChild.firstChild.style.transform='scaleX('+cl(1-progress,0,1)+')'
}
function beat771(d,line,options){
 const s=d.risk771;d.last771=line;
 talkBeat(d,line,options,'boundary',s.kind);paint771(d)
}
function choose771(d,cmd){
 if(d!==dialogue)return;const s=d.risk771;
 if(cmd==='bye'||cmd==='leave')return s.out?endDialogue():respondTarget('leave');
 if(!d.choices.some(row=>row[1]===cmd))return;
 if(cmd==='defend'||cmd==='report')return respondTarget(cmd);
 if(cmd==='support'){const q=bystander112(s,streetRisk(s.area));if(q)return q[2]();return respondTarget('report')}
 if(d.next)return;
 const line=s.out?wordsPressure771(d,cmd):cmd==='give'?s.style==='surrenderRide'?'Okay, I’m stepping out.':'Okay. Take it.':cmd==='reason'?s.style==='armed771'?'Please, put that down. I’m not trying to fight you.':s.style==='hold771'?'Let go! I’m not going anywhere with you.':biasIncident(s)?'No. I already asked you to stop.':s.driverCar?'Stay back. Let’s talk about this.':physical530(s)?'Back up. We can both just walk away.':'Wait. That doesn’t sound right. Who sent you?':cmd==='callout'?'Can someone stay with me? I need help!':cmd==='slow'?'Take a breath. Nobody needs to get hurt.':'I’m going to check that with someone first.';
 d.round++;d.updated=worldTime;d.said=line;d.rev++;d.next={cmd,when:worldTime+cl(line.length*.022,.55,1.19)};
 d.choices=s.out?[['Back off','leave','8']]:[['Leave','leave','8'],['Call 911','report','9']];
 if(!p.armed&&!p.ride)useHands(cmd==='give'?'reach':'boundary',.9);
 d.a.react='listen';d.a.reactUntil=d.next.when;renderDialogue();paint771(d);hudTimer=0
}
function tick771(d,dt){
 const s=d.risk771,a=d.a;
 if(d.owner!==p.id||!playing||d.lot!==p.lot||!availableForScene(a)||p.down||p.ward||G.surrender||G.over||inFacility()||sceneLot(a)!==p.lot||exchange)return endDialogue();
 if(!s.out&&(scene!==s||!deciding()))return endDialogue();
 if(s.out&&(worldTime-d.born>24||dist(p,a)>5.4||s.gun&&!parts548[armedWeapon()]||!aware(a,p,p.lot,6)))return endDialogue();
 a.pause=worldTime+.28;
 if(s.out){a.a=angle(a,p);a.motion=0}
 if(!p.ride&&!p.seated&&!p.armed&&runAnim<.16)p.a+=ad(p.a,angle(p,a))*Math.min(1,dt*6);
 if(d.next&&worldTime>=d.next.when&&(worldTime-d.updated>3.9||!Sound.reply544(d))){
  const cmd=d.next.cmd;d.next=null;
  if(s.out)return outcomePressure771(d,cmd);
  if(cmd==='give')return respondTarget('give');
  return answer771(d,cmd)
 }
 if(s.out&&s.until&&worldTime>s.until&&!d.next){endDialogue();return}
 paint771(d);
 if(!s.out&&!d.next&&!s.back771){const rows=replies771(s,d);if(rows.map(x=>x[0]).join()!==d.choices.map(x=>x[0]).join()){d.choices=rows;d.rev++;renderDialogue();paint771(d)}}
}
function close771(s){if(dialogue?.risk771===s)endDialogue()}
function incoming771(s){
 if(!s||!deciding()||dialogue?.risk771===s)return;
 const d=open771(s.actor,s);s.from771=coords(p);
 if(s.style==='armed771'){
  Sound.play('rack548');stress(9);
  for(const b of [...people(),...(s.indoor?guests:walkers)])if(b!==p&&b!==s.actor&&b.f&&availableForScene(b)&&aware(b,s.actor,p.lot,9)&&!callerBusy(b)){
   b.react='hands';b.reactUntil=worldTime+2;b.pause=worldTime+1;b.shout='Someone call 911!';if(b.role!=='Staff')b.flee=worldTime+5
  }
 }
 beat771(d,line771(s),replies771(s,d))
}
function replies771(s,d){
 const physical=physical530(s),bias=biasIncident(s),fake=/scam|fake|fraud|bogus/i.test(s.kind),r=[];
 if(physical&&ready530(s))r.push([opening745(s)?'Break away now':'Defend yourself','defend','e']);
 if(d.round<2)r.push([d.round?(fake?'Verify the claim':bias||physical?'Shout for help':'Keep talking'):incidentWords(s)[2],d.round?(fake?'verify':bias||physical?'callout':'slow'):'reason','v']);
 if(!bias&&s.style!=='shove'&&s.style!=='hold771')r.push([s.style==='surrenderRide'?'Give up car':s.style==='grab'?'Let go':s.style==='cargo'?'Give up goods':'Hand over '+money(Math.min(s.loss||0,G.cash)),'give','g']);
 if(!s.driverCar&&s.age>=(s.nextHelper771||0)){
  s.nextHelper771=s.age+.67;s.near771=bystander112(s,streetRisk(s.area))?.[1]||''
 }
 if(s.near771)r.push([s.near771,'support','y']);
 r.push(['Call 911','report','9'],[s.driverCar?'End encounter':'Move away','leave','8']);return r
}
function answer771(d,cmd){
 const s=d.risk771,r=citizen(s.actor),near=!!s.near771,firm=biasIncident(s)||s.style==='hold771',fake=/scam|fake|fraud|bogus/i.test(s.kind);
 const pause=cl((r?.restraint??.4)*.45+p.skills.social*.034+(near?.26:0)+(d.round>1?.38:0)+(fake?.23:0)-(severe771(s)?.17:0),.08,.94);
 s.back771=cmd==='verify'||Math.random()<pause;
 if(s.back771){
  s.until771=worldTime+2;skill(fake?'logic':'social',.1);
  return beat771(d,fake?'Never mind. I’ll find someone else.':near?'Fine. I’m going. Don’t call anyone.':firm?'Okay. I’ll leave you alone.':'Forget it. I’m out of here.',[['Get clear','leave','8'],['Report it','report','9']])
 }
 const answer=s.style==='armed771'?'I said the cash. Now.':s.style==='hold771'?'Keep moving!':s.style==='drink771'?'It’s just one. Why make a scene?':tail771(s)||firm?'I’m not done talking to you.':fake?'You don’t need to check. Just pay me.':s.driverCar?'I said get out.':physical530(s)?'You’re not going anywhere!':'I don’t want to talk. Hand it over.';
 beat771(d,d.round===2?'Last chance. You heard me.':answer,replies771(s,d))
}
function threat771(s,dt,gap){
 const a=s.actor;
 if(!dialogue?.risk771)incoming771(s);
 if(s.back771){a.motion=0;if(worldTime>=s.until771)respondTarget('leave');return true}
 if(!s.driverCar&&dist(s.from771,p)>2.6&&gap>2&&s.style==='hold771'){s.back771=true;respondTarget('leave');return true}
 if(gap>(s.driverCar?4.3:tail771(s)?7.5:severe771(s)&&!physical530(s)?7:3.96)||s.age>=13){respondTarget('leave');return true}
 a.a=angle(a,p);
 if(s.driverCar)return true;
 if(!aware(a,p,p.lot,8.2)){respondTarget('leave');return true}
 if(s.style==='hold771'&&gap<1.45&&s.age>1.65&&s.age<6.4&&!opening745(s)){
  // An interruptible, short forced movement. Both feet test the same
  // ground as manual walking. Never lock input or force a scene change.
  const dx=sin(a.a)*dt*.58,dz=-cos(a.a)*dt*.58;
  if(runAnim<.1&&footSegment(p,{x:p.x-dx,z:p.z-dz},p.lot)&&footSegment(a,{x:a.x-dx,z:a.z-dz},p.lot)){
   moveActor(p,-dx,-dz);moveActor(a,-dx,-dz);s.travel771=(s.travel771||0)+dt*.58;
   if(s.travel771>.64&&!s.held771){s.kind='Kidnapping';s.held771=true;stress(8);p.bio.stamina=Math.max(0,p.bio.stamina-5);dialogue.label=s.kind;dialogue.rev++;renderDialogue()}
  }
 }else if(gap>(physical530(s)?1.4:s.style==='armed771'?3.52:2.35))walkToward(a,p,dt,tail771(s)?2.4:1.31,physical530(s)?1.1:1.97);
 else a.motion=0;
 a.moving=a.motion;return true
}
function release771(s,reply,clean){
 if(!s.held771||clean||s.back771||reply==='report'||s.near771)return false;
 if(!cheats.safe){p.hp=Math.max(1,p.hp-4);injury120(p,4,'Bruise');stress(5)}return !cheats.safe
}
function witness771(){const s=scene;return !!(s?.victim&&!s.event&&s.plan745?.noticed&&s.plan745.watch&&s.stage==='approach'&&!p.ride&&aware(p,s.actor,p.lot,12))}
function help771(){
 if(!witness771())return;const s=scene;s.resisted745=true;commitLocal(s);s.victim.flee=worldTime+5;s.victim.pause=worldTime+.4;s.victim.shout='Thanks for calling!';reportScene()
}
function test771(o,quick){
 const kind=o.test771||'armed771',list={armed771:'Armed robbery',hold771:'Attempted kidnapping',stalking:'Stalking',sexist:'Gender-based harassment',advance771:'Unwanted advances',cover771:'Cover charge fraud',drink771:'Nightlife harassment',ride771:'Fake ride pickup',grab:'Bag snatch'};
 const run=()=>{
  const a=[...people(),...(p.lot?guests:walkers)].filter(b=>b!==p&&b.f&&!minor662(b)&&!b.unit&&b.role!=='Staff'&&!b.seated&&!b.q?.length&&!busy662(b)&&availableForScene(b)&&!householdKey(personKey(b))&&aware(b,p,p.lot,12)&&!callerBusy(b)&&!!recordOf(b)).sort((a,b)=>dist(a,p)-dist(b,p))[0];
  if(!a){o.log754='Stand within sight of a free adult resident.';return}
  closeAll();endDialogue();forgetHello();a.path=a.target=null;scene={actor:a,area:district(outside().x,outside().z),style:kind,kind:personalTypes[kind][0],loss:26,target:p.id,goal:coords(p),stage:'approach',started:now(),age:0,indoor:p.lot};sceneChance=0;rate=1
 };
 return group371('Live encounter','Uses a nearby adult. Real consequences and reports apply.',pick371(o,'test771','Situation',list,kind)+action371(quick('Start encounter',run,'people',!G.flags.streetLife||!!scene||!!p.armed||!!p.ride||!!p.q.length||!!p.deck88||!!G.heat||inFacility()||!!p.ward||!!p.down||!!exchange||minor662(p)||!!((own(biasTypes,kind)||kind==='hold771')&&!G.flags.biasStories))))
}
