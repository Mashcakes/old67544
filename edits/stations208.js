// Select a stable rotation per network, not per tuning. Mid-break joins,
// channel surfing and returning from Guide all land on the same word.
function station208(m){
 const a=m.air100,news=m.news100;
 if(news)m.seconds191=56.8;else cut192(m);
 const n=m.beats69,stops=new Set();
 const clock=m.clock192||Array.from({length:n+1},(_,i)=>i/n);
 const deck=cast204.spots.map(([id,line,take],i)=>({id,line,take,i,rank:mix69(G.seed,a.ch,208,i)})).sort((l,r)=>l.rank-r.rank);
 const breaks=news||m.series?[.5]:[.35,.71];
 let length=m.seconds191;
 a.breaks208=breaks.map((v,j)=>{
  const options=clock.map((x,k)=>({k,score:abs(v-x)+(m.cut189?.includes(k)?-.072:0)})).filter(({k})=>k>=2&&k<=n-2&&!stops.has(k));
  const boundary=options.sort((x,y)=>x.score-y.score)[0].k;stops.add(boundary);
  const spot=deck[mod(a.slot*breaks.length+j,deck.length)],at=clock[boundary]*m.seconds191+(length-m.seconds191),span=Math.max(4.85,spot.take[4]+.98);
  length+=span;return {...spot,at,boundary,length:span,elapsed:0}
 });
 a.seconds208=length;m.remote208=realTime+4;position208(m,a.at);return m
}
function position208(m,at){
 const slot=m.air100,seconds=slot.seconds208*at,was=m.spot208;
 let body=seconds;slot.at=at;m.spot208=null;
 for(const b of slot.breaks208){
  if(seconds<b.at)break;
  if(seconds<b.at+b.length){b.elapsed=seconds-b.at;m.spot208=b;body-=b.elapsed;break}
  body-=b.length
 }
 m.at=cl(body/m.seconds191,0,1);
 if(was!==m.spot208)hudTimer=0
}
const ticks208=a=>a.breaks208.map(b=>`<em style="left:${100*b.at/a.seconds208}%;width:${100*b.length/a.seconds208}%"></em>`).join('');
const colors208=['#ffbf80','#faca83','#ffc46b','#ffad89','#bcffcc','#72ecff','#fe8ba9','#b7e480','#ffb594','#f4da88','#cbf363','#ff8069','#9af1ec','#fabe6c'];
function title208(b){
 const l=L[b.id];
 return `<aside class="tag208" style="--brand208:${colors208[b.i]}"><span>${esc(district(l.x,l.z))}</span><strong>${esc(l.n)}</strong><em>${esc(b.line)}</em></aside>`
}
function remoteWake208(e){
 const screen=$('broadcast43');if(!screen.classList.contains('air100')||e.type==='pointermove'&&e.pointerType!=='mouse')return;
 const m=isBroadcast43();if(!m?.air100)return;
 const hide=e.type==='click'&&!e.target.closest('button')&&!screen.classList.contains('cinema208');
 m.remote208=hide?0:realTime+4;screen.classList.toggle('cinema208',hide)
}
$('broadcast43').addEventListener('pointermove',remoteWake208);
$('broadcast43').addEventListener('click',remoteWake208);