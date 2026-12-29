// 621 · Timing. Calling a play used to be the whole of it. Now the second
// press is the release (or the contest on defense): stop the marker on green.
// Fitness widens the green, tired legs narrow it. Skipping it costs nothing.
const timed621=(m,s)=>!!(m?.playing&&s&&!s.pitch&&s.u<window587(s)&&m.f.actions[s.index]?.choice!=null&&m.f.actions[s.index].time==null);
const marker621=()=>{const t=mod(worldTime*.62,2);return t>1?2-t:t};
const green621=s=>cl(.052+.0062*p.skills.body-.03*s.index/Math.max(1,s.box.plays.length)-(p.need.energy<25?.014:0),.03,.115);
function release621(m,s){
 const call=m.f.actions[s.index],gap=marker621()-.76,g=green621(s),d=abs(gap);
 call.time=d<=g?.035:d<=g*2.5?.015:-.02;call.grade=d<=g?3:d<=g*2.5?2:gap<0?0:1;
 easeCall75(m);m.f.box=null;m.slice=phaseAt(m.f,s.frac);m.slice.turn75=m.turn75;hudTimer=0;
 Sound.play(call.grade===3?'cash':'select');matchHUD()
}
const grade621=(c,off)=>c?.time==null?'':' · '+['Early','Late','Good','Perfect'][c.grade]+(off?' release':' contest');
const meter621=(m,s)=>{if(!timed621(m,s))return '';const g=green621(s)*100;return `<div class="release621" aria-hidden="true"><i style="left:${76-g*2.5}%;width:${g*5}%"></i><i class="mid" style="left:${76-g}%;width:${g*2}%"></i><b id="mark621"></b></div>`};
function sweep621(){const n=$('mark621');if(n)n.style.left=marker621()*100+'%'}
