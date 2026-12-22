// Match the built terraces in campus, county, park and rink geometry. The
// baseball venue pin is at home plate; its stands are centered on the mound.
// [rows run along Z, front, row pitch, seat height, rise, rows, half-length]
const banks409={
 court:[0,11.2,1.06,.44,.44,4,5.5],pitch:[0,13.61,1.06,.52,.52,4,9.5],
 icePark:[0,15.1,1,.54,.49,4,15],stadium:[1,26,1.24,.73,.57,8,14.3],
 flagField:[1,30,1.26,.74,.61,4,11.5],diamonds:[1,30,1.26,.74,.61,4,11.5]
};
const grounds409={court:'court',pitch:'pitch',icePark:'ice',stadium:'field',flagField:'field',diamonds:'diamond'};
const rows409=['Front bench','Middle','Top row'];
// Preferences belong to this person and fixture, never to the scoring seed.
const lastRow409=new WeakMap();
function preferred409(f){const seat=lastRow409.get(p);return seat?.f===f?seat.level:2}
function saveRow409(m){lastRow409.set(p,{f:m.f,level:m.seat409.level})}
const size409=id=>id==='icePark'?[24.85,12.49]:id==='flagField'?[39.8,21.4]:leagueDefs[id].area;
function event409(id){
 if(!G?.league||!own(banks409,id))return false;
 const f=dayFixture(id);return now()>=f.start-.5&&gamePhase(f)!=='final'
}
function inside409(id,q){
 const o=worldField(id,0,0),x=abs(o.x-q.x),z=q.z-o.z;
 if(id==='diamonds')return z<15.1&&x<27.3&&x<16.3-z&&Math.hypot(x,z-13)<50;
 const [w,d]=size409(id);
 return banks409[id][0]?x<d&&abs(z)<w:x<w&&abs(z)<d
}
function stand409(id,q=p){
 const center=worldField(id,0,0),[vertical,front,pitch,,,count,half]=banks409[id];
 const cross=vertical?q.x-center.x:q.z-center.z,along=vertical?q.z-center.z:q.x-center.x;
 const side=id==='icePark'?-1:cross<0?-1:1,wing=id==='stadium'?(along<0?-1:1):0;
 const name=vertical?side<0?'West':'East':side<0?'North':'South',gate=wing?(side<0?wing<0?'A':'B':wing<0?'D':'C'):'';
 const mid=wing*16.2,end=front+(count-1)*pitch,offset=cl(along-mid,-half+.8,half-.8);
 const point=(d,u)=>({x:center.x+(vertical?side*d:u),z:center.z+(vertical?u:side*d)});
 const gap=Math.hypot(Math.max(0,abs(along-mid)-half),Math.max(0,front-side*cross-.6,side*cross-end-.6));
 const back=side*cross>(front+end)/2;
 const entry=point(back?end+(id==='icePark'?2.31:1.61):front-1.54,mid+offset);
 return {id,side,wing,center,gap,point,mid,offset,entry,name:name+' stand'+(gate?' · Gate '+gate:''),gate,sign:point(back?end:front,mid+offset)}
}
function nearStand409(id){
 if(!p||p.lot||p.ride||!own(banks409,id)||dist(p,L[id])>62)return null;
 const s=stand409(id);return s.gap<5.7&&!inside409(id,p)?s:null
}
function perimeter409(id){
 if(!event409(id))return false;
 const o=worldField(id,0,0),x=abs(o.x-p.x),z=p.z-o.z;
 if(id==='stadium')return x<=43.5&&abs(z)<=48;
 if(id==='diamonds')return x<32&&z<20&&z>-40;
 const [w,d]=size409(id);
 return banks409[id][0]?x<d+9&&abs(z)<w+6:x<w+6&&abs(z)<d+6
}
const watchSite409=id=>onLeagueSite(id)||!p.lot&&!p.ride&&(!!nearStand409(id)||perimeter409(id));
function drop409(s){
 // Leave space behind the arriving guest for the shoulder camera. A drop
 // on the center stripe put the player in play; the first row hid the view.
 const [,front,,,,,half]=banks409[s.id];
 return s.gate?s.point(40,Math.sign(s.mid)*18):s.point(front-1.54,half+3.12)
}
function walkMark409(l){
 if(!event409(l.id)||p.lot)return doorMark76(l);
 if(nearStand409(l.id))return p;
 const s=stand409(l.id),[,front,pitch,,,count]=banks409[l.id];
 if(inside409(l.id,p))return s.entry;
 // Foot directions stop on the public side, not on the center spot.
 if(s.gate)return drop409(s);
 if(l.id==='icePark'&&p.z>s.center.z-12.49)return s.point(13.56,Math.sign(p.x-s.center.x||1)*18.1);
 return s.point(front+(count-1)*pitch+2.38,0)
}
function seat409(s,level){
 const [vertical,front,pitch,base,rise,count]=banks409[s.id];
 const row=[0,Math.floor(count/2)-1,count-1][level];
 const u=s.mid+(s.wing?cl(Math.round(s.offset/9.1),-1,1)*9.1:s.offset);
 const pos=s.point(front+pitch*row-.13,u),a=vertical?-s.side*PI/2:s.side<0?PI:0;
 return {...pos,y:base+rise*row+.88,a,row:row+1,level,s}
}
function ready409(){return !p.ride&&!p.lot&&!p.q.length&&!p.armed&&!G.heat&&!G.accident&&!p.ward&&!p.down&&!p.dead&&!G.surrender&&!scene?.target&&!onShift159()&&!dialogue&&!jump&&!jumpV&&canTravel()}
function local409(){
 if(!G?.league||p.lot||p.ride)return null;
 const nearby=leagueIds.filter(id=>dist(p,L[id])<62);
 return nearby.find(nearStand409)||nearby.find(perimeter409)||null
}
function standPrompts409(a){
 if(walkTarget?.aisle409||!ready409())return a;
 const id=local409();if(!id)return a;
 const f=dayFixture(id),live=gamePhase(f)==='live',inPlay=live&&inside409(id,p);
 const action=inPlay?()=>walk409(id):()=>show('seats409',{id});
 const key=['e','r','b','o'].find(k=>!a.some(v=>v[0]===k));
 if(key)a.unshift([key,inPlay?'Walk off the '+grounds409[id]:barred411(f)?'Event staff':!nearStand409(id)?'Find seats':live?'Watch from stands':'Bleachers',action]);
 if(!a.some(v=>v[0]==='r'))a.push(['r','GameDay',()=>show('gameDay',{id})]);
 return a
}
function label409(){
 if(watching||!ready409())return;
 const id=local409();if(!id||inside409(id,p)||walkTarget?.aisle409)return;
 const s=stand409(id);if(s.gap>20||s.gap<1.65&&dist(p,s.center)<dist(s.sign,s.center))return;
 const f=dayFixture(id),live=gamePhase(f)==='live',score=live&&broadcastSlice(f);
 screenLabel(s.sign,seat409(s,2).y+.49,s.name,'#8af3c7',score?score.score.join(' – ')+' · '+score.timer:'Spectator seats',()=>show('seats409',{id}),24)
}
function atAisle409(t){
 if(t.owner!==p||!ready409())return;
 if(t.out)return toast('Outside the stands · '+L[t.id].n);
 if(!nearStand409(t.id))return;
 stride113=null;p.a=camYaw=angle(p,worldField(t.id,0,0));camHold=1.6;hudTimer=0;
 if(!t.escort)show('seats409',{id:t.id,level:t.level})
}
function walk409(id,level=2,escort=false,out=false){
 if(!ready409()||!own(banks409,id)||dist(p,L[id])>62)return false;
 const s=stand409(id),exit=inside409(id,p),[vertical,front,pitch,,,count,half]=banks409[id];
 let goal=s.entry;const stops=[],along=vertical?p.z-s.center.z:p.x-s.center.x;
 // Stay on the perimeter even when approaching behind a goal. A direct
 // path to the aisle would cut diagonally across active play.
 if(id==='icePark'){
  const x=s.center.x+(along<0?-26.1:26.1);
  if(exit)stops.push({x:s.center.x,z:s.center.z-13.58});
  else if(p.z>s.center.z+12.49)stops.push({x,z:s.center.z+13.68},{x,z:s.center.z-13.68});
  else if(abs(along)>=24.85&&p.z>s.center.z-13)stops.push({x,z:s.center.z-13.68})
 }else if(!exit){
  const [w,d]=size409(id),across=abs((vertical?p.x-s.center.x:p.z-s.center.z));
  if(id==='diamonds'){
   if(along<-14&&across<27.3)stops.push(s.point(front-1.54,along))
  }else if(abs(along)>=w&&across<d+1)stops.push(s.point(d+1.18,Math.sign(along)*(w+1.22)))
 }
 if(out){
  const end=front+pitch*(count-1),dir=along<s.mid?-1:1,edge=s.mid+dir*(half+1.6);
  if(abs(along-s.mid)<half+1&&dist(s.center,s.entry)<Math.hypot(front,s.mid+s.offset))stops.push(s.point(front-1.5,edge));
  // Westgate's buildings close off the back walk. Exit along it instead.
  stops.push(s.point(end+2.59,edge));goal=freeFoot(id==='pitch'?s.point(end+2.59,dir*(half+7.2)):s.point(end+7.6,edge))
 }
 const path=[];
 for(const dest of [...stops,goal]){
  const start=path.at(-1)||p,points=footPath(start,dest);
  if(!points||dist(points.at(-1)||start,dest)>.35)return toast('Aisle blocked. Try the end of the bleachers.');
  const segment=simplify314(start,points,'');
  if(!exit&&leagueInTown(id))for(let i=0;i<segment.length;i++){
   const a=segment[i-1]||start,b=segment[i];
   for(let j=0;j<dist(a,b);j+=.5){const u=j/dist(a,b);if(inside409(id,{x:mix(a.x,b.x,u),z:mix(a.z,b.z,u)}))return toast('Stay outside the lines. Follow the sideline to the seats.')}
  }
  path.push(...segment)
 }
 closeAll();resetKeys();stride113=null;
 const t={id,owner:p,level,escort,out};
 if(!path.length){atAisle409(t);return true}
 path.at(-1).stands409=t;
 walkTarget=path.reduceRight((next127,node)=>({...node,next127,hike127:true,aisle409:id}),null);
 camYaw=angle(p,walkTarget);camHold=1.5;hudTimer=0;
 if(!escort)toast((out?'Leaving the stands':'Walking to '+s.name)+' · Move to cancel');return true
}
function seatLink409(f){
 if(!watchSite409(f.id))return '';
 const s=nearStand409(f.id);
 return tile('eye','Spectator seating',s?s.name:'Find the nearest aisle',()=>show('seats409',{id:f.id}))
}
const bench409=`<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="M4 5h16v6H4zM6 11v4m12-4v4M3 15h18v2H3zm2 2v3m14-3v3"/></svg>`;
function diagram409(s,seat){
 const id=s.id,ice=id==='icePark',base=id==='diamonds',court=id==='court',grid=s.gate||id==='flagField';
 let art='<path d="M100 24v60"/><circle cx="100" cy="54" r="10"/>';
 if(base)art='<path d="M39 54 76 27Q154 27 154 54T76 81ZM39 54l21-16 21 16-21 16Z"/><circle cx="60" cy="54" r="3"/>';
 else if(grid)art='<path d="M41 24v60m118-60v60M100 24v60"/>'+[51,61,71,81,91,109,119,129,139,149].map(x=>`<path d="M${x} 24v60" stroke-opacity=".48"/>`).join('');
 else if(ice)art+='<path d="M74 24v60m52-60v60M40 24v60m120-60v60"/>'+[51,149].map(x=>`<circle cx="${x}" cy="40" r="7"/><circle cx="${x}" cy="68" r="7"/>`).join('');
 else for(const x of [0,1])art+=`<g transform="translate(${200*x} 0) scale(${1-2*x} 1)"><path d="M28 38h24v32H28"/>${court?'<path d="M28 26C86 26 86 82 28 82"/><circle cx="36" cy="54" r="3"/>':'<path d="M28 46h9v16h-9"/>'}</g>`;
 const side=banks409[id][0]?-s.side:s.side,row=seat.level;
 const point=cl(100+((s.wing?s.mid:0)+s.offset)*(s.wing?2.15:54/banks409[id][6]),40,160);
 let seats='';for(const k of [-1,1])if(!ice||k<0)for(let i=0;i<3;i++)seats+=`<path d="M38 ${54+k*(36+i*6)}h124" stroke="${side===k&&i===row?'#8cf5c3':'#527273'}" stroke-width="3" stroke-linecap="round"/>`;
 return `<svg class="map409" viewBox="0 0 200 108" role="img" aria-label="${s.name}, row ${seat.row}">${seats}<g fill="none" stroke="#e3ffee" stroke-width="1.2"><rect x="28" y="24" width="144" height="60" rx="${ice?16:2}" fill="${ice?'#6795ac':court?'#a56c43':'#368661'}"/>${art}</g><circle cx="${point}" cy="${54+side*(36+6*row)}" r="5" fill="#fdb05d" stroke="#0b1826" stroke-width="2"/></svg>`
}
V.seats409=o=>{
 const id=o.id,f=dayFixture(id),d=leagueDefs[id],s=stand409(id),level=o.level??preferred409(f),seat=seat409(s,level),on=gamePhase(f)==='live',done=gamePhase(f)==='final',here=!!nearStand409(id);
 const live=on&&broadcastSlice(f),score=live?live.score:done?boxScore(f).score:null,ok=ready409();
 const primary=!here?btn('Walk to seats',()=>walk409(id,level),'primary grow',!ok,'pin'):on?btn('Watch from row '+seat.row,()=>watchLeague(f,false,false,level),'primary grow',!ok,'play'):done?btn('Watch replay',()=>watchLeague(f,true),'primary grow',!ok,'play'):btn('Wait for start',()=>waitForTime(f.start-now(),{key:'fixture',row409:level,from:f.start,l:L[id],label:d.name+' · '+f.names[0]}),'primary grow',!ok||!canWaitHere(),'clock');
 const status=on?'Live · '+live.timer:done?'Final':usClock44(f.hour)+' start';
 const side=i=>`<span>${jerseyBadge(f.names[i],i)}<b>${esc(f.names[i])}</b></span>`;
 return panel('Spectator seating',L[id].n+' · '+d.name,`<section class="seats409"><div class="board409"><header><span>${s.name}</span><strong>${status}</strong></header><div>${side(0)}<strong>${score?score.join(' : '):'vs'}</strong>${side(1)}</div>${diagram409(s,seat)}</div>
 <div class="row409">${rows409.map((label,i)=>`<button aria-pressed="${i===level}" ${action409(i)}>${bench409}<b>${label}</b><small>Row ${seat409(s,i).row}</small></button>`).join('')}</div>
 <div class="note409">${ic('shield',18)}<span>${!ok?'Finish your current activity and put away any equipment first.':!here?'Take the aisle to the '+s.name+'. Stay off the '+grounds409[id]+' during play.':done?'Today’s game has ended. Replay is available on the venue board.':on?'No phone needed. Drag to look around or tap the view to hide the controls.':'Live viewing starts at '+usClock44(f.hour)+'. You can wait here.'}</span></div></section>`,btn('GameDay',()=>show('gameDay',{id}))+primary,'narrow terrace409','trophy');
 function action409(i){return action(()=>{o.level=i;redraw(true)})}
};
