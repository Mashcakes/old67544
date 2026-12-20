function eligible121(a){
 if(!a||a===p||!a.f||a.f.age<18||a.noContact||a.guestWalker||a.seated||a.field||a.prom||a.role==='Staff'||unavailable(a)||isSceneActor(a)||sceneLot(a)!==p.lot||dist(a,p)>6.1||!aware(a,p,p.lot,6.1))return false;
 if(knownActor(a)){const r=relation(a.id);if(isOnDuty(a)||r.muted||r.giveSpace>now()||a.q?.length)return false}
 return true
}
const risk121=a=>{if(knownActor(a)&&(G.house.includes(a.id)||relation(a.id).trust>=15))return 0;const v=streetRisk(undefined,a);return cl(v.index*(v.late?.097:.043),0,.32)};
function consent121(a,mode){
 if(!eligible121(a))return 'Sorry, I need to get going.';
 if(mode==='by'&&(dist(a,p)<1.07||!line121(p,a,true)))return 'I can’t get a clear shot here. Try giving me a little more space.';
 const k=knownActor(a),b=k?relation(a.id):null;
 if(k&&G.house.includes(a.id)||b?.trust>=28)return '';
 const roll=hash86(Math.round(now()/4)+Math.round(a.f.age)*11,121+a.f.name.charCodeAt(0));
 if(b&&b.trust<0||roll<(k?.08:mode==='duo'?.35:.21))return mode==='by'?'Not right now. I’m in a rush.':'I’d rather stay out of photos, thanks.';
 return ''
}
function pairMark121(a){
 const start=angle(p,a)-PI*.5;
 for(const shift of [0,PI,.32,-.32,.71,-.71,1.22,-1.22]){
  const yaw=start+shift,spot=localPoint({...p,a:yaw},.764,.022);
  if(canStand(spot,.299,p.lot)&&line121(a,spot)&&line121(p,spot))return {...spot,yaw}
 }
}
function request121(a,mode,chat=null){
 const issue=lensIssue121()||consent121(a,mode),mark=mode==='duo'&&pairMark121(a);
 const decline=issue||(mode==='duo'&&!mark?'There’s not enough space for both of us here.':'');
 if(decline){if(chat)return talkBeat(chat,decline,[['No worries','topics'],['See you','bye']]);return show('confirm',{title:shortName(a),desc:decline,fn:back,label:'Okay'})}
 const open=()=>{
  if(!eligible121(a)||lensIssue121())return toast('They are no longer available.');
  const risk=mode==='by'?risk121(a):0;
  if(risk&&Math.random()<risk)return lost121(a);
  const arg={other:a,mark,joining:!!mark,memory:false,hint:shortName(a)+(mark?' · “Let’s get in close.”':' · “Ready when you are.”')};
  if(chat)endDialogue();else if(current()?.id==='cameraPeople121')ui.pop();
  reset121(arg,mode);if(mark)arg.yaw=mark.yaw;
  if(current()?.id==='cityCamera')replace('cityCamera',arg);else show('cityCamera',arg)
 };
 if(mode==='by'&&risk121(a)){
  if(chat)endDialogue();
  return confirmBox('Hand over your phone?',shortName(a)+' offers to take your portrait. '+(risk121(a)>.095?'Phone theft is more likely here. ':'There’s some risk of phone theft. ')+'You could be without it for a few city hours.',()=>{ui.pop();open()},'Hand over')
 }
 open()
}
function chat121(d,mode){request121(d.a,mode,d)}
V.cameraPeople121=({o})=>{
 const list=[...people(),...(p.lot?guests:walkers)].filter(a=>eligible121(a)).sort((a,b)=>dist(a,p)-dist(b,p)).slice(0,7);
 const body=list.map(a=>`<div class="box friend121"><div>${portrait(a)}<div><strong>${esc(a.f.name)}</strong><small>${dist(a,p).toFixed(1)} m · ${knownActor(a)&&relation(a.id).met?'Acquaintance':'Nearby'}${risk121(a)>.095?' · Elevated risk':''}</small></div></div><div class="actions">${btn('Selfie together',()=>request121(a,'duo'),'small grow')}${btn('Take my photo',()=>request121(a,'by'),'small grow')}</div></div>`).join('');
 return panel('Ask someone','Group selfie or a portrait',body||'<div class="box">Nobody is available here. Approach someone who isn’t working, then ask in person or from Camera.</div>',btn('Back',back),'phone','people')
};
function join121(o,dt){
 const a=o.other;if(!o.joining||!o.mark)return;
 const d=dist(a,o.mark),v=Math.min(d,dt*2.38);o.joining=d>.04;
 if(o.joining){a.a=angle(a,o.mark);a.x+=sin(a.a)*v;a.z-=cos(a.a)*v;a.ph=(a.ph||0)+dt*6.4}
 else{a.a=o.yaw;a.pause=worldTime+1.2;a.motion=a.moving=0}
}
function memory121(o){
 const a=o.other;if(!a||o.memory)return;o.memory=true;
 if(knownActor(a)){const r=relation(a.id),k='photo_'+p.id+'_'+a.id;r.met=true;
  if(G.cool[k]!==G.day){r.trust=cl(r.trust+2,-100,100);G.cool[k]=G.day;changeNeed({social:4,fun:4},a)}
 }
 logMemory(o.mode==='by'?shortName(a)+' took my portrait.':'Took a selfie with '+shortName(a)+'.','happy')
}
function lost121(a){
 const u=handUnit();u.data.found121=now()+2.5+Math.random()*3.25;
 recordCase('Personal incident','Phone theft','Reported · '+district(p.x,p.z));saveTimer=38;
 stress(8);a.react='stumble';a.reactUntil=worldTime+.67;closeAll();
 banner('Your phone is gone','Loan handset available · press P',2800);msg('City lost & found','Your phone was handed in. Collect it from City Hall or wait for the free courier by '+dayStamp(u.data.found121)+'.')
}
function missing121(){
 const a=handUnit().data,at=p.lot==='civicHall';
 return panel('Loan handset','Lost & found',`<div class="note">Your original phone is due back by ${dayStamp(a.found121)}. Your camera roll and installed apps will return with it.</div><div class="stack">${tile('shield','Safety','Get help & review reports',()=>show('support'))}${tile('pin','City Hall',at?'Pick up your phone now':'Find the return desk',()=>{if(!at)return openMap('civicHall');a.found121=0;saveTimer=38;redraw()})}${tile('clock','Wait for courier','Free delivery · advances time',()=>{const h=Math.max(.01,a.found121-now()+.001);closeAll();advance(h);if(!G.over&&a.found121<=now())toast('Your phone was returned.')})}</div>`,btn('Back',back),'phone','phone')
}