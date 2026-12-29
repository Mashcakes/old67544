"""Follow the same body's projected root and gait through the door and both turns."""
from motionChecks527 import open_city,pl,browser,errors,SETUP

CHECK='''window.turn574=(id,index,method,dt,offset,crutch=false)=>{
 const [src,side]=house527(id,index),l=L[p.lot],want=index?0:1,dest=homeLot().floors246[want];
 if(crutch)recordOf(p).care={aid:true,stay:0};
 Object.assign(p,{x:offset,z:door.z-1.68,a:PI});walkPhase=3.3;
 if(method==='auto')climb246(dest);
 else if(method==='stick')joy.y=.72;
 else {key.s=true;key.shift=method==='run'}
 let prev=null,clock=0,zero=0,over=0,step=0,swaps=0,low=10,angle=0,entry=0,turn=0,peak=0,old=null;
 for(;step<46/dt;step++){
  const last=p.lot;simulate(dt);const q=p.q[0],v=q?.live;
  // Stage 609: a held key would carry on to the next floor. Choose this one.
  if(v?.manual484&&method!=='auto'&&p.lot===dest&&v.seg!=='in'&&v.t<.8&&!v.auto){key.s=false;joy.y=0;resume527(v,0)}
  if(!v?.manual484){if(p.lot===dest)break;if(step>4/dt)throw Error('no entrance '+[p.lot,method,p.x,p.z]);continue}
  const a=pose484(p,q),k=v.enter527?'entry':v.seg;
  if(k==='entry')entry++;
  if(k!=='entry'&&k!=='in'&&v.t<.105)turn++;
  if(prev){
   const dist3=Math.hypot(a.x-prev.x,a.z-prev.z,a.y-prev.y)/dt;
   if(last===p.lot){low=Math.min(low,dist3);if(dist3<.046||clock>=v.clock)zero++;peak=Math.max(peak,dist3)}else swaps++;
   angle=Math.max(angle,abs(ad(prev.a,a.a))/dt);
   if(v.t<0||v.t>1||!isFinite(a.x+a.y+a.z+v.clock))over++
  }
  prev=a;clock=v.clock;old=k
 }
 key.s=key.shift=false;joy.y=0;
 return [side,index,method,dt,step,swaps,p.lot===dest,zero,over,+low.toFixed(3),+angle.toFixed(2),+peak.toFixed(2),entry,turn]
};0'''

def run(mobile):
 pg,q=open_city(mobile);pg.set_default_timeout(60000)
 try:
  q(SETUP);q(CHECK)
  target=q("house527();parcels.find(l=>l.wing246===1&&l.floors246?.length===2).id")
  trials=q("['addr931','"+target+"'].flatMap(id=>[0,1].flatMap(i=>[.01667,.05,.08].flatMap(dt=>[turn574(id,i,'auto',dt,-.32),turn574(id,i,'auto',dt,.14,true),...((i&&id==='addr931')?[]:['key','stick','run'].map(m=>turn574(id,i,m,dt,.06)))])))")
  bad=[a for a in trials if a[5]!=1 or not a[6] or a[7] or a[8] or a[9]<.1 or a[10]>6.45 or a[11]>3.1 or not a[12] or not a[13]]
  print('Stride',mobile,len(trials),min(a[9] for a in trials),max(a[10] for a in trials),'bad',len(bad));assert not bad,bad[:4]
  fork=q('''[-1,1].flatMap(dir=>[true,false].map(stick=>{
    house527('addr931',1);camYaw=0;camMode=0;key.s=true;steps527(34);key.s=false;steps527(4);
    let v=p.q[0].live;if(v.t!==1||v.seg!=='in')throw Error('not at fork');
    if(stick)joy.x=dir;else key[dir<0?'a':'d']=true;
    steps527(14);return [v.seg,v.t>0]
   }))''');print('Fork',fork);assert fork==[['down',True]]*2+[['up',True]]*2,fork
  more=q('''house527();const floors=homeLot().floors246,path=[],test=goal=>{
    let n=0,still=0,calls=0;climb246(goal,()=>calls++);
    while(p.q.length&&n++<1800){let v=p.q[0]?.live;simulate(.04);if(!v?.moving&&p.q.length)still++}
    path.push([goal===p.lot,calls,still,frame54(0)])
   };test(floors.at(-1));test(floors[0]);path''');print('Flight',more);assert more==[[True,1,0,0]]*2,more
  r=q('''house527();Object.assign(p,{z:door.z+.15});climb246('addr931Up');let min=10,last=p.z;for(let i=0;i<12;i++){simulate(.035);let a=pose484(p,p.q[0]);min=Math.min(min,a.z-last);last=a.z}min''');assert r>=0,r
  print('PASS · no dead frame or backward step on entry, either wing, both directions, continuous through floor')
 finally:pg.close()
if __name__=='__main__':
 try:run(False);run(True);assert not errors,errors
 finally:browser.close();pl.stop()
