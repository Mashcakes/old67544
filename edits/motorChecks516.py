"""Motor Ave west of the spring. Probe the mesh, dry shoulder and actual drives."""
from cityChecks349 import open_city, pl, browser, errors
import sys

def check():
 pg,q=open_city();pg.set_viewport_size({'width':1280,'height':768})
 try:
  m=q('''G.flags.rent=G.flags.motives=G.flags.biology=G.flags.traffic=G.flags.autonomy=G.flags.streetLife=G.flags.weather=false;
   G.weather='Clear';delete G.front72;G.h=13;opt.autoRange139=false;trafficTick(.05);walkers=[];near136.length=0;closeAll();G.cars=[G.cars.find(v=>v.own)];
   const X=road(-8),Z=riverZ87(X),c=G.cars[0],edge=10.83;
   let n=0,errors=[],west=Infinity;for(let u=-108;u<=108;u++)for(let v=-55;v<=55;v++){
    const x=X+u*.1,z=Z+v*.29,a={x,z};n++;if(water126(a)>0||wheels126(a)>0||u<71&&u>-71&&blockedAt(c,x,z,0,[]))errors.push([x,z])
   }
   for(let j=-100;j<=100;j++)for(let k=0;k<200;k++){let x=X+k/10,z=riverZ87(x)+j/10;if(water126({x,z})>0)west=Math.min(west,x-X)}
   const shape=[quad,oval],xs=[];try{quad=(a,b,c,d)=>xs.push(a[0],b[0],c[0],d[0]);oval=(x,y,z,w)=>xs.push(x-w);spring126(head126)}finally{[quad,oval]=shape}
   Object.assign(c,{s:0,a:0,x:X+4.3,z:Z+21});sitIn(c);closeAll();
   window.start516=(offset,sign=1,at=22,mode=0)=>{Object.assign(c,{x:X+offset,z:Z+at*sign,a:sign===1?0:PI,type:0,s:0,steer:0,slip:0,hp:100,fuel:100});
    Object.assign(p,coords(c),{a:c.a});camMode=mode;camYaw=c.a;camPitch=.247;camZoom=1;camHold=2;return frame54(0)};
   [streetName153(-8,0,true),n,errors.length,+west.toFixed(2),+(Math.min(...xs)-X).toFixed(2),water126({x:head126,z:riverZ87(head126)}),spans126.size,gl.getError()]''');print('Motor Ave, dry samples, issues, first water, edge incl. paths, depth, spans, GL:',m)
  assert m[0]=='MOTOR AVE' and not m[2] and m[3]>12 and m[4]>=10.83 and m[5]>4 and m[6:]==[24,0],m
  if '--shots' in sys.argv:
   pg.wait_for_timeout(2350)
   for label,args in [('north','4.25,1,12'),('south','-2.8,-1,8,2'),('driver','5.5,1,15,1')]:
    assert not q('start516('+args+')');pg.wait_for_timeout(145);pg.screenshot(path='.tmp/motor516-'+label+'.png')
  data=q('''let c=car(),trips=[];for(const w of ['Clear','Rain'])for(const off of [3.25,5.85,-3.25,-5.85]){
    G.weather=w;start516(off,Math.sign(off));c.s=10.1;let z=c.z,wet=0,i=0;
    while(i++<155&&abs(c.z-z)<43){worldTime+=.05;drive(c,.05,.29,0);if(wheels126(c)>0||c.flooded)wet++}
    trips.push([w,off,Math.round(abs(c.z-z)),wet,c.hp,frame54(0)])
   }trips''');print(data,flush=True);assert all(v[2]>=43 and v[3:]==[0,100,0] for v in data),data
  assert not errors,errors
 finally:pg.close()

if __name__=='__main__':
 try:check()
 finally:browser.close();pl.stop()
