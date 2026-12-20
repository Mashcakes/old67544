const voiceModes103=['Instrumental','Sung lyrics','Scat'],singers103=['Alto','Tenor','Trade lines'],parts103=['Verse 1','Verse 2','Hook 1','Hook 2','Bridge','Outro'];
function readSong103(raw,genre=0){
 const mode=int(raw?.mode,0,0,2),theme=int(raw?.theme,[2,5,0,6,4,8,3,9][genre]||0,0,11),bank=songs103[theme];
 const lines=ticks98(6,i=>{
  const text=raw?.lines?.[i],words=typeof text==='string'?text.slice(0,50).toLowerCase().split(' '):[];
  return words.length>=2&&words.length<=4&&words.every(x=>Object.hasOwn(syllables103,x))?words.join(' '):bank[i+1].toLowerCase()
 });
 return {mode,theme,lines,singer:int(raw?.singer,0,0,2),mix:int(raw?.mix,78,0,100),style:int(raw?.style,genre%4,0,3),harmony:int(raw?.harmony,1,0,2)}
}
function radioVoice103(d,index,take){
 // A consistent arrangement for each band, with room for instrumental cuts.
 const theme=[[3,2,7],[9,8,5],[0,-1,1],[10,6,-1],[4,1,0],[8,9,-1],[11,10,3],[6,-1,4]][index][take];
 if(theme<0)return;
 d.studio98.sing103=readSong103({mode:theme>9?2:1,theme,singer:[0,1,0,0,1,2,2,0][index],harmony:index===1?0:1,style:mod(take+index,4)},index)
}
let themeSong103;
function houseScore103(){
 if(!themeSong103){const d=tune49(0,1);readProject98(d);const v=d.studio98;
  v.sing103=readSong103({mode:1,theme:6,singer:2,style:2,harmony:1});v.seq=[2,0,0,1,1,3,4,0,1,1,5];v.bars=v.seq.map(()=>0);
  d.title='One More Song';d.key=1;d.bpm=98;v.lead='tine';v.chord='nylon';v.kit=2;themeSong103=d
 }
 return {score99:themeSong103,credit99:'One More Song · The Second Set cast'}
}
function vocal103(d){const v=d?.studio98,s=v?.sing103;return !!(s?.mode&&s.mix&&v.volume&&!v.solo.includes(1)&&v.seq.some(i=>i!==2&&i!==4))}
function shortVoice103(d){const s=d?.studio98?.sing103;return vocal103(d)?voiceModes103[s.mode]:'Instrumental'}
function verse103(d,{part,bar}){
 if(part===2||part===4)return -1;
 if(part===3||part===5)return part===3?4:5;
 let n=0;const seq=d.studio98.seq;for(let i=0;i<bar;i++)if(seq[i]===part)n++;
 return (part===0?0:2)+n%2
}
const meters103=[[[0,8],[0,4,8],[0,4,8,12]],[[0,6],[0,6,10],[0,3,6,10]],[[0,10],[0,4,10],[0,4,7,11]],[[2,8],[2,6,10],[1,4,8,11]]];
function phrase103(d,pos){
 const s=d.studio98?.sing103;if(!s?.mode||!s.mix||d.studio98.solo.includes(1))return null;
 const line=pos.preview103??verse103(d,pos);if(line<0)return null;
 const words=s.lines[line].split(' '),meter=meters103[s.style][words.length-2];
 let ix=words.length-1;while(ix>=0&&pos.i<meter[ix])ix--;
 const until=meter[ix+1]??16,pace=i=>15/d.bpm*(i+mod(i,2)*d.swing*.01);
 const span=ix<0?0:Math.min(1.35,(pace(until)-pace(meter[ix]))*(ix===words.length-1?.834:.956));
 return {line,words,ix,word:words[ix],strike:meter[ix]===pos.i,span,age:ix<0?0:pace(pos.i)-pace(meter[ix]),singer:s.singer===2?line%2:s.singer,hook:pos.part===1}
}
// Same syllable timing in a TV take, an accelerated live set, a muted game
// and the DAW. Follow the currently audible beat rather than the look-ahead.
function measure103(d,time=0,live=null){
 const v=d?.studio98;if(!v)return {pulse:time*(d?.bpm||102)*TAU/60,vocal:false,amount:0};
 const clock=live||Sound.band103(d);let pos=clock?.pos,age=clock?.age,beat;
 if(!pos){beat=time*d.bpm/15;let tick=Math.floor(beat/2)*2;if(beat-tick>=1+d.swing*.01)tick++;
  pos=position98(d,tick);age=(beat-tick-(tick%2)*d.swing*.01)*15/d.bpm
 }
 // The performer's sway runs across bar boundaries, even in a looping clip.
 const pulse=(beat??(clock.tick+mod(pos.i,2)*d.swing*.01+age*d.bpm/15))*PI*.5;
 const words=phrase103(d,pos),u=words?.ix>=0?(age+words.age)/words.span:2;
 const amount=u>=0&&u<1?Math.min(1,u*7,(1-u)*5)*(.644+.19*sin(u*PI)+.164*sin(u*TAU*2)):0;
 return {pulse,vocal:vocal103(d),amount,words,pos,u}
}