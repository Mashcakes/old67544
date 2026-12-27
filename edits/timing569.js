// Three different marks: stage entrance, first audible word, release to
// the listener. The silent handle either side is not part of the voice.
function timeCut569(m){
 const times=[0],starts=[],ends=[];
 for(let i=0;i<m.beats69;i++){
  const lines=m.edit192?m.edit192.map(a=>a[i].line):m.lines.map(a=>a[i]);
  const actor=m.actors[i%2],read=m.vault189!=null&&cast204.dubs[actor.name];
  const span=Math.max(...lines.map(line=>{
   const duration=read?.[line]?.[2];if(duration)return duration*1.031+.13;
   const text=line.replaceAll('{name}',m.actors[1-i%2].name.split(' ')[0]);
   return Math.max(1.4,.21+text.trim().split(/\s+/).length*.348+(text.match(/[,;:!?…—.]/g)||[]).length*.118+text.length*.007)
  }));
  const newSet=!i||m.cut189.includes(i),last=i===m.beats69-1||m.cut189.includes(i+1);
  const look=lines.some(line=>/[?…]$/.test(line))?.44:.295;
  const start=times[i]+(newSet?i?1.03:1.39:.064);
  starts.push(start);ends.push(start+span);
  times.push(start+span+(last?i===m.beats69-1?1.29:.93:Math.max(look,1.915-span)))
 }
 const length=m.seconds191=times.at(-1),fraction=v=>v/length;
 m.clock192=times.map(fraction);m.in569=starts.map(fraction);m.out569=ends.map(fraction)
}
function turn569(m,i){
 if(!m.in569)return true;
 return m.at>=m.in569[i]&&(m.at<m.out569[i]||Sound.speaking194(m,i))
}
