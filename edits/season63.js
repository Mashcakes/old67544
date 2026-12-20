// Clock model. The game still books the same number of *city* hours for
// each venue; the presentation is a whole running-clock match at 1×.
const long63=Object.fromEntries(Object.entries(leagueDefs).map(([id,d])=>[id,{...d,turns:({court:40,flagField:16,pitch:60,icePark:36,stadium:33})[id]||d.turns}]));
const rules63=f=>f.legacy?leagueDefs[f.id]:long63[f.id];
function seconds63(f){const d=rules63(f);return f.id==='diamonds'?(f.mode==='public'?boxScore(f).time63:18*208):d.mins*60*d.periods}
function cityRate63(){
 // An idle spectator courtside sees the same clock as the broadcast. Do
 // not slow a commute, an indoor action, or the approach to an empty field.
 if(!p.ride&&!p.lot&&!G.heat&&!p.q.length&&runAnim<.05){
  for(const id of leagueIds)if(onLeagueSite(id)){
   const f=dayFixture(id);if(gamePhase(f)==='live')return f.hours/seconds63(f)
  }
 }
 return opt.timeScale/120
}
// Add a legal count to every appearance, without drawing from the stream
// that rolls the scorer's book. Each of the nine athletes keeps their own
// identity through the order, across bases and back to the dugout.
function pitchChart63(f,box){
 const order=[0,0];box.pitchTotal=0;let length=0;
 for(const v of box.plays){
  const on=[null,null,null],seq=[];let id=order[v.side];
  const r=rng((f.seed^Math.imul(v.i+39,278173))>>>0);r();
  for(const [bat,b] of v.swings.entries()){
   const batter=id;id=(id+1)%9;
   const out=b.label==='Strikeout',walk=b.label==='Walk';let balls=0,strikes=0;
   let toBall=walk?3:Math.floor(r(0,4)),toStrike=out?2:Math.floor(r(0,3));
   const base=on.slice();
   const push=(label,end=false)=>{
    const take=label==='Ball'||label==='Walk'||label==='Called strike'||label==='Strikeout'&&r()<.29;
    const u={bat,batter,base,balls,strikes,label,take,end,outs:bat?v.swings[bat-1].outs:0,runs:bat?v.swings[bat-1].runs:0,bases:b.was};
    if(label==='Ball')balls++;else if(!end)strikes=Math.min(2,strikes+1);
    seq.push({...u,bs:balls,ss:strikes})
   };
   while(balls<toBall||strikes<toStrike){
    if(balls<toBall&&(strikes>=toStrike||r()<.51))push('Ball');else push(r()<.41?'Foul ball':r()<.5?'Called strike':'Swinging strike')
   }
   if(strikes===2&&r()<.3)push('Foul ball');
   push(b.label,true);
   const n=['','Single','Double','Triple','Home run'].indexOf(b.label);
   if(walk){let runner=batter;for(let i=0;i<3&&runner!=null;i++)[runner,on[i]]=[on[i],runner]}
   else if(n>0){for(let i=2;i>=0;i--)on[i]=i===n-1?batter:i<n?null:base[i-n]}
  }
  order[v.side]=id;v.pitches=seq;v.from63=length;box.pitchTotal+=seq.length;
  length+=f.mode==='public'?14+seq.length*13:208;v.to63=length
 }
 box.time63=f.mode==='public'?length:18*208
}