// Numbers 0,1 retain their original verse / hook and melody / bass IDs.
const tracks98=['Lead','Bass','Kick','Snare','Hats','Chords','Counter','Perc'],hues98=['#ac9bff','#73b9ff','#ff8767','#ffba66','#efde87','#69dfba','#e694d5','#83d7eb'];
const clips98=['Verse','Hook','Intro','Bridge','Break','Outro'],kitList98=['Studio oak','Sub 808','Brush jazz','Warehouse','Cassette funk','Island hand drums','Dusted breaks','Chrome trap'];
const voices98={...{'felt':'Felt piano','tine':'Electric keys','nylon':'Nylon guitar','organ':'Drawbar organ','bell':'Glass mallet','pluck':'Picked strings','sine':'Warm keys','triangle':'Soft synth','sawtooth':'Fuzz guitar','square':'Arcade'},bow:'String ensemble',horn:'Soft brass',reed:'Reed flute',marimba:'Marimba',velvet:'Tape pad',pulse:'Pulse synth'};
const basses98=['Round sub','Picked bass','Upright','FM bass','Reese','Muted analog'];
const group98=[0,6,5,1,2,3,4,7],pitched98=k=>k===0||k===1||k===5||k===6;
const ticks98=(size,cb)=>Array.from({length:size},(_,i)=>cb(i));
const off98=k=>pitched98(k)?-1:0,hit98=(k,v)=>v!==off98(k),style98=d=>fm49[d.genre][2];
const tickLength98=(d,i)=>15/d.bpm*(1+(i%2?-1:1)*d.swing*.01);
const ident98=(part,k,i)=>part*128+k*16+i;
function readProject98(d,data=d){
 const u=data.studio98||{},map=(n,lo,hi,fallback)=>ticks98(8,k=>int(u[n]?.[k],fallback[k]??0,lo,hi));
 const seq=arr(u.seq).slice(0,32).map(n=>int(n,0,0,5)),legacy=orders81[d.form81];
 const edits={};for(const [j,pair] of Object.entries(u.edits||{}))if(/^\d{1,3}$/.test(j)&&+j<768)edits[j]=[int(pair?.[0],95,10,127),int(pair?.[1],1,1,8)];
 const use=seq.length?seq:legacy.slice();
 const v={seq:use,bars:use.map((_,i)=>int(u.bars?.[i],0,0,255)),edits,volume:int(u.volume,82,0,110),swingFX:int(u.swingFX,19,0,78),room:int(u.room,26,0,85),kit:int(u.kit,d.kit81,0,7),bass:int(u.bass,d.bass81,0,5),lead:own(voices98,u.lead)?u.lead:d.voice,chord:own(voices98,u.chord)?u.chord:'tine',counter:own(voices98,u.counter)?u.counter:'bow',pan:map('pan',-100,100,[0,0,0,5,18,-22,28,-31]),filter:map('filter',4,100,[94,68,91,85,89,78,70,84]),oct:map('oct',-2,2,[]),send:map('send',0,100,[28,0,0,8,4,24,47,11]),mute:map('mute',0,1,[]),solo:map('solo',0,1,[]),auto:int(u.auto,0),human:int(u.human,d.feel81?38:0,0,100)};
 const sections=ticks98(6,b=>ticks98(8,k=>ticks98(16,i=>{
  let prior=d.sections[b]?.[k]?.[i]??off98(k);
  if(!data.studio98){
   const source=d.sections[b%2];if(k===5&&i%8===0)prior=Math.max(0,source[1][i]);
   if(b>1&&k<5&&((b===2&&[1,4].includes(k))||(b===3&&k!==0)||(b===4&&k>1)||(b===5&&k%2===0&&i<9)))prior=source[k][i];
   if(k===6&&b===1&&i%4===2)prior=[4,5,7,2][i>>2];if(k===7&&b===1&&[3,7,13].includes(i))prior=1
  }
  return int(data.sections?.[b]?.[k]?.[i],prior,off98(k),pitched98(k)?14:2)
 })));
 d.levels=ticks98(8,k=>int(data.levels?.[k],d.levels[k]??[54,49,41][k-5],0,100));d.sections=sections;d.studio98=v;return d
}
function position98(d,beat,o){const v=d.studio98,bar=o?.loop?o.bar:mod(Math.floor(beat/16),v.seq.length);return {i:mod(beat,16),bar,part:o?.loop?o.part:v.seq[bar],soloClip:!!o?.loop}}
function audible98(d,k,bar){const v=d.studio98;return !!d.levels[k]&&!v.mute[k]&&(!v.solo.includes(1)||v.solo[k])&&!(v.bars[bar]&(1<<k))}
function tone98(d,n){const s=mod(n,7);return modes49[d.minor][s]+12*Math.floor(n/7)}
function midi98(d,n,k){return 60+(d.key>6?d.key-12:d.key)+tone98(d,n)+12*(d.studio98.oct[k]-(k===1?2:k===5?1:0))}
function pitch98(d,n,k){return 440*2**((midi98(d,n,k)-69)/12)}
function keyLabel98(d,n,k){const midi=midi98(d,n,k);return keys49[mod(midi,12)]+(Math.floor(midi/12)-1)}
const groove98=[
 ['1000001010100010','0000100000001000','1010101010101010'],['1001000100100001','0000100000001000','1110111011101111'],['1000001000101000','0000100000010010','1011011010110110'],['1000100010001000','0000100000001000','0010001000100010'],['1000001000100100','0000100000001001','1010101010101010'],['1000001010000110','0000100000001000','1010101010101110'],['1001001010010010','0000100100001001','1010110010101101'],['1000001000010010','0000100000001000','1011010010110100']
];
function compose98(d,seed,mode,part=0,density=55){
 const v=d.studio98,r=rng(seed>>>0);r();r();
 const roots=pickSeed(r,[[0,5,3,4],[0,3,4,3],[5,3,0,4],[0,2,5,4],[1,4,0,5]]),motif=pickSeed(r,[[0,2,4,2],[0,4,5,0],[4,3,2,0],[0,2,1,4],[5,4,2,1]]);
 const full=mode==='song',parts=full?[0,1,2,3,4,5]:[part],groove=groove98[d.genre];
 if(full){
  const ref=tune49(d.genre,mod(seed,3));v.edits={};d.bpm=cl(ref.bpm+int(r(-8,9),0,-8,8),62,166);d.swing=ref.swing;d.minor=ref.minor;d.key=int(r(0,11));
  v.seq=pickSeed(r,[[2,0,0,1,0,3,1,5],[2,0,3,1,4,0,1,1,5],[2,0,0,1,1,3,4,0,1,5],[2,0,1,0,1,3,1,1,5]]).slice();v.bars=v.seq.map(()=>0);v.bars[1]=1<<6;
  v.kit=pickSeed(r,[[0,4,6],[1,7,6],[2,6,1],[3,7,1],[0,4,2],[0,6,4],[5,0,3],[2,4,6]][d.genre]);
  v.lead=pickSeed(r,[ref.voice,ref.voice,'marimba','reed','felt','pulse']);v.chord=pickSeed(r,['tine','velvet','bow','nylon','organ']);v.counter=pickSeed(r,['reed','marimba','bell','horn']);v.bass=pickSeed(r,[ref.bass81,ref.bass81,4,5]);d.voice=ref.voice;
  v.mute.fill(0);v.solo.fill(0);v.auto++
 }
 for(const b of parts){
  const rows=d.sections[b],hook=b===1,thin=full&&[2,5].includes(b),drop=full&&b===4;
  for(let i=0;i<16;i++){
   const j=i>>2,u=i%4,root=roots[mod(j+(b===3?2:0),4)],prob=cl(density*.008+(hook?.19:0)-(thin?.15:0),.04,.98);
   if(full||mode==='riff'){
    const dest=(motif[mod(u+(b===3?2:0),4)]+root+(hook&&j===2?3:0))%7;
    rows[0][i]=drop||thin&&i>8||u&&r()>prob?-1:(hook&&i===15?7:dest+(hook&&dest<3?7:0));
    rows[1][i]=thin&&b===5?-1:!u?root:u===3&&r()<prob?(root+4)%7:-1;
    rows[5][i]=!u&&!drop?root:-1;
    rows[6][i]=!drop&&(u===2||u===3&&hook)&&r()<prob?(root+2)%7+(r()>.7?7:0):-1;
    for(const k of [0,1,5,6])delete v.edits[ident98(b,k,i)]
   }
   if(full||mode==='drums')for(const k of [2,3,4,7]){
    const strong=k===7?i%4===3&&r()<prob:groove[k-2][i]==='1';
    const hit=strong?(k===2&&!i||k===3&&!u||r()<.13?2:1):u&&r()<prob*(k===2?.19:k===7?.14:k===4?.29:.081)?1:0;
    rows[k][i]=thin&&(i>10||k===3||k===7)?0:hit;delete v.edits[ident98(b,k,i)]
   }
  }
 }
 return d
}
function radioTune98(index,take,slot){
 const d=tune49(index,take),seed=G.seed+Math.imul(77951,index*3+take)+Math.floor(slot/336)*97;
 readProject98(d);compose98(d,seed,'drums',1,63);compose98(d,seed+17,'riff',3,42);const v=d.studio98;
 v.kit=mod(seed,3)===2?[4,7,6,3,4,0,5,2][index]:d.kit81;v.seq=[2,0,0,1,1,3,4,1,1,5];v.bars=[0,1<<6,0,0,0,1<<4,0,0,0,0];return d
}