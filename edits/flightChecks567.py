"""Measure the visible ball, not the caption or possession flag."""
from cleatChecks565 import open_city,pl,browser,errors,TV565

CHECK='''window.sample567=(id,league,hz)=>{
 const f=league?dayFixture(id):createPersonalGame(id,'practice'),box=boxScore(f),sec=seconds63(f);
 let peak=0,hover=0,air=0,bad=0,seam=0,high=0,seen=0,low=30,last=null,stops=0;
 const pt=t=>sportFrame(phaseAt(f,t/sec)).ball,measure=(a,b)=>Math.hypot(dist(a,b),a.y-b.y);
 for(let v of box.plays){
  let start=v.from63;pt(start+.001);let times=[start,v.to63];
  if(v.moves75){
   times.push(start+v.result75,start+v.fire75,start+v.drive75,start+v.result75+(id==='court'?v.points?1.155:.828:id==='icePark'?1.19:1.35));
   for(let q of v.moves75)times.push(start+q.release*v.drive75/.755,start+q.end*v.drive75/.755)
  }else times.push(start+v.snap75,start+v.snap75+v.release75,start+v.snap75+v.release75+hang567(v));
  for(let t of times)seam=Math.max(seam,measure(pt(t-1e-6),pt(t+1e-6)));
  last=null;
  for(let dt=0;dt<v.to63-v.from63;dt+=1/hz){
   let s=phaseAt(f,(start+dt)/sec),{teams,ball}=sportFrame(s),speed=last?hz*measure(last,ball):0;
   const support=teams.some(row=>row.some(a=>dist(a,ball)<.8))||s.crew415?.some(a=>dist(a,ball)<.8);
   air=!support&&speed<.7&&ball.y>(id==='icePark'?.2:.294)?air+1/hz:0;hover=Math.max(hover,air);peak=Math.max(peak,speed);high=Math.max(high,ball.y);low=Math.min(low,ball.y);
   if(!Number.isFinite(ball.x+ball.y+ball.z+speed))bad++;seen++;last=ball;
   if(v.kick&&dt-v.snap75-v.release75>hang567(v)+1.55&&ball.y>yard368(id)+.14)stops++
  }
 }
 return [id,league,hz,seen,bad,seam,+hover.toFixed(3),+peak.toFixed(2),+low.toFixed(3),+high.toFixed(2),stops,boxScore(f)===box]
};0'''

def test():
 page,q=open_city();page.set_default_timeout(54000)
 try:
  q(TV565);q(CHECK)
  for league,hz in [(1,18),(0,12)]:
   for id in ('stadium','flagField','court','icePark','pitch'):
    a=q(f"sample567('{id}',{league},{hz})");print('Play',a)
    assert a[3]>12000 and not a[4] and a[5]<.001 and a[6]<=.26 and a[7]<56 and .119<=a[8] and a[9]<10.6 and not a[10] and a[11],a
  r=q('''handleKey('x');if(p.lot)exitLot();G.h=11;G.weather='Clear';
  ['court','diamonds','flagField','pitch'].map(id=>{
   let l=L[id],v=freeFoot(pitchCenter(l)),a={...v,a:1,ph:0,motion:0,f:p.f},z={...v,x:v.x+6,a:-1,motion:0,f:p.f};
   Object.assign(p,v);let floor=id==='court'||id==='pitch'?.217:.19,b=parkBall368(l,{...v,y:floor});Object.assign(b,v,{owner:null,fetch:null,flight:null,y:floor,at:worldTime});let max=0,touch=0,flew=0,away=false;
   for(let n=0;n<200;n++){
    const last={...b};worldTime+=.025;playBall414(b,away?[a]:[a,z],id,floor);
    if(b.flight){flew++;if(!away){away=true;z.x+=40}}
    if(b.owner===z)throw Error('remote catch');
    if(parkPose567(a,id,a.f))touch++;
    max=Math.max(max,40*Math.hypot(dist(b,last),last.y-b.y));
   }
   return [id,touch,flew,max,dist(b,z),!!sportRig68,frame54(0)]
  })''');print('Pickup',r)
  for id,x,n,m,d,dirty,e in r:assert (x or id=='pitch') and n and m<23 and d>26 and not dirty and not e,r
  print('PASS · releases, receptions, contact, ground and turnover timing')
 finally:page.close()

if __name__=='__main__':
 try:test();assert not errors,errors
 finally:browser.close();pl.stop()
