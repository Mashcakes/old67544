// A short, original house/swing pattern on the room clock. Never compete
// with a booked performance, a recording or the player's own music.
let last759=-1;
function floorMusic759(){
 const l=L[p.lot];if(l?.template!=='club'||rate!==1||dialogue||!music49().volume||!liveFloor382(l))return;
 const swing=l.id==='lyric',b=count759(),k=Math.floor(b),tick=k*2+Number(mod(b,1)>=(swing?.63:.5));
 if(last759===tick)return;last759=tick;
 const v=cl(music49().volume*.01,0,1)*(p.q[0]?.floor759?.74:.32);
 const chord=Math.floor(mod(k,16)/4),root=(swing?[73.42,98,65.41,82.41]:[55,43.65,65.41,49])[chord];
 if(tick%2===0){
  note(swing?104:152,43,.23,'sine',.19*v);
  note(root*(k%4===2?1.5:1),root*(k%4===2?1.5:1),.34,'triangle',.116*v);
  if(k%2)noise(.148,.13*v,1720)
 }else{
  noise(.084,.076*v,6480);
  const f=root*(swing?2:4)*[1,1.5,2,1.25,1.5,1.125,1.5,1][mod(k,8)];
  note(f,f,.26,'triangle',.054*v);note(f*1.5,f*1.5,.19,'sine',.036*v)
 }
}
