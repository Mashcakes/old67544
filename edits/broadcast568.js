// Palm Sports. Fixed mounts with damped pans, not an orbit attached to the
// ball. A saved game, a replay and a live feed use the same on-field event.
const onAir568=m=>!!m&&!m.playing&&!m.seat409&&m.source369!=='Venue';
function line568(s){return (watching||onAir568(liveMatch()))&&!s.play.kick&&s.at>s.play.snap75*.46}
function booth568(s,team,key){
 const {play:v,at,f:{id},pitch}=s;
 if(pitch){
  if(s.index&&s.switching<1)return ['Half inning over. The fielders head for the dugout.','Three away. Here come the '+team+'.'][key%2];
  if(s.beat>.405&&!pitch.take){
   if(pitch.label==='Ground out')return 'Chopped on the infield. Can they get it to first?';
   if(pitch.label==='Foul ball')return 'Back behind the plate and out of play.';
   if(['Single','Double','Triple','Home run','Fly out'].includes(pitch.label))return 'Driven into the outfield!'
  }
  if(s.bases===7)return 'Nowhere to put this hitter. Bases loaded.';
  if(s.count==='3–2')return 'Full count. Watch the runners.';
  return s.outs===2?'Two away. '+s.count+' the count.':team+' batting. '+s.count+', '+s.outs+' out.'
 }
 if(v.snap75!=null){
  if(at<v.snap75)return `${team} line up. `+v.summary.replace('yd','yards').replace(' & ',' and ');
  if(v.kick)return v.kick==='field'?'The hold is down. Here comes the kick.':'The punt team is on.';
  if(at-v.snap75<v.release75)return v.style?'Looking for room to throw.':'Here comes the handoff.';
  if(s.cue==='Pass in the air')return 'Downfield, looking for a receiver!';
  if(s.cue==='Picked off')return 'Intercepted! The defense takes it away.';
  if(s.cue==='Broken up')return 'Knocked away. No catch.';
  return v.loss?'Trouble in the backfield.':v.style?'Caught! Looking for extra yards.':'A run to the outside.'
 }
 const leader=v.offense??v.side;
 if(v.period===s.d.periods&&s.score[leader]<s.score[1-leader])return team+' need a quick score here.';
 const calls={court:['Watch the spacing on the weak side.','Look for a screen at the top of the key.'],pitch:['Can they get in behind the back line?','The defense is keeping a tight shape.'],icePark:['They’re looking for an open lane.','The defense is trying to close the gap.']};
 return key%3?calls[id][key%2]:team+' on the attack.'
}
function headgear568(f,y,r){
 const ice=r.kind565==='icePark',base=r.kind565==='diamonds';
 if(!ice&&!base)return false;
 const color=ice?f.pal.pants:f.pal.shirt,trim=ice?f.pal.shirt:'#172841';
 oval(0,y+.097,.008,.192,.135,.203,color,8);
 box(0,y+.068,-.185,.068,.06,.029,f.pal.accent||'#fff5db');
 if(base&&!r.receiver568){
  oval(0,y+.063,-.176,.177,.023,.163,trim,8);
  if(r.batter568)box(-.158,y-.05,0,.059,.13,.154,color)
 }else{
  for(const i of [-1,1]){
   box(.164*i,y-.06,.01,.063,.164,.221,color);
   link([.177*i,y+.061,-.117],[.137*i,y-.131,-.19],.013,trim,.013,4)
  }
  for(const h of [-.125,-.056])box(0,y+h,-.197,.307,.016,.024,'#a1acbb')
 }
 return true
}
function feed568(m,s,ball,look){
 const {play:v,f:{id}}=s,l=L[id],o=worldField(id,0,0),wide=m.view568===2||calm95.matches;
 const ratio=W/H,portrait=ratio<.85;
 const fixed=(name,eye,aim,glass,pace=8.2)=>{
  const key=id+name;
  const a=m.operator568?.key===key?m.operator568:(m.operator568={key});
  const dt=s.elapsed-(a.tick68??-1);
  followPlay68(a,aim.x,aim.z,s,pace);
  a.y=dt<0||dt>.65||a.y==null?aim.y:mix(a.y,aim.y,1-Math.exp(-6.4*dt));
  const r=dist(eye,a),yaw=angle(eye,a),pitch=Math.atan2(eye.y-a.y,r),len=Math.hypot(r,eye.y-a.y);
  const focal=glass*cl(ratio*(look?.89:1.09),.48,1)*(wide?.74:1);
  if(look)return look(a,yaw,a.y,pitch,len,focal,portrait?.5:.695);
  camera(a,yaw,pitch,len,focal)
 };
 const high=Math.max(ball.y-1.85,0);
 if(id==='diamonds'){
  const change=s.index>0&&s.switching<1;
  const bat=s.pitch,replaced=bat.label==='Home run'&&ball.loose368,field=!replaced&&s.beat>.405&&['Ground out','Fly out','Single','Double','Triple','Home run','Foul ball'].includes(bat.label);
  // Centre-field offset clears the pitcher's throwing shoulder. Hold
  // across a taken pitch and the catch. Cut on contact, not on wind-up.
  if(!wide&&!change&&!field){
   const eye={x:o.x-3.87,y:5.66,z:o.z-16.4};
   return fixed('battery',eye,{x:o.x-.73,z:o.z+7.06,y:1.04},portrait?6.32:5.73)
  }
  const foul=field&&bat.label==='Foul ball',pull=change||wide;
  const eye={x:o.x+(pull?-3.8:foul?-13:2.3),z:l.z+(foul?15:17.5),y:pull?17:12.7};
  const d=pull?.82:.94;
  const at={x:mix(o.x,ball.x,d),z:mix(o.z+3,ball.z,d),y:.99+.63*high};
  return fixed(replaced?'newBall':pull?'press':foul?'first':'highHome',eye,at,pull?2.18:3.16,10.7)
 }
 const lead=v.dir*(s.done?0:1);
 if(id==='stadium'||id==='flagField'){
  if(!wide&&v.kick==='field'&&s.at>v.snap75-3.4){
   const spot=spot368(id,v),eye={x:l.x-2.6,y:7.9,z:spot.z-23*v.dir};
   const point={x:mix(l.x,ball.x,.72),z:mix(spot.z,ball.z,.95),y:1.56+.77*high};
   return fixed('uprights'+v.i,eye,point,3.22,7.41)
  }
  const deep=id==='stadium',t=s.at-v.snap75,inPlay=easeBody(portion(t,-1.7,.29))*(1-easeBody(portion(t,v.release75,v.release75+1.05)));
  const throwSide=lead*(.48+inPlay*(v.style?3.05:1.18));
  const at={x:mix(l.x,ball.x,.75),y:1.32+.48*high,z:ball.z+throwSide};
  return fixed('sideline',{x:l.x-(deep?35.8:32),y:deep?14.95:12.9,z:l.z},at,deep?3.45:3.06,9.6)
 }
 const court=id==='court',ice=id==='icePark',last=s.box.plays[s.index-1];
 const restart=last?.points&&s.at<Math.min(2.06,(v.moves75?.[0]?.release||0)*v.drive75/.755);
 if(!wide&&restart&&(court||ice)){
  const aim={x:ball.x+lead*.43,y:1.35,z:ball.z*.88+l.z*.12};
  return fixed('corner'+v.i,{x:l.x-v.dir*(court?16.8:23.9),y:court?5.51:8.6,z:l.z+(court?9.85:14.48)},aim,2.34)
 }
 const wind=lead*(court?.91:ice?1.18:1.34)*(1-portion(s.beat,.57,.802));
 const at={x:ball.x+wind,y:(court?1.5:ice?.68:1.16)+(court?.326:.53)*high,z:mix(l.z,ball.z,court?.79:.69)};
 const eye={x:l.x,y:court?8.45:ice?11.85:13.8,z:l.z+(court?17.55:ice?21.65:25.7)};
 return fixed(court?'hardwood':ice?'blueLine':'midfield',eye,at,court?3.34:ice?2.92:3.21,court?10.5:8.96)
}
function signal568(el,m,s){
 const {play:v,f}=s,ballpark=f.id==='diamonds',grid=v.snap75!=null,side=v.offense??v.side;
 const stamp=['568',f.id,m.source369,s.index,s.pitchNo,s.outs,s.bases,s.count,s.done,s.cue,m.speed,m.track,m.view568,m.clean410,m.fromStart,m.repeat].join('/');
 if(el.last!==stamp){
  el.last=stamp;
  const team=i=>`<div class="team568 t${i}${side===i?' has568':''}"><b>${esc(f.names[i])}</b><strong id="${i?'right':'left'}-score"></strong></div>`;
  const base=ballpark?`<span class="bases568" aria-label="${!s.bases?'Bases empty':'Runners on '+[1,2,3].filter(n=>s.bases&(1<<(n-1))).join(' and ')}">${[3,2,1].map(n=>`<i class="${s.bases&(1<<(n-1))?'lit568':''}"></i>`).join('')}</span>`:'';
  const status=ballpark?s.count+' · '+s.outs+' out':grid?v.summary:s.d.name;
  const live=!m.repeat&&!m.fromStart,mode=m.track?'Track ball':m.view568===2?'Wide':'Broadcast';
  const mark=ballpark&&s.done&&s.beat<.856?s.pitch.label:s.done&&!ballpark?s.return415||v.text:s.cue;
  const b=(k,t,label,cls='')=>`<button type="button" data-key="${k}" title="${esc(label)}" aria-label="${esc(label)}" class="${cls}">${t}</button>`;
  const talk=call369(m,s),station=m.source369==='TV'?'Palm Sports':m.source369==='Computer'?'Palm Sports Web':'GameDay';
  el.innerHTML=`<div class="bug568"><div class="mast568"><b>${station}</b><span class="${live?'live568':''}">${m.repeat?'Replay':m.fromStart?'From start':'Live'}</span></div><div class="rows568">${team(0)}${team(1)}<div class="timing568"><b id="match-clock"></b><small>${base}${esc(status)}</small></div></div><div class="strip568">${esc(mark)}</div></div>
  <div class="tv568"><div class="booth568${talk.highlight?' big568':''}"><strong>${esc(talk.who)}</strong><span>${esc(talk.line)}</span></div><div class="desk568">
  ${b('t',m.speed+'×','Speed · '+m.speed+'×','rate568')}${b('v',ic('camera',16)+mode,'Change camera · '+mode,'mode568')}${b('h',ic('eye',17),'Hide scoreboard')}${b(' ','Simulate','Simulate')}${b('x','Leave','Leave')}</div></div>${m.clean410?`<button class="reveal410" data-key="h" aria-label="Show scoreboard">${ic('eye',18)}</button>`:''}`
 }
 for(const [k,n] of [['left-score',s.score[0]],['right-score',s.score[1]],['match-clock',s.timer]]){const node=$(k);if(node.textContent!==String(n))node.textContent=n}
}
