// Both coaches react to the game situation. A manual call still takes
// precedence. Separate streams keep a camera change from rerolling a result.
function coach75(f,b,i,side,attack,guard){
 if(f.legacy||f.fixed75)return [attack,guard];
 const r=rng((f.seed^Math.imul(i+37,1391771))>>>0);r();
 const recent=b.plays.slice(-9).filter(v=>(v.offense??v.side)===side&&!v.kick).slice(-4);
 if(recent.length>=2){
  const common=recent.reduce((n,v)=>n+v.style,0)/recent.length;
  if(r()<.79&&abs(common-.5)>=.24)guard=Number(common>.5);
  if(recent.at(-1).lost&&r()<.63)attack=1-recent.at(-1).style
 }
 const d=rules63(f),trailing=b.score[side]<b.score[1-side],late=i>=(d.periods-.27)*d.turns;
 if(f.id==='stadium'||f.id==='flagField'){
  const need=(b.target??(b.yard<40?40:80))-b.yard;
  if(b.down>1&&need>7&&r()<.76)attack=1;
  if(need<=2&&r()<.77)attack=0;
  if(late&&r()<.89)attack=Number(trailing)
 }else if(late&&trailing&&f.id==='court'&&b.score[1-side]-b.score[side]>=3&&r()<.86)attack=1;
 else if(late&&trailing&&f.id==='diamonds'&&r()<.69)attack=1;
 return [attack,guard]
}
// Draw a variable cadence once per fixture, independently of the outcome.
// Changing a call during a play can never move an earlier clock boundary.
function paceBook75(f,b,d){
 const grid=f.id==='stadium'||f.id==='flagField',period=d.mins*60,n=d.turns;
 if(!f.pace75){
  const r=rng((f.seed^0x67328871)>>>0);r();f.pace75=[];
  for(let i=0;i<d.periods;i++){
   const weights=Array.from({length:n},(_,j)=>grid&&!i&&!j?.419:r(grid?.715:.646,1.35));
   const unit=period/weights.reduce((a,v)=>a+v,0);let at=i*period;
   weights.forEach((w,j)=>{
    const end=j===n-1?(i+1)*period:at+unit*w;
    f.pace75.push({from63:at,to63:end,seconds75:end-at,variation75:r()});at=end
   })
  }
 }
 for(const v of b.plays){
  Object.assign(v,f.pace75[v.i]);
  if(grid){
   const go=v.seconds75,flight=v.kick?9.3:v.style?7.55:6.39;
   v.snap75=Math.max(go*.414,go-flight-v.variation75*3.85);
   v.release75=v.kick?2.12:v.style?1.74+1.47*v.variation75:.76+.4*v.variation75
  }else{
   const hoop=f.id==='court',ice=f.id==='icePark';
   const shot=v.lost?.72:hoop?v.style?1.02:.639:ice?.393:.72;
   const after=v.lost?1.77:hoop?1.8:ice?2.05:2.53;
   v.drive75=v.seconds75-after-shot-(hoop?.82:ice?.57:1.04);
   v.fire75=v.seconds75-after-shot;v.result75=v.seconds75-after
  }
 }
}
function easeCall75(m){m.turn75={at:m.slice.elapsed,frame:sportFrame(m.slice,m.ux,m.uz)}}
function phaseAt(f,frac){
 const d=rules63(f),box=boxScore(f),elapsed=cl(frac,0,.999999999)*seconds63(f);
 let a=0,b=box.plays.length-1;
 while(a<b){const mid=(a+b)>>1;if(elapsed<box.plays[mid].to63)b=mid;else a=mid+1}
 const play=box.plays[a],at=elapsed-play.from63,u=cl(at/(play.to63-play.from63),0,.99999999);
 const s={f,d,box,play,index:a,u,at,elapsed,frac};
 if(f.id==='diamonds')return plate75(s);
 const left=Math.max(0,Math.ceil(d.mins*60*play.period-elapsed-.00001));
 s.timer=d.label+play.period+' · '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0');
 if(play.snap75!=null)downClock75(s);else fieldClock75(s);
 s.score=s.done?play.after:play.before;return s
}