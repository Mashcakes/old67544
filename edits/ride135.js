// The route contains only service keys, stop indices, departure stamps and
// unit numbers. Rebuild all geometry from the street graph on load.
function readSession135(x,g,book){
 const p0=g.people[g.active];if(!x||x.owner!==g.active||p0?.ride||p0?.lot||p0?.dead||p0?.ward||g.heat||g.rideJob||g.surrender)return null;
 const view=int(x.view,0,0,2),hops=readHops134(x.hops,book.time);if(!hops)return null;
 const i=int(x.i,0,0,hops.length-1),at=x.platform?leg134(hops[0]).from:0;if(at&&!platform134(at))return null;
 return {owner:g.active,view,i,hops,platform:at,began:num(x.began,0,0,1e9),paid:!!x.paid,fare:int(x.fare,0,0,6),exit:!!x.exit,line:'',until:0}
}
function say135(s,line,sound=''){
 if(sound)Sound.play(sound);s.line=line;s.until=sec134()+3.8;hudTimer=0
}
function start135(hops,quick){
 const i=leg134(hops[0]).from,issue=tapBlock135(i);if(issue)return toast(issue);
 const elapsed=cityMinutes105(arrival134(hops.at(-1))+2.34-sec134())/60;
 guardTime(elapsed,()=>{
  if(tapBlock135(i))return;openTrip135(hops,0);
  if(quick)skip135(true);else if(departed134(hops[0])-sec134()>25)skip135(false)
 },'',true)
}
function enterPlatform135(i){
 const h=departures135(i).find(h=>lines134[h.key].rail);if(!h||tapBlock135(i,true))return;
 openTrip135([h],i)
}
function openTrip135(hops,platform){
 link134().session={owner:p.id,hops,platform,i:0,view:0,began:now(),exit:false,paid:false,fare:0,line:'',until:0};
 forgetHello();resetKeys();closeAll();jump=jumpV=runAnim=0;walkTarget=null;shot95=null;saveTimer=38;hudTimer=0;
 rate=1;$('banner').classList.remove('show');restore135();updateHUD()
}
function restore135(){
 const s=live134(),h=s.hops[s.i];if(s.platform||sec134()<=departed134(h))Object.assign(p,coords(hub134(leg134(h).from)));else Object.assign(p,coords(pos134(h)));
 hudTimer=0;camHold=0;resetKeys()
}
function jumpClock135(seconds){
 if(seconds<=0)return;link134().time+=seconds;advance(cityMinutes105(seconds)/60)
}
function stop135(s,id,receipt=true,quiet=false){
 if(!s||s!==live134())return;
 link134().session=null;hudTimer=0;saveTimer=38;
 if(receipt)record135(s,id);
 const pin=G.pin,l=hub134(id);if(ui.length)closeAll();visitAt(l);if(pin&&pin.id!==l.id)G.pin=pin;
 camYaw=p.a=l.v>0?0:PI;camPitch=.2;camHold=2;rate=1;drawTransitHUD135();
 if(!quiet)banner(place134(id),s.paid?'Arrived · '+(s.fare?money(s.fare)+' fare':'Fare covered')+' · '+Math.round((now()-s.began)*60)+' min':s.platform?'Street level':'Wait canceled · no fare charged');
 if(receipt)Sound.play('bell135')
}
function skip135(all){
 const s=live134();if(!s||s.platform)return;
 const h=s.hops[s.i],last=s.exit?h:s.hops.at(-1);
 if(!all){jumpClock135(Math.max(0,departed134(h)-sec134()-lines134[h.key].dwell-3.25));return}
 if(!s.paid){jumpClock135(Math.max(0,departed134(h)-sec134()-4.36));if(live134()!==s||G.over)return;
  if(!collect135(s))return stop135(s,leg134(h).from,false)
 }
 jumpClock135(Math.max(0,arrival134(last)+2.34-sec134()));
 if(live134()!==s||G.over)return;if(!s.exit)s.i=s.hops.length-1;stop135(s,leg134(last).to)
}
function leave135(){
 const s=live134(),h=s.hops[s.i];
 if(s.platform||!s.paid&&departed134(h)>sec134()){stop135(s,leg134(h).from,false);return}
 if(s.i&&sec134()<departed134(h)-1.52&&h.key!==s.hops[s.i-1].key){s.i--;return stop135(s,leg134(h).from)}
 s.exit=!s.exit;say135(s,s.exit?'Stop requested. '+place134(leg134(h).to)+'.':'Continuing to '+place134(leg134(s.hops.at(-1)).to)+'.','bell135')
}
function transitKey135(k){
 const s=live134();if(k==='escape')return show('pauseTransit135');
 if(k==='c')s.view=(s.view+1)%3;
 if(k==='t')rate=rate===8?1:rate*2;
 if(s.platform){
  if(k==='x')return leave135();
  if(k==='e'){const id=s.platform;stop135(s,id,false,true);return busRide(id)}
  if(k==='r'){
   const list=service134(s.platform).filter(r=>r.rail),j=list.findIndex(r=>r.key===s.hops[0].key);
   s.hops=[next134(list[(j+1)%list.length],s.platform)];s.view=0
  }
 }else{
  if(k==='e')return leave135();if(k==='b')return skip135(true);if(k==='r')return skip135(false)
 }
 hudTimer=0
}
V.pauseTransit135=()=>{
 const s=live134();if(!s)return V.pause({});
 const groups=group134(s.hops);
 const rows=groups.map(h=>`<div class="receipt135">${shield135(lines134[h.key])}<b>${place134(h.from)} → ${place134(h.to)}</b><small>${h.list.length} stop${h.list.length===1?'':'s'}</small></div>`).join('');
 return panel('Trip paused',fareTitle135()+' · '+usClock44(G.h),`${s.platform?transitHead135(s.platform):rows}<div class="stack">${tile('gear','Settings','Audio and voice channels',()=>show('settings'))}${tile('save','Save / Load','Resume this trip later',()=>show('saves',{load:false}))}</div>`,btn('Resume',closeAll,'primary fill'),'narrow service135','map')
};
function passenger135(s){
 const h=s.hops[s.i],l=leg134(h),r=lines134[h.key],now=sec134(),age=now-departed134(h),left=l.seconds-age;
 if(s.platform){if(age>6.2)s.hops=[next134(r,s.platform)];return}
 if(age<-r.dwell){Object.assign(p,coords(hub134(l.from)));return}
 if(age>=-4.36&&!s.paid){if(!collect135(s))return stop135(s,l.from,false);say135(s,'Welcome aboard.')}
 if(age>=-2.18&&age<0&&!s.closing){s.closing=true;say135(s,'Stand clear of the closing doors.','doors135')}
 if(age>2.32&&left>5&&!s.next){s.next=true;say135(s,'Next stop. '+place134(l.to)+'.')}
 if(left<4.35&&!s.station){s.station=true;say135(s,place134(l.to)+'.','bell135')}
 const position=pos134(h);Object.assign(p,coords(position));p.a=position.a;
 if(left>-2.34)return;
 if(s.exit||s.i===s.hops.length-1)return stop135(s,l.to);
 s.closing=s.station=s.next=false;const next=s.hops[++s.i];
 if(next.key!==h.key){
  const list=plan134(l.to,leg134(s.hops.at(-1)).to,'all',now+11,next.key);
  if(list&&departed134(next)<now+6)s.hops.splice(s.i,Infinity,...list);
  say135(s,'Transfer here.','doors135');Object.assign(p,coords(hub134(l.to)))
 }
}
function transitTick135(dt){
 const s=live134();if(!s)return;
 if(!s.platform&&!lines134[s.hops[s.i].key].rail)trafficTick(dt);
 walkerTick(dt);commutes70(dt);advance(cityMinutes105(dt)/60);
 if(G.over||live134()!==s)return;
 if(p.ward||inFacility()||p.hp<=0){link134().session=null;if(p.hp<=0&&!inFacility())respawn('hospital');return}
 passenger135(s);
 if(saveTimer>35&&!G.over)saveGame(AUTO,true)
}