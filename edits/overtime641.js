// 641 · Basketball overtime. A game that is level after four quarters plays
// five more minutes, and again until somebody leads. Same players, fouls,
// legs and calls. Results already in a save keep the day's old rules, and a
// school practice may still end level.
const over641=f=>hoops622(f)&&f.mode!=='practice'&&(f.mode!=='public'||f.day>=(G?.league?.overtime641??0));
const extra641=d=>d.turns/2,whole641=d=>d.turns*d.periods;
const period641=(d,i)=>{const n=i-whole641(d);return n<0||d.turns!==40?1+Math.floor(i/d.turns):d.periods+1+Math.floor(n/extra641(d))};
const fresh641=(d,i)=>{const n=i-whole641(d);return n<0?!(i%d.turns):!(n%extra641(d))};
const label641=(d,k)=>k<=d.periods?d.label+k:'OT'+(k-d.periods>1?k-d.periods:'');
const ends641=(d,k)=>60*(d.mins*Math.min(k,d.periods)+5*Math.max(0,k-d.periods));
const count641=(f,b)=>f.id==='court'?Math.max(0,b.splits.length-rules63(f).periods):0;
function play641(f,s,d){
 if(!over641(f))return;
 for(let k=0;k<8&&s.score[0]===s.score[1];k++){
  s.splits.push([0,0]);
  for(let j=0;j<extra641(d);j++){const v=possession(f,s.plays.length,s);s.plays.push(v);s.splits.at(-1)[v.side]+=v.points}
 }
}
// Regulation keeps its own clock stream, so nothing before overtime moves.
function pace641(f,b,d){
 const n=extra641(d);
 while(f.pace75.length<b.plays.length){
  const k=(f.pace75.length-whole641(d))/n,r=rng((f.seed^Math.imul(k+1,0x2f6e2b1))>>>0);r();
  const w=Array.from({length:n},()=>r(.646,1.35)),unit=300/w.reduce((a,v)=>a+v,0),stop=ends641(d,d.periods+k+1);let at=stop-300;
  w.forEach((v,j)=>{const end=j===n-1?stop:at+unit*v;f.pace75.push({from63:at,to63:end,seconds75:end-at,variation75:r()});at=end})
 }
}
// Your calls can force overtime, or settle the game before it. The match
// keeps its place on the clock and only its end moves.
function sync641(q,m){
 if(m.playing&&m.f.id==='court'){
  const T=seconds63(m.f);
  if(abs(T-m.seconds)>.01){const at=q.elapsed/q.total*m.seconds;q.duration*=T/m.seconds;m.seconds=q.total=T;q.live.seconds=T;q.elapsed=Math.min(at,T)}
 }
 return q.elapsed/q.total
}
const again641=(m,s)=>phaseAt(m.f,m.f.id==='court'?s.elapsed/seconds63(m.f):s.frac);
