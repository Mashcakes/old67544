// 608 · The production truck chooses the picture. A viewer has a volume
// control and a power button, not a camera. After a play worth seeing again
// the feed shows it from another mount while the teams reset, and returns
// to the live picture before anything new can happen.
function notable608(v){
 if(!v)return false;if(v.points||v.pick||v.td)return true;if(v.kick)return v.kick==='field';
 return !!v.complete||!!v.loss||abs((v.to??v.at??0)-(v.at??0))>=7
}
function tape608(m,s){
 m.tape608=null;m.iso608=null;
 if(!onAir568(m)||calm95.matches||!s||!m.playing&&s.frac>=.9999)return s;
 const {play:v,at,index,box,f}=s,sec=seconds63(f),cut=(from,since,rate,tag)=>{m.tape608=tag;return phaseAt(f,cl((from+since*rate)/sec,0,s.frac))};
 if(v.snap75!=null){
  const last=box.plays[index-1],len=7.4,rate=.62,lead=1.5;
  if(last&&notable608(last)&&at>1.3&&at<1.3+len&&v.snap75>1.3+len+3){
   const key=last.kick?last.snap75-.6:last.snap75+(last.style?Math.max(.1,(last.release75||1)-1.1):.1);
   return cut(last.from63+key,at-1.3,rate,'grid'+last.i)
  }
  if(!v.kick&&v.snap75>9&&at>(last&&notable608(last)?9.4:1.6)&&at<v.snap75-3.6)m.iso608='huddle';
  return s
 }
 if(s.pitch){
  // The contact is shown again once the ball is dead, from the third-base side.
  let n=0;while(n<v.pitches.length-1&&v.pitches[n+1].from75<=at)n++;
  const now=v.pitches[n],next=v.pitches[n+1],hit=['Single','Double','Triple','Home run','Fly out','Ground out'].includes(now.label);
  if(!hit||!next)return s;
  const contact=now.from75+clock566(now).contact,len=5.2,start=next.from75-len-1.1;
  return at>start&&at<start+len&&start>contact+2.8?cut(v.from63+contact-1,at-start,.72,'bat'+index+':'+n):s
 }
 // Hockey and soccer: the goal again before the restart. Basketball inbounds
 // too quickly, and real crews stay live there.
 const last=box.plays[index-1],drive=(v.moves75?.[0]?.release||0)*v.drive75/.755;
 if(f.id!=='court'&&last?.points&&drive>3.1&&at>.25&&at<Math.min(3.9,drive-.5))return cut(last.from63+(last.fire75||last.drive75)-1.5,at-.25,.8,'goal'+last.i);
 return s
}
function mount608(m,s,ball,fixed){
 const {play:v,f:{id}}=s,l=L[id],o=worldField(id,0,0),high=Math.max(ball.y-1.85,0);
 if(id==='diamonds')return fixed('tape'+m.tape608,{x:o.x+15.5,y:4.6,z:o.z+13.5},{x:mix(o.x,ball.x,.9),z:mix(o.z+3,ball.z,.9),y:1.05+.7*high},3.5,9.5);
 if(v.snap75!=null){
  const z=l.z+v.dir*((v.at??50)-(id==='stadium'?50:40))*(id==='stadium'?.7:.834);
  return fixed('tape'+m.tape608,{x:l.x-3.2,y:8.6,z:abs(z-v.dir*19-l.z)>31?z+v.dir*19:z-v.dir*19},{x:mix(l.x,ball.x,.85),z:ball.z+v.dir*1.4,y:1.3+.6*high},3.3,8.6)
 }
 return fixed('tape'+m.tape608,{x:l.x+v.dir*(id==='pitch'?33:23.9),y:id==='pitch'?7.4:7.1,z:l.z+(id==='pitch'?11:10.4)},{x:ball.x,z:mix(l.z,ball.z,.9),y:1.1+.5*high},3.05,9)
}
