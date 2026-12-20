// The ball stays live until the return. Between pitches the catcher and
// fielders reset; runners stay on their bags until the next live contact.
function diamondPose63(v,rec,t){
 const {label,batter,base}=rec,hit=['','Single','Double','Triple','Home run'].indexOf(label),walk=label==='Walk',ground=label==='Ground out',fly=label==='Fly out',foul=label==='Foul ball',dead=!ground&&!fly&&hit<=0;
 const hitSide=(rec.bat%2?-1:1)*v.wide,landing={x:hitSide*(fly?16:ground?8:hit===1?11:19),z:fly?-20:ground?-5:hit===1?-10:hit===4?-43:-26},teams=[[],[]],attack=teams[v.side],defense=teams[1-v.side];
 const bags=[[-.86,13],[13,0],[0,-13],[-13,0],[0,13]];
 for(let i=0;i<9;i++){
  const j=i===batter?0:base.includes(i)?base.indexOf(i)+1:-1;
  if(j<0){attack.push(point63('diamonds',(v.side?-1:1)*22.2,6.3+i*1.23,.055,0,hit>0&&t>.69?'wave':'',v.side?PI/2:-PI/2));continue}
  const forced=walk&&(!j||base.slice(0,j).every(x=>x!=null));
  const advance=Math.min(4-j,hit>0?hit:forced||ground&&!j?1:0),at=j+advance*portion(t,.423,.961),i0=Math.floor(at),a=bags[i0],b=bags[Math.min(4,i0+1)],k=at-i0;
  const running=advance&&t>.423&&t<.961,move=!j&&!rec.take&&t>.314&&t<.488;
  const player=point63('diamonds',mix(a[0],b[0],k),mix(a[1],b[1],k),.062,running?(walk?.54:.97):0,move?'reach':'',running?Math.atan2(b[0]-a[0],a[1]-b[1]):j?null:1.38);
  player.atPlate=!j;attack.push(player)
 }
 const field=[[0,0],[12.2,.78],[3,-11.85],[-12.11,-.74],[-6.78,-7.6],[0,14.33],[-16,-18],[0,-25],[16,-18]],fielder=ground?(hitSide>0?2:4):hitSide>0?8:6;
 field.forEach(([x,z],i)=>{
  const go=i===fielder&&!dead?portion(t,.415,.77):0,wind=sin(PI*portion(t,.076,.275));
  if(!i)z+=.55*wind;
  if(i===1&&ground){x+=.65*portion(t,.48,.72);z-=.48*portion(t,.48,.72)}
  defense.push(point63('diamonds',mix(x,landing.x,go),mix(z,Math.max(-29,landing.z),go),.064,go>0&&go<1?.91:0,!i&&wind>.12||go>.86||i===5?'reach':'',i===0?PI:i===5?0:null))
 });
 const pitch={x:0,y:1.51,z:defense[0].fz+.45},plate={x:label==='Ball'||walk?hitSide*.53:0,y:1.12,z:13};
 let ball=pass63(pitch,plate,portion(t,.179,.405),.15);
 if(t>.405){
  const end=foul?{x:hitSide*7.84,y:.18,z:17.76}:dead?{x:plate.x,y:1.095,z:13.98}:{...landing,y:fly?1.56:hit===4?5:.29};
  ball=pass63(plate,end,portion(t,.405,foul?.676:dead?.461:ground?.679:.771),foul?3.4:dead?.04:ground?.28:hit===4?9.5:fly?7.74:3.64);
  if(ground&&t>.69)ball=pass63(end,{x:12.86,z:.27,y:1.25},portion(t,.69,.85),.9);
  if(t>.856)ball=pass63(ball,pitch,portion(t,.856,1),1.26)
 }
 return {teams,ball:worldField('diamonds',ball.x,ball.z,ball.y)}
}
function diamond63(s){
 const cur=diamondPose63(s.play,s.pitch,s.beat),last=s.box.plays[s.index-1];
 if(s.switching<1&&last){
  const old=diamondPose63(last,last.pitches.at(-1),1);
  return moveTeam63(cur,old,easeBody(s.switching),'diamonds',1.12)
 }
 if(s.pitchProgress<.334&&s.pitchNo){
  const prev=diamondPose63(s.play,s.play.pitches[s.pitchNo-1],1),a=s.pitch.batter,batter=cur.teams[s.play.side][a];
  const next=moveTeam63(cur,prev,easeBody(portion(s.pitchProgress,0,.325)),'diamonds');
  if(s.pitchProgress>.27)next.teams[s.play.side][a].atPlate=batter.atPlate;
  return next
 }
 return cur
}