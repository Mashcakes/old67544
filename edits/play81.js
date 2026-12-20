while(next<T+.07){
 const i=beat%16,order=orders81[d.form81],bar=Math.floor(beat/16)%order.length,part=order[bar],sec=15/d.bpm;
 const at=Math.max(0,next-T),rows=d.sections[part],pit=rows[0][i],bass=rows[1][i],human=d.feel81;
 const dynamics=human?1+sin(beat*37.82)*.061+(i%4===0?.064:i%2?-.071:0):1;
 const gain=(k,v)=>v*bus.volume*.0001*d.levels[k]*dynamics*duck81;
 const play=(v,reg,dur,voice,level,delay=0)=>string81(frequency49(v,d)*reg,dur,voice,level,at+delay);
 if(pit>=0)play(pit,1,sec*(rows[0][i+1]===-1?3.32:2.21),d.voice,gain(0,.137));
 if(bass>=0){
  play(bass,.25,sec*4.2,bassTone81[d.bass81],gain(1,.159));
  if(!(i%4))for(const h of [0,2,4])play((bass+h)%7,.5*(bass+h>6?2:1),sec*5.76,'sine',gain(1,.026),h*.005)
 }
 const fill=human&&bar===order.length-1&&i>11;
 for(let k=2;k<=4;k++){
  const value=rows[k][i],extra=!value&&fill&&(k===3&&i%2||k===4&&i===14);
  if(value||extra)drum81(k,d.kit81,at+(k===3&&human?.009:0),gain(k,[0,0,.216,.124,.071][k])*(extra?.48:value===2?1.42:1),i===14||i===6&&part===1)
 }
 liveStep=i;livePart=part;beat++;next+=sec*(1+(i%2?-1:1)*d.swing*.01)
}