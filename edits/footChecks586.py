"""Capture shoe geometry after all rig transforms, including during shuffles."""
from cleatChecks565 import TV565,open_city,pl,browser,errors
import sys
SET='''window.feet586=(id,speed,heading,hz=48)=>{
 const f=dayFixture(id),cast=leagueCast(f,false),face=cast[1][3],n=hz*3,ice=id==='icePark';
 const original=box;let soles,miss=0,slip=0,ground=0,peak=0,last,still=0,swings=0,blade=0,bad=0;
 try{
  box=(x,y,z,w,h,d,c,...args)=>{
   if(sportRig68){
    if(c==='#efe2c8'&&d===.3)soles.push(pt(x,y,z));
    if(c==='#91a8bf'&&d===.322){blade++;if(pt(x,y,z)[1]<.062)bad++}
   }
   return original(x,y,z,w,h,d,c,...args)
  };
  for(let j=0;j<=n+hz;j++){
   const a={x:L[id].x+Math.min(j,n)*speed/hz,z:L[id].z,y:.067,pose:'',gait:0,yaw:heading,face368:heading};
   const s=phaseAt(f,(4+j/hz)/seconds63(f));soles=[];
   const r=athlete68(face,s,a,{x:a.x+3,z:a.z,y:1.21},1,3,false);
   if(soles.length!==2)miss++;
   for(let k=0;k<soles.length;k++){
    const b=soles[k],dx=b[0]-a.x,dz=b[2]-a.z;
    if(!b.every(Number.isFinite)||Math.hypot(dx,dz)>.76)bad++;
    if(j>hz/2&&j<n){
     if(b[1]>.119+(ice?.062:0))swings++;
     if(b[1]<.072&&last[k][1]<.072){ground++;const gap=Math.hypot(b[0]-last[k][0],b[2]-last[k][2]);peak=Math.max(gap,peak);if(gap>.003)slip++}
    }
    if(j>n+hz*.69)still=Math.max(still,Math.hypot(b[0]-last[k][0],b[2]-last[k][2]))
   }
   if(j%17===0){const w=r.walk;soles=[];athlete68(face,s,a,{x:a.x+3,z:a.z,y:1.21},1,3,false);if(abs(r.walk-w)>1e-7)bad++}
   last=soles;tr()
  }
 }finally{box=original;sportRig68=null;tr()}
 return [id,speed,hz,miss,ground,slip,+peak.toFixed(4),swings,+still.toFixed(5),blade,bad]
};0'''

def run(touch):
 pg,q=open_city(touch)
 try:
  q(TV565);q(SET)
  for id,speed,a in [('diamonds',1.65,'PI/2'),('stadium',6.21,'PI/2'),('court',1.91,'0'),('flagField',3.67,'-PI/2'),('pitch',.79,'PI/2'),('icePark',5.15,'PI/2')]:
   row=q(f"feet586('{id}',{speed},{a},{30 if touch else 60})");print('Soles',row)
   ticks=4*row[2]
   assert row[3]==row[10]==0 and row[7]>16 and row[8]<.001 and (row[4]>28 and row[5]<row[4]*.15 if id!='icePark' else row[9]==2*(ticks+ticks//17+2)),row
   assert q(f"air565('{id}',0,2)[1]")==0
  r=q('''let f={},v=0,b=0,peak=0;for(let i=0;i<301;i++){let x=lineRun586(f,{elapsed:i/60,f:{id:'stadium'}},i<120?-28:28,42);if(i)peak=Math.max(peak,60*abs(x-b));b=x} [peak,b,gl.getError(),frame54(0)]''');assert r[0]<5.86 and -16<r[1]<-9 and not any(r[2:]),r
  print('PASS ·',touch,'foot contact, look direction, stopping, skate alignment, line official')
 finally:pg.close()
if __name__=='__main__':
 try:run(False);run(True);assert not errors,errors
 finally:browser.close();pl.stop()
