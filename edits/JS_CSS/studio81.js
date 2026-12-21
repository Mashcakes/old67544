const bassTone81=['round','pick','wood'],orders81=[[0,0,1,1],[0,1,0,1],[0,0,0,1,0,1,1,1],[1,1,0,1]];
function newPhrase81(o,d,drums){
 o.last81=clone(d);const index=o.part||0,pattern=d.sections[index],r=rng((G.seed+Math.imul(G.day+1,10007)+d.genre*8381+(o.spin81=(o.spin81||0)+1)*49157+index*3633)>>>0);r();
 if(drums){
  const hits=pickSeed(r,[['x...o..o..o...o.','....x.......x..o','x.o.x.o.o.o.x.o.'],['x..o..o.x..o..o.','....x..o....x...','o..ox.o.oo.ox.o.'],['x...x...x...x...','....x.......x...','..x...xo..x...xo'],['x....o..x.o...o.','....o.....o.x..o','x.oox.oox.o.xo.o']]);
  for(let k=0;k<3;k++)pattern[k+2]=Array.from(hits[k],v=>v==='x'?2:v==='o'?1:0);
  if(d.kit81===2)d.swing=17
 }else{
  const roots=pickSeed(r,[[0,5,3,4],[0,2,5,3],[5,4,3,0],[0,3,2,4],[0,4,5,3]]),riff=pickSeed(r,[[0,-1,2,4],[4,2,-1,0],[0,4,-1,2],[2,-1,4,-1]]);
  for(let i=0;i<16;i++){
   const root=roots[i>>2],v=riff[i%4];pattern[0][i]=i===15?(index?7:0):v<0||i%4&&r()<.14?-1:(v+root+(index&&i%4===3?2:0))%7;
   pattern[1][i]=i%4===0?root:i%4===3&&r()>.45?(root+4)%7:-1
  }
 }
 saveTimer=38;redraw(true)
}
function arrange81(o,a,d,genre,on,set){
 const view=o.mixer81||'beat';
 let html=tabs({beat:'Sequence',tone:'Instruments',levels:'Mixer'},view,t=>{o.mixer81=t;redraw(true)});
 if(view==='beat'){
  html+=pattern49(o,d)+`<div class="wave-row49 tools81">${btn('New riff',()=>newPhrase81(o,d,false),'small grow')}${btn('New groove',()=>newPhrase81(o,d,true),'small grow')}${btn('Undo',()=>{Object.assign(d,o.last81);delete o.last81;redraw(true)},'small grow',!o.last81)}</div><p class="next49">Cycle pitches and rests. Drums: hit ●, accent ◆, rest ·. Tap a row to mute it.</p>`;
 }else if(view==='tone'){
  html+=`<div class="cols keep">${select('Lead',d.voice,sounds49,v=>{set('voice',v);Sound.preview81(d,0,2)})}${select('Bass',d.bass81,['Sub','Finger bass','Upright'],v=>{set('bass81',+v);Sound.preview81(d,1,2)})}${select('Kit',d.kit81,['Live room','Deep 808','Brushes','Club claps'],v=>{set('kit81',+v);Sound.preview81(d,3,1)})}${select('Style',d.genre,genre,v=>set('genre',+v))}${select('Key',d.key,keys49,v=>set('key',+v))}${select('Scale',d.minor,['Major','Minor'],v=>set('minor',+v))}</div>`;
  html+=select('Arrangement',d.form81,['Double verse · double hook','Verse · hook · repeat','Long verse · final chorus','Double hook · verse · hook'],v=>set('form81',+v));
  html+=btn('Load '+genre[d.genre]+' backing',()=>confirmBox('Load backing beat?','Replace this draft’s sequence and instruments. Keep the title and masters.',()=>{o.last81=clone(d);Object.assign(d,tune49(d.genre,mod(a.sessions+d.genre,3)),{title:d.title});back()},'Load'),'fill small');
 }else{
  html+='<div class="mix81">'+voices49.map((n,k)=>range(n,d.levels[k],0,100,1,v=>{d.levels[k]=v;saveTimer=38})).join('')+'</div>'+toggle('Natural accents & drum fills',!!d.feel81,v=>set('feel81',Number(v)))
 }
 html+=`<div class="wave-row49">${btn(on?'Stop':'Play mix',()=>{if(on)Sound.listen(0);else Sound.mix();redraw(true)},'primary grow',false,on?'pause':'music')}${view==='beat'?btn('Copy to '+(o.part?'verse':'hook'),()=>{o.last81=clone(d);d.sections[o.part?0:1]=clone(d.sections[o.part||0]);redraw(true)},'small grow')+btn('Clear',()=>confirmBox('Clear this part?','The other section and recordings stay intact.',()=>{o.last81=clone(d);d.sections[o.part||0].forEach((r,k)=>r.fill(k<2?-1:0));back()},'Clear'),'small'):''}</div>`;
 html+=`<div class="cols keep tempo81">${range('Tempo · BPM',d.bpm,62,166,1,v=>{d.bpm=v;saveTimer=38})}${range('Swing %',d.swing,0,35,1,v=>{d.swing=v;saveTimer=38})}</div>`;
 if(opt.muted)html+=btn('Unmute audio',()=>{opt.muted=false;Sound.init();Sound.volume();putSettings();redraw(true)},'small fill');return html
}