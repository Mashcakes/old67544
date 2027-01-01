// Two 1.2 m rows per pad. Guests keep the back row; the walk, pose and
// camera all target the same front-row mark. No dancer is teleported.
const moves759=[['e','Step'],['r','Clap'],['v','Turn']];
const tempo759=()=>p?.lot==='lyric'?104:112;
const count759=()=>worldTime*tempo759()/60;
// A mirrored tile at the back of the venue used to put the guest row
// between the player and the room camera. Its lamps, not its aisles, turn.
const spot759=(f,x,z)=>f.r===2?fixturePoint(f,-x,-z):fixturePoint(f,x,z);
function reserve759(q){
 const f=q.station,club=L[p.lot]?.template==='club',row=club?.60:0;
 const pair=!!q.partner,side=pair?-.57:club?(furnPos(f).x<0?.19:-.19):-.49;
 const at=club?spot759:fixturePoint,place=at(f,side,row),mate=at(f,.57,row);
 const lead=!pair&&!q.live?.choice&&!q.live?.job&&!q.live?.onStage&&!q.live?.training;
 const angle=club&&f.r===2?0:f.r*PI/2;
 q.floor759={place,mate,club,lead,angle,yaw:angle+(club?(side>0?.51:-.51):PI/2),hits:0,run:0,move:-1,since:-10,last:-10,perfect:false};
 if(lead)q.total=Math.max(q.total,(club?24:16)*60/tempo759())
}
function lead759(){
 const q=p?.q[0];return q?.elapsed&&q.floor759?.lead&&!dialogue&&!G.surrender&&!G.heat&&!G.accident&&!q.live?.ask&&!onShift159()?q.floor759:null
}
function tap759(i){
 const v=lead759();if(!v)return;
 const b=count759(),k=Math.round(b),delta=b-k;
 if(k<=v.last||v.move===2&&b-v.since<1.86)return;
 v.last=k;v.move=i;v.since=b;v.perfect=abs(delta)<.263;
 if(v.perfect){v.hits++;v.run++;v.feedback=v.run>1?'In sync ×'+v.run:'On beat!'}
 else{v.run=0;v.feedback=delta>0?'A little late':'A little early'}
 if(v.club&&v.perfect){
  const peer=crowd382(L[p.lot]).filter(a=>!a.gone&&dancers382.get(a)?.arrived&&dist(a,p)<2.8).sort((a,b)=>dist(a,p)-dist(b,p))[0];
  if(peer){const d=dancers382.get(peer);d.echo=i;d.at=b+1;v.peer=peer}
 }
 hudTimer=0
}
function reward759(q){
 const v=q.floor759;if(v.hits<3)return;
 const n=Math.min(6,v.hits);changeNeed({fun:n*1.5});skill('body',n*.022);
 const a=v.peer;
 if(a&&a.lot===p.lot&&!a.gone&&!a.down){changeNeed({social:4});if(a.id&&G.people[a.id]===a)changeRel(a,2)}
 toast(v.hits+' on beat · +'+Math.round(n*1.5)+' fun','var(--green)')
}
function motion759(f,act){
 if(act!=='dance'&&act!=='disco')return null;
 const actor=actors749.get(f),player=actor===p||f===p?.f,v=player?p.q[0]?.floor759:dancers382.get(actor);
 if(!v||!player&&!v.arrived)return null;
 const b=count759(),s=player?0:v.slot+1,express=f.expressive||5;
 const age=b-(player?v.since:v.at??-10),cue=player?v.move:v.echo;
 const phrase=mod(Math.floor(b/4)+s*3,7);
 const move=age>=0&&age<(cue===2?2:player?4:2)?cue:phrase<2?mod(phrase+s,2):-1;
 const phase=(b+(s%2)+(!player?.034*sin(s*7.5):0))*PI;
 const q=player?p.q[0]:null;
 const strength=(.7+express*.037)*(player?easeBody(Math.min(q.elapsed,q.total-q.elapsed)/.35):easeBody((worldTime-v.since)/.48));
 const turn=move===2?easeBody(age/2):0,spin=sin(PI*turn),hit=player?cl(1-age*1.44,0,1):0;
 const shift=cos(phase)*(.075+(move===0?.047:0))*strength*(1-spin);
 const twist=.114*sin(phase+.41)*strength+(move===2?TAU*turn:0);
 return {phase,player,strength,move,spin,hit,shift,twist,good:v.perfect}
}
function step759(m,s,foot,knee,hip,f){
 const light=Math.max(0,-s*cos(m.phase)),lift=light*light*m.strength;
 // The foot under load counters the lateral motion of the root. Only the
 // other foot picks up to tap or cross, then replaces it before transfer.
 foot[0]=s*(.132+(m.move===0?.085:.023)*lift)-m.shift/f.height;
 foot[1]=(f.shoes===bare458?.117:.11)+(.072+(m.move===0?.055:.012))*lift;
 foot[2]=-.015+lift*((m.move===0?-.156:-.052)+.084*sin(m.phase));
 knee[0]=mix(knee[0],foot[0],.53);leg527(knee,foot,hip+.012);knee[2]-=.04*lift
}
function arms759(m,s,h,e,y,w){
 const c=s*cos(m.phase),raise=sin(2*m.phase-.19),a=m.strength;
 if(m.move===1){
  const open=.5-.5*cos(m.phase*2),height=1.47+.11*sin(m.phase*.5);
  e[0]=s*w*(.263+.15*open);e[1]=y+height-.247;e[2]=-.158;
  h[0]=s*(.04+.318*open);h[1]=y+height;h[2]=-.375+.065*open
 }else{
  const wide=m.move===0?.128:.041,reach=m.spin*(s<0?1:.23);
  e[0]=s*w*(.303+wide+.052*c*a);e[1]=y+1.125+.099*raise*a+.274*reach;e[2]=-.08-.085*c;
  h[0]=s*w*(.296+wide*1.24-.093*c);h[1]=y+1.312+.142*raise*a-.11*c+.396*reach;h[2]=-.323-.088*c+.151*reach
 }
}
function cue759(x,z,m){
 tr();const pulse=(1+cos(m.phase*2))*.5;
 ring(x,.051,z,.415+.027*pulse,.016+.011*m.hit,m.hit>.04&&m.good?'#87ffcc':'#b9f6ff',28,.58+.3*pulse)
}
function view759(q){
 const frame=framing449(),t=easeBody(Math.min(q.elapsed,q.total-q.elapsed)/.95);
 const focus=furnPos(q.station),k=W/H,short=H<=395,range=Math.max(short?6.1:5.2,3.53/Math.max(.35,k));
 const target={x:mix(.2*p.x,mix(p.x,focus.x,.52),t),y:mix(frame.y,short?.55:H<=625?.83:.98,t),z:mix(.18*p.z,mix(p.z,focus.z,.55),t)};
 camera(target,camYaw,mix(frame.pitch,.43,t),mix(frame.range,range,t)*camZoom,1.78)
}
const guide759=()=>`<div class="track759">${ic('music',16)} ${p.lot==='lyric'?'Swing night':'House mix'} <span>${tempo759()} BPM</span></div>`;
function meter759(v){
 const hud=$('hud');let el=$('meter759');
 if(!v){if(el){hud.classList.remove('groove759');el.remove()}return}
 if(!el){
  el=document.createElement('div');el.id='meter759';el.innerHTML=`<b>${tempo759()} BPM</b><span aria-hidden="true"><i></i><i></i><i></i><i></i></span><strong></strong>`;
  $('nav').insertBefore(el,$('prompts'));hud.classList.add('groove759')
 }
 const b=count759(),step=mod(Math.floor(b+.013),4),hot=mod(b,1)<.27;
 const bpm=tempo759()+' BPM';if(el.firstElementChild.textContent!==bpm)el.firstElementChild.textContent=bpm;
 const label=b-v.since<1.68?v.feedback:v.hits?v.hits+' on beat':'Tap to the beat';
 const line=el.lastElementChild;
 if(line.textContent!==label)line.textContent=label;
 line.classList.toggle('good759',v.perfect&&b-v.since<1.68);
 for(const [i,dot] of [...el.children[1].children].entries())dot.className=i!==step?'':hot?'hit759':'on759';
 for(const [i,btn] of [...$('prompts').children].entries())btn.classList.toggle('on759',i===v.move&&b-v.since<(v.move===2?2:4))
}
function inspector759(id,items){
 if(L[id]?.template!=='club')return '';
 const pads=items.filter(v=>v.f.k==='disco'),on=liveFloor382(L[id]),v=p.q[0]?.floor759;
 const status=on?active382(L[id])+' dancing · '+tempo759()+' BPM':'Music off';
 return group371('Dance floor',status,(v?timeFact('On beat',v.hits):'')+pads.map(({f,i})=>{
  const slots=crowd382(L[id]).map(a=>dancers382.get(a)).filter(t=>t?.pad===f);
  return timeFact('Floor '+(f.i+1)+', '+(f.j+1),f.condition<=0?'Needs repair':slots.filter(t=>t.arrived).length+' dancing · '+slots.filter(t=>!t.arrived).length+' joining')
   +action371(btn('View floor',()=>{closeAll();show('object',{i})},'small',!!p.q.length,'music'),btn('One song',()=>dance382(f),'small',!on||!!p.q.length||f.condition<=0||p.need.energy<8||needsCrutches(p),'play'))
 }).join(''))
}
