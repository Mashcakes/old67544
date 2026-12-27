"""A paused, resumed, voiced or muted scene uses the same cut points."""
from cityChecks349 import open_city,pl,browser,errors
import sys

CUT='''G.flags.motives=G.flags.autonomy=G.flags.approaches=G.flags.biology=false;
 enter349('home',13);G.parole.free=true;net36().plan.beacon.until=10000;rate=0;web43().subtitles=true;
 window.run569=(k,device='tv',again=true)=>{
  if(isBroadcast43())handleKey('x');closeAll();resetKeys();rate=0;
  if(typeof k==='string')startFilm43({device,again190:again},program43(k));
  else startLive100({channel:k,index:roomFurniture().findIndex(f=>f.k==='tv')});
  let i=0;while(!isBroadcast43()&&p.q.length&&i++<840)simulate(.05);
  let m=isBroadcast43();if(!m)throw Error('Playback failed: '+k+' '+current()?.id);
  return [m.key,m.cut189,m.seconds191,frame54(0)]
 };
 window.progress569=(m,u)=>{
  if(m.air100)position208(m,u);else m.at=u;broadcastHUD43();return cue43(m)
 };
 window.pose569=(i,mode=1)=>{
  const m=isBroadcast43();let t=mode===1?mix(m.in569[i],m.out569[i],.48):mode===0?mix(m.clock192[i],m.in569[i],.54):mix(m.out569[i],m.clock192[i+1],.46);
  if(m.air100)t=(t*m.seconds191+m.air100.breaks208.reduce((n,b)=>n+(b.boundary<=i?b.length:0),0))/m.air100.seconds208;
  const c=progress569(m,t);m.awake191=0;$('toast').replaceChildren();const e=frame54(0);
  return [c.beat,c.line,turn569(m,c.beat),$('broadcast43').innerText.includes(c.line),cut200(m,c).act,e]
 };
 window.audit569=()=>{
  let tested=0,cuts=0,beats=0,breaks=0,clips=0;
  for(let k of ['b0_0_0','b0_2_0','b1_2_1','b1_2_3','b1_1_3','b1_5_1',...vault189.flatMap((s,i)=>(s.sizes||[1]).flatMap((n,j)=>Array.from({length:n},(_,e)=>archiveKey189(i,j,e)))),...Array.from({length:18},(_,i)=>key69(i%3,Math.floor(i/3)))]){
   const f=program43(k),m={...f,actors:cast54(f),alternate:false,angle:false,at:0};
   cut192(m);if(m.clock192.length!==m.beats69+1||m.clock192.at(-1)!==1||!m.cut189.every(n=>!(n%2)&&n>0&&n<m.beats69))throw Error('bad scene '+k);tested++;
   for(let i=0;i<m.beats69;i++){
    const a=m.clock192[i],b=m.clock192[i+1],lo=m.in569[i],hi=m.out569[i];
    if(!(a<lo&&lo<hi&&hi<b))throw Error('bad time '+k+' '+i);
    const c=cue43(m,i);beats++;
    if(m.cut189.includes(i)){
     m.at=a-.000001;const before=cut200(m,cue43(m));
     m.at=a+.000001;const after=cut200(m,cue43(m));if(after.act!==before.act+1||turn569(m,i)||(lo-a)*m.seconds191<.89)throw Error('no handle '+k+' '+i);cuts++
    }
    if(m.vault189!=null){const take=cast204.dubs[m.actors[c.i].name]?.[c.line];if(take){clips++;if((hi-lo)*m.seconds191<take[2])throw Error('cut off recorded line')}}
   }
  }
  for(let i=0;i<90;i++){
   G.h=i%24+.104;const m=airTake100(3,i%5),a=m.air100;
   for(const b of a.breaks208){
    const t=b.at/a.seconds208,u=(b.at+b.length)/a.seconds208,dt=1e-7;
    if(!(m.cut189||[4]).includes(b.boundary))throw Error('break inside conversation '+m.key);
    position208(m,t-dt);const before=cue43(m);position208(m,t+dt);if(m.spot208!==b)throw Error('early spot');position208(m,u+dt);const after=cue43(m);
    if(before.beat+1!==after.beat||after.beat!==b.boundary||m.spot208)throw Error('lost turn '+m.key);breaks++
   }
  }
  G.h=12.01;return [tested,cuts,beats,breaks,clips]
 };
 window.slow569=()=>{
  const saved=Sound.speaking194,prev=rate;let n=0,pass=0;
  try{
   rate=1;for(const ch of [-1,0,1,3]){
    const m=ch<0?isBroadcast43():airTake100(2,ch),a=m.air100;
    m.start=0;const q={total:a?a.seconds208:m.seconds191,live:{beacon:m}};
    const list=a?a.breaks208.flatMap(b=>[b.at,b.at+b.length,q.total]):m.cut189.map(i=>m.clock192[i]*m.seconds191);
    for(const edge of list){
     q.elapsed=edge-.013;if(a)position208(m,q.elapsed/q.total);else m.at=q.elapsed/q.total;
     const slot=m.spot208?'ad'+m.spot208.at:cue43(m).beat;Sound.speaking194=(r,i)=>r===m&&i===slot;
     for(let j=0;j<65;j++)q.elapsed=spokenStep194(q,.05);
     const held=q.elapsed<edge&&edge-q.elapsed<.00011;Sound.speaking194=()=>false;
     if(held&&spokenStep194(q,.05)>=edge)pass++;n++
    }
   }
  }finally{Sound.speaking194=saved;rate=prev}return [n,pass]
 };0'''

def check(mobile):
 page,q=open_city(mobile)
 try:
  q(CUT);stats=q('audit569()');print('Timing',stats);assert stats[1]==2*stats[0] and stats[3]==126 and stats[-1]>30,stats
  a=q("run569('b0_0_0')");print('On demand',a);assert not a[-1];slow=q('slow569()');assert slow[0]==slow[1] and slow[1]>=9,slow
  for key in ["'b0_2_0'","'n0_0_0'","'a0_0_0'",'1','3']:
   r=q('G.h=12.004;run569('+key+')');print('Cut',r);assert not r[-1],r
   for i in [0,*r[1]]:
    v=q(f'[0,1,2].map(k=>pose569({i},k))')
    for j,x in enumerate(v):assert x[0]==i and x[2]==x[3]==(j==1) and not x[-1],x
  stop=q("handleKey('x');closeAll();run569('b0_0_0');let m=stream191();steer191(m,.471);let a=m.at;frame54(5);handleKey('x');let b=viewer189().progress[m.key];closeAll();let e=reload54();run569(m.key,'tv',false);[a,b,e,stream191().start,frame54(0)]");assert stop[0]<stop[1] and not stop[2] and stop[1]==stop[3] and not stop[4],stop
  print('PASS ·',mobile,'silent entrances, no cuts on speech',slow,'spot gaps, ads, paid clock, bookmarks')
 finally:page.close()

if __name__=='__main__':
 try:check(False);check(True);assert not errors,errors
 finally:browser.close();pl.stop()
