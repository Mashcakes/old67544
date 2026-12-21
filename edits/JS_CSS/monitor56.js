// The queue batches city time, but the scrubber advances every frame. Flush
// just the outstanding time on save or exit, never the rest of the program.
function settleTime56(q){
 const m=q.live.beacon,start=m.start||0;
 const elapsed=q.duration*(m.at-start)/(1-start),part=elapsed-(q.live.passed||0);
 if(part>1e-7){q.live.passed=elapsed;advance(part)}
}
function stopScreen56(){
 settleTime56(p.q.shift());
 hudTimer=0;saveTimer=38;broadcastHUD43()
}
function screenKey43(k){
 const m=isBroadcast43();if(!m||['escape','1','2','3','4','t'].includes(k))return false;
 if(k==='x'){
  if(m.filming)leaveSet56(m);
  else {stopScreen56();if(!G.over&&!p.ward&&!G.heat)show('program43',{key:m.key,device:m.device})}
  return true
 }
 if(k===' '){if(m.filming&&!p.q[0].elapsed)p.q[0].elapsed=.00001;skipStep();return true}
 if(k==='v'||k==='c')m.angle=!m.angle;
 if(m.filming){if(m.waiting&&(k==='e'||k==='r'))direct56(m,k==='r'?1:0)}
 else if(k==='e')web43().subtitles=!web43().subtitles;
 else if(k==='r'&&m.at<2/3){m.alternate=!m.alternate;web43().endings[m.key]=m.alternate}
 hudTimer=0;return true
}
function cue43(m,beat=Math.min(5,Math.floor(m.at*6)),pick){
 const i=beat%2,index=Math.floor(beat/2),side=sides56[m.id][index];
 const n=pick??(index===2?Number(m.alternate):m.picks?.[index]||0),act=index===2?2+n:index;
 const text=!i&&n&&side[2]?side[2]:m.d[7][act][i];
 const other=m.actors[1-i].name.split(' ')[0];
 const line=text.replace('{place}',m.place).replace('{hour}',(8+m.ep)+':15').replace('{name}',()=>other);
 return {i,act,index,beat,line,tag:side[n],emotion:side[3+n],bold:!!n}
}
function lines56(m,c){
 const choices=['e','r'].map((k,n)=>{
  const t=cue43(m,c.beat,n);
  return `<button data-key="${k}"><kbd>${keyHint(k)}</kbd><span><b>${t.tag}</b>${esc(t.line)}</span></button>`
 }).join('');
 return `<div class="cue56"><span>${c.index===2?'Choose your ending':'Choose your line'}</span><div>${choices}</div></div>`
}
function broadcastHUD43(){
 const el=$('broadcast43'),m=isBroadcast43();$('hud').classList.toggle('screening43',!!m);
 if(!m){el.hidden=true;el.last='';el.className='';return}
 const c=cue43(m),cc=web43().subtitles,record=!!m.filming,canChoose=m.at<2/3;
 const hash=[m.key,c.beat,m.alternate,m.angle,cc,record,m.waiting,canChoose,m.picks?.join(''),...['e','r','v',' ','x'].map(boundTo)].join('/');
 el.hidden=false;
 if(el.last!==hash){
  el.last=hash;el.className=record?'shoot56':'watch56';
  const button=(k,t)=>`<button data-key="${k}"><kbd>${keyHint(k)}</kbd>${t}</button>`;
  const line=m.waiting?lines56(m,c):record||cc?`<div class="subtitle43"><b>${esc(m.actors[c.i].name.split(' ')[0])}</b> ${esc(c.line)}</div>`:'';
  const head=record?`<b class="rec56">REC</b><span>${esc(m.title)}</span><small>Scene ${c.index+1} of 3</small>`:`<b>beacon ▶</b><span>${esc(m.title)}</span>`;
  const controls=(record?'':button('e',cc?'CC on':'CC off'))+button('v',m.angle?'Wide':'Close-up')+(!record&&canChoose?button('r','Ending '+(m.alternate?'B':'A')):'')+button(' ',record?'Simulate':'Finish')+button('x','Leave');
  el.innerHTML=`<div class="storyhead43">${head}<time></time><button class="pause56" data-key="escape" aria-label="Pause">Ⅱ</button></div><div class="storybar43"><div class="line56" aria-live="polite">${line}</div><div class="timeline43"><i></i></div><div>${controls}</div></div>`
 }
 const length=record?60:m.minutes;
 el.querySelector('time').textContent=Math.floor(m.at*length)+' / '+length+' min';
 el.querySelector('.timeline43 i').style.width=m.at*100+'%'
}