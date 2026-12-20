const audioNames80={phone:'Phone speaker',buds:'Loop Buds',headset:'Headphones',dash:'Car speakers',pc:'Computer',stereo:'Room stereo',booth:'Studio monitors',stage:'Live performance',tv:'TV speakers'};
function wornAudio80(){const a=handUnit().data;return p.f.jewel===4?'headset':a.buds&&a.inEar80?'buds':''}
function deviceDock80(){
 const page=ui.findLast(q=>q.id==='mixRoom'||q.id==='wavePlayer'||q.id==='screen82'),o=page?.arg||{};
 const out=o.stereo?'stereo':o.booth?'booth':o.tv?'tv':o.pc||page?.id==='mixRoom'&&!o.mobile?'pc':'';
 return out?{out,lot:p.lot}:null
}
const deadPhone80=o=>!car()&&!o.pc&&!o.booth&&!o.stereo&&!o.tv&&handUnit().data.charge<1;
function budsSwitch80(a){return !a.buds?'':toggle('Wear Loop Buds',!!a.inEar80,v=>{a.inEar80=v;Sound.output();saveTimer=38;redraw(true)})}
function outputs80(o){
 const m=Sound.output(),n=Sound.station(),a=handUnit().data,out=n?m.out:car()?'dash':deviceDock80()?.out||wornAudio80()||'phone';
 const line=m.pause||(!n?'Ready':out==='phone'?'Audible nearby':'Playing');
 return `<div class="output80"><div class="between"><span>${ic(out==='dash'?'car':out==='phone'?'phone':'music',16)}<b>${audioNames80[out]}</b> · ${line}</span>${n?btn('Off',()=>{Sound.listen(0);redraw(true)},'small'):''}</div>${!car()&&!o.pc&&!o.booth&&!o.stereo&&!o.tv?budsSwitch80(a):''}</div>`
}
function waitGig80(set){
 if(!set)return '';const l=L[set.venue],[label,h]=shows49[set.venue],from=(set.day-1)*24+h,delta=from-now();
 if(delta<=.00001)return '';
 return btn('Wait until '+usClock44(h)+(set.day===G.day?'':' · Day '+set.day),()=>{if(artist49().booking===set)waitForTime(from-now(),{from,key:'concert',l,label:label+' · Soundcheck'})},'primary grow',!canWaitHere(),'clock')
}
function heardPhone80(){
 if(!G.flags.autonomy||!G.flags.socialEvents||!G.flags.approaches||G.heat||G.task||p.q.length||exchange||scene||incoming||dialogue||p.ride||p.ward||G.cool['speaker80_'+p.id]>now())return;
 const quiet=['library','stacks','clinic','college','arts','labs'].includes(p.lot),level=music49().volume;
 const bothered=a=>a!==p&&a.f&&!a.gone&&!a.down&&!a.ride&&!a.noContact&&sceneLot(a)===p.lot&&dist(p,a)<(p.lot?4.2:2.7)&&!unavailable(a)&&!isSceneActor(a)&&!callerBusy(a)&&(!knownActor(a)||!silenced(a)&&!(relation(a.id).giveSpace>now()))&&(quiet||level+(a.f.sensitivity||5)*5+(a.bio?.stress||0)*.2-(a.f.likes?.includes('Music')?17:0)>111)&&footSegment(a,p,p.lot,.16);
 const a=people().find(bothered)||(p.lot?guests:walkers).find(bothered);if(!a)return;
 const line=quiet?'Could you switch that off? People are trying to concentrate.':a.f.patience<5?'Hey, headphones. Please.':'Would you turn that down a little? I can hear every word.';
 G.cool['speaker80_'+p.id]=now()+5;
 if(knownActor(a)){stress(2,a);a.flavor='Distracted by loud music'}
 if(!tryDialogue('hello',{a,kind:'speaker',line})||dialogue?.a!==a)return toast(shortName(a)+' · '+line);
 const d=dialogue;d.volume80=true;d.askedBack=true;
 talkBeat(d,line,[['Turn it down','volume80:lower'],handUnit().data.buds?['Put in buds','volume80:buds']:['Pause music','volume80:pause'],['Keep listening','volume80:keep']],'listen','Phone speaker')
}
function answerVolume80(d,action){
 d.volume80=false;const ignore=action==='keep',b=music49();
 if(action==='lower')b.volume=Math.min(25,b.volume);else if(action==='buds'&&handUnit().data.buds)handUnit().data.inEar80=true;else if(!ignore)Sound.pause(true);
 if(d.known)changeRel(d.a,ignore?-2:1);saveTimer=38;
 talkBeat(d,ignore?'Right. I’ll move, then.':'Thanks. I appreciate that.',ignore?[['See you','bye']]:[['No problem','bye'],['How’s your day?','day']],ignore?'boundary':'listen','Phone speaker')
}