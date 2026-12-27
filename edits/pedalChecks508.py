"""Build 39. Same driver's foot on the same car, not two gearboxes.
Run CHECK_TIMEOUT=45000 python3 -B edits/pedalChecks508.py [--report]
"""
import sys
from cityChecks349 import open_city, browser, pl, errors

setup='''let src=rng(391);Math.random=()=>src(0,1);
G.flags.traffic=G.flags.motives=G.flags.biology=G.flags.weather=G.flags.autonomy=G.flags.rent=G.flags.streetLife=false;
G.h=13;G.weather='Clear';delete G.front72;walkers=[];near136.length=0;let c=G.cars.find(c=>c.own);G.cars=[c];
Object.assign(c,lanePoint(roadLeg(-6,2,1),25),{s:0,hp:100,service:100,fuel:100,type:0});sitIn(c);closeAll();
window.round39=x=>+x.toFixed(3);
window.start39=(i=0,mode='normal',easy=true,n=0,road=[-6,2,1],at=16)=>{
 Object.assign(c,lanePoint(roadLeg(...road),at),{type:i,s:n,steer:0,slip:0,fuel:100,service:100,hp:100,braking:false,deck88:0,fast:0});
 Object.assign(p,coords(c));driving=null;delete c.cell508;delete c.charging508;delete c.build;delete c.rubber295;rig(c).mode=mode;p.limiter=easy;assist477.delete(c);pedals439.delete(c);
 return controlsFor(c)
};
// Hold a fixed sign and position to isolate driveline from collisions. Compare
// velocity/gear/RPM on every frame with the recorded requests played back.
window.sample39=(i,limit,mode='normal',easy=true,dt=.05,seconds=18,play=null,gas=1)=>{
 const d=start39(i,mode,easy),ref=[localLimit,moveVehicle,ease477];let saved=[],frames=[],shifts=[],gear=0,max=0,top=0,lights=0,over=0,at=[],peak=0;
 try{
  localLimit=()=>limit;moveVehicle=()=>null;const getFoot=ease477;
  ease477=(...args)=>{const f=getFoot(...args);saved.push(f);return f};
  for(let tick=0;tick<Math.round(seconds/dt);tick++){
   const old=c.s;worldTime+=dt;drive(c,dt,play?play[tick]:gas,0);
   const open=pedals439.get(c)?.open||0,rpm=60*revs469(c,d,open),v=c.s*2.236936;
   if(gear!==d.gearNum){gear=d.gearNum;shifts.push([gear,round39(v)])}
   frames.push([c.s,gear,rpm,open,c.fuel,!!c.braking]);peak=Math.max(peak,(c.s-old)/dt);top=Math.max(top,c.s*3.6);max=Math.max(max,rpm);lights+=!!c.braking;over=Math.max(over,c.s*3.6-limit);
   if([1,3,5,seconds].some(n=>tick===Math.round(n/dt)-1))at.push([round39(v),gear,Math.round(rpm),round39(open)])
  }
 }finally{[localLimit,moveVehicle,ease477]=ref}
 return {out:[i,mode,limit,at,shifts,round39(peak),Math.round(max),lights,round39(over)],saved,frames}
};
window.same39=(i,mode,km,dt=.05)=>{
 const a=sample39(i,km,mode,true,dt,14),b=sample39(i,km,mode,false,dt,14,a.saved);
 const where=a.frames.findIndex((f,n)=>f.some((z,k)=>k!==5&&!Number.isFinite(z)||z!==b.frames[n][k]));
 return [where,a.out[7],a.out[8],a.out[4].length,a.out[6]]
};
window.corner39=(i,mode='normal')=>{
 const d=start39(i,mode,false,22);let gears=[],acc=[],flags=[];
 for(let n=0;n<192;n++){worldTime+=.05;c.s=Math.max(6.9,22-.197*n);c.steer=n>=39&&n<144?.31:0;
  const g=shift469(c,d,.05,n<73?0:.23);if(g!==d.gearNum)gears.push([n,g,Math.round(c.s*2.23694)]);d.gearNum=g;if(n>75&&n<144)flags.push(g)}
 return [gears,Math.max(...flags)]
};
// Actually move down a marked road on a held key. No brake, no stopping,
// no exclusion from the normal traffic rules. Stop sign and signal sites.
window.approach39=(j,init=8,i=0,dt=.05)=>{
 const d=start39(i,'normal',true,init,[-7,j,1],74);let pos=coords(c),brakes=0,red=0,low=99,high=0,pressed=0;
 G.flags.traffic=true;let a=roadFrame(c),z=0;
 for(let n=0;n<Math.ceil(10/dt)&&dist(pos,c)<90;n++){
  worldTime+=dt;drive(c,dt,1,0);brakes+=!!c.braking;low=Math.min(low,c.s);high=Math.max(high,c.s);pressed+=!!pedals439.get(c)?.open;
  if(c.hp!==100||!car())break;z++
 }
 G.flags.traffic=false;return [Math.round(dist(pos,c)),brakes,round39(low),round39(high),pressed,z,c.hp,gl.getError()]
};0'''

def run():
    pg,q=open_city();pg.set_default_timeout(90000)
    q(setup)
    data=q("[32,40,48,56,104].map(v=>sample39(0,v,'normal',true,.05,v>80?55:18).out).concat([[0,'sport'],[0,'eco'],[2],[4],[10,'sport'],[16],[19],[20],[32],[42],[44],[49]].map(([i,m])=>sample39(i,48,m).out))")
    for row in data:print(*row,flush=True)
    report='--report' in sys.argv
    if not report:
        assert [a[3][-1][1] for a in data[:5]]==[2,3,3,4,6],data[:5]
        assert all(1<r[5]<4.7 and not r[7] and r[8]<.05 for r in data),data
        assert 21<data[2][3][2][0]<30 and data[2][6]<3400
        assert data[5][5]>data[2][5]>data[6][5]
    corners=q("[0,2,4,10,16,20,44].map(i=>corner39(i))")
    roads=q("[-2,-3].map(i=>approach39(i))")
    print('corner',corners,'actual roads',roads,flush=True)
    if not report:
        assert all(v[1]<=3 for v in corners) and corners[0][1]==2
        assert all(v[0]>=90 and v[1]==0 and v[2]>6 and v[6]==100 and not v[7] for v in roads)
    for lo in range(0,50,10):
        r=q(f'''let cases=[],bad=[];for(let i={lo};i<{lo+10};i++){{let c={{type:i}};for(let mode of new Set(['normal',...modes502(c),...(own502(c)?['custom']:[])])){{let sample=same39(i,mode,56);cases.push(sample);if(sample[0]!==-1||sample[1]||sample[2]>.09||sample[4]>plant469(c).red*60+1)bad.push([i,mode,sample])}}}}[cases.length,bad,gl.getError()]''')
        print('pedal replay',lo,r,flush=True)
        if not report:assert not r[1] and not r[2]
    frames=q('[1/240,1/144,1/120,1/60,1/30,.05,.08].map(dt=>[same39(0,"normal",48,dt),sample39(0,48,"normal",true,dt).out[3]])')
    lower=q('''let c=car(),d=start39(0,'normal',true,19),v=localLimit,m=moveVehicle,result;try{localLimit=()=>32;moveVehicle=()=>null;let l=0,a=0;for(let t=0;t<200;t++){worldTime+=.05;drive(c,.05,1,0);if(t===0)a=pedals439.get(c).open;l+=!!c.braking}let s=c.s;drive(c,.05,-1,0);result=[a,l,round39(s),!!c.braking,c.s<s]}finally{localLimit=v;moveVehicle=m}result''')
    print('frames',frames,'lower sign, manual brake',lower)
    if not report:
        assert all(t[0][0]==-1 and 21<t[1][2][0]<25 and t[1][-1][1]==3 for t in frames)
        assert lower[:2]==[0,0] and 8.8<lower[2]<9 and all(lower[3:])
    assert not errors,errors
    pg.close()

if __name__=='__main__':
    try: run()
    finally: browser.close(); pl.stop()
