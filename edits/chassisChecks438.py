"""Mesh clearance, panel memory, timed work and partial versus full repair.
Run after npm run assemble and packaging. WebGL buffers are inspected only
in the local check.py bridge; no diagnostic callbacks are in the game.
"""
from cityChecks349 import open_city,errors,pl,browser


# Measure the body actually passed to WebGL. Translate each triangle to the
# STEERED tire frame. Sampling includes edges, corners and triangle interiors.
SAMPLE='''window.fit438=(i,damage,steer,show,far,door=0)=>{
 const c=makeCar(-547,i,0,0,0,'#dc6541',true),g=layout434(c);
 Object.assign(c,{s:0,steer,km:0,door:door?.95:0,doorSide:door,showroom:!!show,displaySize:show||1});
 Object.assign(p,{x:far,z:0});
 if(damage){
  c.panels290=[34,33,13,20];c.skin435=read435(null,c.panels290);c.hp=0;c.skin435.links.fill(1);
  if(damage===2)set295(c).forEach(t=>t.air=0)
 }
 const f=begin434(c,far===90);verts=[];shell434=f;
 try{exterior434(c,far===90)}finally{shell434=null;tr()}
 const scale=show||1;
 if(!verts.length||!verts.every(Number.isFinite))throw Error('bad mesh: '+i);
 let worst=0;
 for(const h of poses434(f)){
  const sn=sin(h.yaw),cs=cos(h.yaw),w=g.half-.006;
  for(let j=0;j<verts.length;j+=21){
   // The flat contact shadow is not a body panel. Test this in local
   // coordinates because dealership displays also lift and scale it.
   if([1,8,15].every(r=>Math.abs(verts[j+r]-f.deck-.024*scale)<.0001))continue;
   const poly=[];
   for(let v=j;v<j+21;v+=7){
    let x=verts[v]/scale-h.x,z=verts[v+2]/scale-h.z,y=(verts[v+1]-f.deck)/scale-h.y;
    poly.push([x*cs+z*sn,y,z*cs-x*sn])
   }
   if([0,1,2].some(k=>{let r=k===0?w:g.r-.006;return poly.every(a=>a[k]>r)||poly.every(a=>a[k]<-r)}))continue;
   for(let a=0;a<=14;a++)for(let b=0;b<=14-a;b++){
    const pos=k=>(poly[0][k]*a+poly[1][k]*b+poly[2][k]*(14-a-b))/14;
    const deep=Math.min(w-Math.abs(pos(0)),g.r-.006-Math.hypot(pos(1),pos(2)));
    worst=Math.max(worst,deep)
   }
  }
 }
 verts=[];vehicle(c,far===90);
 if(shell434||!verts.length||!verts.every(Number.isFinite))throw Error('bad car: '+i);
 verts=[];return worst?[i,damage,steer,Math.round(worst*1000)]:null
};0'''


def meshes():
    pg,q=open_city()
    try:
        q(SAMPLE)
        modes=['0,0,0,0','0,.66,0,0','1,-.66,0,0','2,.66,0,0','0,-.66,.53,0','1,.66,0,90','0,-.53,0,0,-1','1,.53,0,0,1']
        for mode in modes:
            r=q(f'''let n=0,hit=CAR.map((v,i)=>isOpenRide({{type:i}})||i===18?null:(n++,fit438(i,{mode}))).filter(Boolean);[n,hit,gl.getError()]''')
            assert r==[42,[],0],(mode,r)
        r=q('''let delta=100,at=100;for(let i=0;i<CAR.length;i++){
         let c=makeCar(-50,i,1,0,0,'#ff8855');if(isOpenRide(c)||i===18)continue;
         const f=begin434(c,false),g=f.g;
         for(let v of [-.69,-.6,-.4,-.2,0,.2,.4,.6,.69]){
          c.steer=v;let h=poses434(f);
          if(v&&Math.sign(v)!==Math.sign(Math.abs(h[1].yaw)-Math.abs(h[0].yaw)))throw Error('wrong inside wheel '+i);
          for(let p of h){const r=abs(sin(p.yaw)),k=cos(p.yaw);
           delta=Math.min(delta,abs(p.x)-g.half*k-g.r*r-g.axles[Number(p.z>0)].inner);
           at=Math.min(at,g.l/2-abs(p.z)-g.half*r-g.r*k-.145)
          }
         }
         c.steer=0;let a=poses434(f);c.z=-.3;let b=poses434(f);c.z=0;let d=poses434(f);
         if(Math.abs(ad(a[0].theta,b[0].theta)-.3/g.r)>.00001||Math.abs(ad(a[0].theta,d[0].theta))>.00001)throw Error('wrong roll')
        }[delta,at,gl.getError()]''')
        assert r[0]>.045 and r[1]>.19 and not r[2],r
        print('PASS · 42 body types ×',len(modes),'mesh poses · signed roll · minimum inner & bumper margin (m)',[round(a,3) for a in r[:2]],flush=True)
    finally:pg.close()


def contacts():
    pg,q=open_city()
    try:
        r=q('''G.flags.accidents=true;
        const a=makeCar(3951,0,p.x+65,p.z,0,'#ff6633',true),b=makeCar(3952,3,a.x+1.21,a.z-4.59,0,'#e2eff1',true);
        const hit=overlap(boundsFor(a),boundsFor(b));hit.other=b;patch435(a,hit,b);
        impact(a,30,hit);impact(b,30,hit,true);
        const s=a.hp;impact(a,30,hit);
        const cold=field435(a)[0][3],same=a.hp===s;
        worldTime+=.115;const peak=field435(a)[0][3];
        const back={nx:0,nz:-1};patch435(a,back);impact(a,15,back);
        worldTime+=1.4;const warm=field435(a)[0][3];
        let result=[zone435(a,hit,false).u>.55,zone435(b,hit,true).u<-.55,same,a.hp<s,a.panels290[1]>0,b.panels290[1]>0,
         brokenLight290(a,false,1),!brokenLight290(a,false,-1),brokenLight290(b,true,-1),!brokenLight290(b,true,1),cold<warm,peak>warm,!soft435.has(a)];
        const side=makeCar(3954,1,p.x+60,p.z,0,'#ff8811',true);impact(side,23,{nx:1,nz:0,point435:{...localPoint(side,-1,0),width:.13}});
        result.push(!side.rubber295,!alignment435(side),side.skin435.strips[2][4]>.65);
        const bad=read435({links:[null,-4,1.6,'n'],strips:[[],null,{},false]},[50,0,20,4]);
        result.concat(bad.links.join('')==='0010',bad.strips.flat().every(Number.isFinite),!gl.getError())''')
        assert all(r),r
        print('PASS · shared patch, left & right lamp, second impact within cooldown, no chatter, elastic overshoot and settling, door strike and malformed data',flush=True)
    finally:pg.close()


def service(touch=True):
    pg,q=open_city(touch);panel=pg.locator('#panel')
    def tap(name):panel.get_by_role('button',name=name).first.click()
    try:
        r=q('''let c=G.cars.find(c=>c.own);Object.assign(c,lanePoint(roadLeg(-6,2,1),35));
        G.flags.accidents=true;Object.assign(p,sideSpot(c,-1));G.h=12.01;c.hp=100;c.s=0;
        impact(c,27,{nx:0,nz:1,point435:{...localPoint(c,-.87,1.36),width:.2}});worldTime+=2;
        impact(c,23,{nx:-1,nz:0,point435:{...localPoint(c,-.66,2),width:.34}});worldTime+=2;
        window.mine438=()=>G.cars.find(c=>c.own);window.work438=()=>{for(let i=0;i<310&&p.q.length;i++){worldTime+=.05;queueTick(.05)}return !p.q.length};
        const shape=JSON.stringify(c.skin435),saved=reload54();let d=mine438();show('vehicles');
        [!saved,shape===JSON.stringify(d.skin435),contact295(d).cap<=8.6,atWorkshop(d),d.skin435.links[0]>.55,!!d.rubber295[0].leak]''')
        assert all(r),r
        tap('Body & suspension');tap('Rotate left');pg.wait_for_timeout(185)
        r=q('''let c=$('spin437');[!!current().arg.orbit,!c.hidden,c.parentElement.clientWidth<=c.parentElement.parentElement.clientWidth,fit349(),frame54(0)]''');assert r==[True]*3+[0,0],r
        tap('Front');tap('Refit');tap('Cancel');assert q('G.cash===8500&&!!mine438().panels290[0]')
        tap('Refit');tap('Fit parts');r=q('''let a=work438(),c=mine438();[a,G.cash<8500,c.panels290[2]>20,!c.panels290[0],!brokenLight290(c,false,-1),alignment435(c)>.55,!!c.rubber295[0].leak,fit349(),frame54(0)]''');assert r==[True]*7+[0,0],r
        tap('Align ·');tap('Fit parts');r=q('''let a=work438(),c=mine438(),x=c.hp,ok=reload54();c=mine438();{const e=freeFoot(L.paint.entry);Object.assign(p,e,{lot:'',ride:0});Object.assign(c,{x:p.x+5,z:p.z,s:0})}show('garage',{id:c.id});[a,!ok,x===c.hp,!alignment435(c),!!c.rubber295[0].leak,c.panels290[2]>20,fit349(),frame54(0)]''');assert r==[True]*6+[0,0],r
        tap('Repair $');tap('Approve ·');assert q('!!p.q.length&&!!mine438().panels290&&work438()')
        r=q('''const c=mine438();[c.hp===100,!c.panels290,!c.skin435,!c.bag385,!!c.rubber295[0].leak,!reload54(),!mine438().skin435,frame54(0)]''');assert r==[True]*7+[0],r
        print('PASS ·', 'touch' if touch else 'desktop','· turntable, cancel, front repair, separate mount, three reloads and Tessa; tire still leaks',flush=True)
    finally:pg.close()

if __name__=='__main__':
    try:meshes();contacts();service();service(False);assert not errors,errors
    finally:browser.close();pl.stop()