// A player belongs to the screen, not to the last window in the UI stack.
// No actor, furniture reference, DOM node or fixture cache crosses a save.
const tv704=f=>'tv:'+setKey482(f);
function output704(device,f){
 if(device!=='tv')return key686(handUnit(device==='pc'));
 f??=selectedTV244({tuner82:true});return f&&screenKeys82.includes(f.k)?tv704(f):''
}
const find704=key=>key&&G?.play704?.find(r=>r.out===key);
function drop704(out){
 const a=G.play704;if(!out||!a)return;
 const i=a.findIndex(r=>r.out===out);if(i>=0){a.splice(i,1);saveTimer=38}
}
function read704(g,items){
 const out=g.play704=[];
 for(const b of arr(items).slice(-16)){
  if(!b||typeof b.out!=='string'||!['sport','video','air'].includes(b.kind)||out.some(q=>q.out===b.out))continue;
  const [dest,id]=b.out.split(':'),tv=dest==='tv';
  if(tv?!/^power82_[\w-]+_-?\d+_-?\d+$/.test(id)||!own(L,b.lot)||!screenKeys82.includes(b.set):dest!=='phone'&&dest!=='pc'||!own(dest==='pc'?g.modern.desks:g.modern.phones,id))continue;
  const q={kind:b.kind,out:dest+':'+id,at:num(b.at,0,0,1),span:num(b.span,1,.01,12),speed:num(b.speed,1,.8,1.5),paused:!!b.paused};
  if(tv){q.set=b.set;q.lot=b.lot}
  if(b.kind==='air'){if(!tv)continue;q.ch=int(b.ch,0,0,4)}
  if(b.kind==='video'){
   if(!available189(b.key,g))continue;
   q.key=b.key;q.who=g.house.includes(b.who)?b.who:''
  }
  if(b.kind==='sport'){
   if(!leagueIds.includes(b.id))continue;
   Object.assign(q,{id:b.id,day:int(b.day,g.day,1,g.day),source:tv?'TV':dest==='pc'?'Computer':'Phone',repeat:!!b.repeat,fromStart:!!b.fromStart})
  }
  out.push(q)
 }
}
function add704(r,f){
 if(!r.out||G.over)return;
 drop704(r.out);
 if(f){power482(f,true);r.lot=p.lot;r.set=f.k}
 const list=G.play704??=[];if(list.length>=16)list.shift();list.push(r);saveTimer=38
}
function tune704(f,ch){
 delete G.cool[setKey482(f)+'h'];rememberChannel100(f,ch);
 add704({out:tv704(f),kind:'air',ch},f)
}
function leaveGuide704(f,ch){
 if(ch>=0&&!find704(tv704(f)))tune704(f,ch);
 back()
}
function parkFilm704(m){
 if(m.at>=.999999)return;
 const who=web43().viewer189||'';
 add704({kind:'video',key:m.key,out:m.out704,who,at:m.at,span:m.minutes/60,paused:!!m.paused191,speed:m.speed191||1},m.set244)
}
const canSit704=f=>!!(seat244()&&!watchSite409(f.id)&&(!workspace83()||onLap315()));
function parkSport704(m){
 const {f,repeat,fromStart}=m;
 add704({kind:'sport',source:m.source369,id:f.id,day:f.day,out:m.out704,repeat,fromStart,at:m.slice.frac,span:repeat?.5:f.hours,speed:1},m.set704)
}
function field704(r){const f=dayFixture(r.id,r.day);return phaseAt(f,r.at)}
function advance704(dt){
 const a=G.play704;
 for(let i=a.length-1;i>=0;i--){
  const r=a[i],[kind,id]=r.out.split(':'),tv=kind==='tv',pc=kind==='pc',d=(pc?G.modern.desks:G.modern.phones)[id];
  const lost=tv?!(G.cool[id]>0)||r.set!=='tube82'&&now()-G.cool[id]>=idle482||p.lot===r.lot&&!!fault114('tv'):!d||d.off370||(!pc&&d.charge<1);
  if(lost){a.splice(i,1);continue}
  if(tv&&r.lot===homeId())useMeter114(dt*.22);
  if(!tv&&!pc&&!r.paused){useCharge(handUnit(false,id),dt*(r.kind==='sport'?5:2.8));if(d.charge<1){a.splice(i,1);continue}}
  if(r.kind==='air'||r.paused)continue;
  if(r.kind==='sport'&&!r.repeat&&!r.fromStart){const f=dayFixture(r.id,r.day);r.at=cl((now()-f.start)/f.hours,0,1)}
  else r.at=cl(r.at+dt*r.speed/r.span,0,1);
  if(r.kind==='video'){
   const w=r.who?web43().rooms189?.[r.who]:web43();
   if(w?.progress)w.progress[r.key]=r.at
  }
  if(r.at>=1-1e-7){a.splice(i,1);if(tv&&smart82.includes(r.set))G.cool[id+'h']=1}
 }
}
function name704(r){
 if(r.kind==='air')return listing100(slot100(r.ch)).title;
 if(r.kind==='video')return program43(r.key).title;
 const f=dayFixture(r.id,r.day);return f.names.join(' vs ')
}
function resume704(r,f){
 if(r!==find704(r.out))return redraw(true);
 const [device,id]=r.out.split(':'),tv=device==='tv';
 if(tv&&!setWorks100(f)||!tv&&handUnit(device==='pc').id!==id)return;
 if(!tv&&(device==='pc'?!canOpenPC()||link230(handUnit(true))==='Offline':!phone361()))return toast('Not available');
 if(r.kind==='air')return startLive100({index:roomFurniture().indexOf(f),channel:r.ch});
 if(r.kind==='sport'){
  const match=dayFixture(r.id,r.day);
  if(p.ride||!canTravel()||G.accident||p.q.length&&!canSit704(match))return toast('Finish your current activity first.');
  return guardTime(r.span*(1-r.at),()=>{if(find704(r.out)===r)beginLeague(match,false,r.repeat,r.fromStart,null,r)})
 }
 const o={device,...(tv?{index:roomFurniture().indexOf(f)}:{})},film=program43(r.key),why=playRestriction43(o);
 if(why)return toast(why);
 if(locked189(film))return account190(o);
 if((web43().viewer189||'')!==r.who)return toast('Switch back to the profile that started this program.');
 viewer189().progress[r.key]=r.at;startFilm43(o,film)
}
function card704(out,f){
 const r=find704(out);if(!r)return '';
 const tv=out.startsWith('tv:');if(tv)f??=selectedTV244({tuner82:true});
 const g=r.kind==='sport'?field704(r):null,live=r.kind==='air'||g&&!r.repeat&&!r.fromStart;
 const pct=Math.floor(100*(r.kind==='air'?slot100(r.ch).at:r.at));
 const meta=(live?'Live':r.paused?'Paused':'Playing')+' · '+(g?g.score.join(' – ')+' · '+g.timer:r.kind==='air'?channels82[r.ch][1]:'Beacon · '+pct+'%');
 return `<section class="now704" aria-label="Now playing"><button class="play704" ${action(()=>resume704(r,f))} aria-label="Resume watching">${ic('play',18)}<span><small>${esc(meta)}</small><b>${esc(name704(r))}</b></span></button><button class="end704" aria-label="${tv?'Turn off':'Stop playback'}" ${action(()=>{if(tv&&setWorks100(f))power482(f,false);else drop704(out);redraw(true)})}>${tv?'Turn off':'Stop'}</button><i style="width:${pct}%"></i></section>`
}
function debug704(quick){
 const a=G.play704||[];
 return group371('Background playback',a.length?a.length+' active · Progress follows city time.':'No screens playing in the background.',a.map(r=>timeFact(esc(name704(r)),r.set?FURN[r.set][0]:r.source||r.out.split(':')[0])+action371(quick('Stop · '+esc(name704(r)),()=>{if(r.set)delete G.cool[r.out.slice(3)];drop704(r.out)},'close'))).join(''))
}
// Tiny living-room screen: plot the same positions as the network broadcast,
// with a four-frame-per-second budget. No second match, bets or skill ticks.
const picture704=new WeakMap();
function court704(r,face){
 let frame=picture704.get(r),step=Math.floor(worldTime*4);
 if(!frame||frame.step!==step){
  const s=field704(r),view=sportFrame(s),{x,z}=L[r.id],a=s.d.area;
  const uv=q=>[cl((q.x-x)*.42/a[0],-.47,.47),cl(.49+(q.z-z)*.38/a[1],.09,.88)];
  frame={step,spots:view.teams.map(row=>row.map(uv)),ball:uv(view.ball)};picture704.set(r,frame)
 }
 const tile=(x,y,w,h,c)=>quad(face(x,y,.005),face(x+w,y,.005),face(x+w,y+h,.005),face(x,y+h,.005),c,1,.74);
 tile(-.49,.03,.98,.94,r.id==='court'?'#b77c45':r.id==='icePark'?'#a8c7dd':'#3c8559');tile(-.004,.04,.008,.9,'#c5dcca');
 for(const [side,row] of frame.spots.entries())for(const [x,y] of row)tile(x-.01,y,.021,.067,side?'#de3754':'#f4f6e9');
 tile(frame.ball[0],frame.ball[1],.023,.034,'#ffc635');tile(-.46,.81,.24,.12,'#17304c');tile(-.44,.84,.064,.045,'#de3754');tile(-.34,.84,.064,.045,'#e7f6ff')
}
// Room audio takes lower priority than conversations, calls and the player.
// Cache the cast between lines; never save a speech object or a WebGL frame.
const sounds704=new WeakMap();
function audio704(say){
 for(const r of G.play704){
  if(r.paused)continue;
  let volume=.35,f;
  if(r.set){
   if(!p.lot||p.lot!==r.lot)continue;
   f=roomFurniture().find(v=>v.k===r.set&&tv704(v)===r.out);if(!f||!on482(f)||Sound.tv146(f))continue;
   const mix=loadMix294(f);volume=.57*levels294(mix).dialog*cl(1-dist(p,furnPos(f))/11,0,1)
  }else if(r.out.startsWith('phone:')){if(!phone361()||key686(handUnit())!==r.out)continue}
  else if(!canOpenPC()||key686(handUnit(true))!==r.out)continue;
  if(volume<.035)continue;
  if(r.kind==='sport'){
   if(!hear132('sport'))continue;
   const call=call369({source369:r.source},field704(r));return say(r,'sport',call.line,{name:call.who,register109:call.highlight?2:3},'focused',volume,call.slot)
  }
  const air=r.kind==='air',slot=air?slot100(r.ch):null;
  let m=sounds704.get(r);
  if(!m||air&&m.air100.slot!==slot.slot){
   if(air)m=airTake100(roomFurniture().indexOf(f),r.ch);
   else {m=program43(r.key);m={...m,actors:cast54(m),alternate:ending56(m,false)}}
   sounds704.set(r,m)
  }
  const channel=air?'live':m.series?'series':'film';if(!hear132(channel))continue;
  m.at=air?slot.at:r.at;
  const beat=Math.min((m.beats69||6)-1,Math.floor(m.at*(m.beats69||6))),c=cue43(m,beat);
  return say(r,channel,c.line,m.actors[c.i],c.emotion,volume,beat)
 }
 return null
}
