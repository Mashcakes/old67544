"""Use the game's actual transformed shoe bottoms and helmets, not pose flags."""
from cityChecks349 import open_city,pl,browser,errors
import sys

TV565='''enter349('home',18);rate=0;G.flags.motives=G.flags.biology=G.flags.approaches=false;
window.air565=(id,i=0,sec=0,track=false)=>{
 if(liveMatch()?.f.id!==id){if(liveMatch())handleKey('x');G.h=dayFixture(id).hour+.03;closeAll();rate=0;beginLeague(dayFixture(id),false,false)}
 let m=liveMatch(),f=m.f,v=boxScore(f).plays[i],s=m.slice=phaseAt(f,(v.from63+sec)/seconds63(f));m.track=track;
 $('toast').replaceChildren();matchHUD();return [s.cue,frame54(0),gl.getError()]
};0'''

CLEAT='''window.cleat565=id=>{
 const f=dayFixture(id),cast=leagueCast(f,false),list=boxScore(f).plays;
 let soles=[],cap=0,steps=0,planted=0,missing=0,high=0,low=0,hat=0,palm=0;
 const draw=box,head=oval,touch=guide368;
 try{
  box=(x,y,z,w,h,d,color,...args)=>{if(sportRig68&&color==='#efe2c8'&&d===.3)soles.push(pt(x,y,z)[1]);return draw(x,y,z,w,h,d,color,...args)};
  for(const v of list.filter((v,i)=>i%17===0))for(const t of [.81,.93,.955,.98,1,1.008]){
   const s=phaseAt(f,(v.from63+v.snap75*t)/seconds63(f)),{teams,ball}=sportFrame(s),i=v.offense??v.side;
   const a=teams[i][2],face=cast[i][2];soles=[];
   guide368=(r,k,e,h,b)=>{touch(r,k,e,h,b);if(t===1){const u=pt(...h);palm=Math.max(palm,Math.hypot(u[0]-ball.x,u[1]-ball.y,u[2]-ball.z))}};
   const r=athlete68(face,s,a,ball,i,2,false);
   if(soles.length!==2)missing++;
   const y=Math.min(...soles)-a.y;high=Math.max(high,y);low=Math.min(low,y);
   if(t===1&&Math.max(...soles)<a.y+.02)planted++;
   if(id==='stadium'){
    const sc=face.height||1;tr(a.x,a.z,r.yaw,a.y,sc);joint565=.86+r.bob565;leanPose=r.lean565;roll=r.roll565;
    const actual=pt(0,1.59+r.bob565,0);kitMount565(a,face,r);const mount=pt(0,1.59,0);
    hat=Math.max(hat,Math.hypot(...mount.map((v,i)=>v-actual[i])));cap++
   }
   tr();steps++
  }
 }finally{guide368=touch;box=draw;oval=head;sportRig68=null;tr()}
 return [steps,planted,missing,low,high,cap,hat,palm,frame54(0)]
};0'''

def run(touch):
 pg,q=open_city(touch)
 try:
  q(TV565);q(CLEAT)
  for name in ['stadium','flagField']:
   v=q('cleat565("'+name+'")');print(name,touch,v)
   assert v[1]==v[0]/6 and not v[2] and v[3]>-.021 and v[4]<.021 and v[6]<.001 and v[7]<.275 and not v[-1],v
   r=q('''let id="'''+name+'''",v=boxScore(dayFixture(id)).plays[0];air565(id,0,v.snap75-.001,true)''');assert not any(r[1:]),r
   if '--shots' in sys.argv:pg.wait_for_timeout(95);pg.screenshot(path=f'.tmp/qa49/{name}-contact-{touch}.jpg')
  print('PASS ·',touch,'shoe contact, low reach, kit follows head')
 finally:pg.close()

if __name__=='__main__':
 try:run(False);run(True);assert not errors,errors
 finally:browser.close();pl.stop()
