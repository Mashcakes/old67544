// Palmera signal puzzles. Success is only a short-lived permission to visit
// the original interaction. No code, sequence or technique maps to hardware.
function tier722(c){
 if([8,11,18].includes(c.type))return 3;
 if(CAR[c.type].used)return year671(c)<1995?0:1;
 if(motorCycle(c)||[0,1,3,7,9,17].includes(c.type))return 1;
 return electric(c)||[10,13,14,30,34,35,45].includes(c.type)?3:2
}
const tracked722=c=>tier722(c)===3||tier722(c)===2&&mod(c.id+G.seed,4)===0;
const known722=c=>'seen722_'+p.id+'_'+c.type;
const studied722=c=>c.own||G.cool[known722(c)]>0;
const names722=['Analog','Pulse','Twin signal','Prism'];
const tokens722=['star','sun','bolt','heart'];
function signal722(tier,seed,charge=0){
 const r=rng((seed+7439)*41);r();const count=[2,3,3,4][tier],beats=[];
 for(let i=0;i<count;i++)beats.push(i%2?r(.21,.47):r(.54,.79));
 return {tier,beats,timing:[1790,1610,1510,1380][tier]+charge*32,radius:[.151,.129,.113,.092][tier]+charge*.004,memory:Array.from({length:tier<2?0:tier+1},()=>Math.floor(r(0,4)))}
}
function model722(c,cargo=false){
 const tier=Math.max(0,tier722(c)-(cargo?1:0)),base=signal722(tier,c.type*257+c.id+G.seed,Math.min(8,Math.max(p.skills.mechanic,p.skills.logic)));
 base.model=c;base.cargo=cargo;return base
}
function accessLink722(c,run,cargo=false){
 const tier=tier722(c),studied=studied722(c),trial=model722(c,cargo),ready=studied||tier<2;
 const label=cargo?'Storage only':'One drive only';
 const clue=studied?names722[tier]+' · '+(tracked722(c)?'Position alert fitted':'No position alert'):'Unfamiliar security';
 const study=()=>{
  if(!G.cars.includes(c)||!(cargo?local713(c):range700(c)))return back();
  G.cool[known722(c)]=1;saveTimer=39;redraw(true)
 };
 return `<div class="scan722"><span>${ic('key',17)} ${clue}</span>${studied?'':btn('Observe',study,'small')}</div>`+tile('bolt','Attempt bypass',ready?trial.beats.length+' pulses'+(trial.memory.length?' + memory check':'')+' · '+label:'Observe this model first.',run,c.own?'':tag('Illegal','bad'),!ready||p.armed||p.down)+(p.armed?'<p>Holster first.</p>':'')
}
function start722(c){
 if(!range700(c)||p.armed||!studied722(c)&&tier722(c)>=2)return;
 challenge722({c,person:p,n:0,miss:0},model722(c))
}
function challenge722(o,signal){
 if(signal){
  o.signal=signal;
  if(signal.memory.length){o.phase='show';o.progress=0}
 }
 show('pulse700',o)
}
function period722(o){return calm95.matches?2550:o.signal?Math.max(1120,o.signal.timing-o.n*86):1570-o.n*165}
const tolerance722=o=>calm95.matches?.155:o.signal?.radius||.126;
const beats722=o=>o.signal?.beats||beat700;
function step722(o){
 if(o.phase==='show')return;
 if(o.phase==='recall'){
  if(o.hit===o.signal.memory[o.progress]){o.progress++;o.note='Matched';Sound.play('select')}
  else{o.miss++;o.progress=0;o.note='Not a match';o.phase='show';Sound.play('move')}
  delete o.hit;
  if(o.miss>=2)return false;
  if(o.progress===o.signal.memory.length){o.phase='';o.note='Sequence complete'}
  redraw(true);return
 }
 const beats=beats722(o),good=abs(position700(o)-beats[o.n])<=tolerance722(o);
 if(good)o.n++;else o.miss++;
 o.note=good?'Good timing':'Missed the pulse';Sound.play(good?'select':'move');
 if(o.n<beats.length&&o.miss<2){redraw(true);return}
 return o.n===beats.length
}
function screen722(o){
 const title=o.test713?esc(o.title713):esc(CAR[o.c.type].n)+(o.c.own?' · Locked':' · Illegal');
 const beats=beats722(o),target=100*beats[o.n],width=200*tolerance722(o),test=o.phase,stop=btn('Stop',closeAll);
 let body,control='';
 if(test){
  const watch=test==='show';
  const status=o.signal.memory.map((n,i)=>`<i class="${i<o.progress?'done':i===o.progress?'current':''}">${watch||i<o.progress?ic(tokens722[n],20):i+1}</i>`).join('');
  body=`<div>${status}</div><p>${watch?'Remember these symbols, left to right.':'Repeat the sequence.'}</p>`;
  if(watch)control=btn('Ready',()=>{o.phase='recall';redraw()},'primary grow');
  else body+=`<nav class="tokens722">${tokens722.map((k,i)=>btn(k[0].toUpperCase()+k.slice(1),()=>{o.hit=i;pulse700(o)},'small',false,k)).join('')}</nav>`
 }else{
  body=`<div>${beats.map((_,n)=>`<i class="${n<o.n?'done':n===o.n?'current':''}">${n<o.n?ic('check',17):n+1}</i>`).join('')}</div><p>Tap on the beat when the marker is in the green zone.</p><section><i style="left:${target-width/2}%;width:${width}%"></i><b id="signal700"></b></section>`;
  control=btn('Tap on the beat',()=>pulse700(o),'primary grow',false,'bolt')
 }
 return panel('Bypass',title,`<div class="dial700">${body}<small>${o.note||'Match the pattern'} · ${2-o.miss} ${o.miss?'try':'tries'} left</small></div>`,stop+control,'narrow','key')
}
