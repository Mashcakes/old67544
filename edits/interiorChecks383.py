"""Validate real room routes and rendered interaction states after assembling."""
from cityChecks349 import open_city,pl,browser,errors
import sys


def survey():
    pg,q=open_city()
    try:
        a=q('''rate=0;G.flags.rent=G.flags.motives=false;const rooms=[...new Set(Object.values(L).filter(l=>l.entry&&roomFurniture(l.id).length))],issues=[];let count=0,n=0,b=0,wc=0,bar=0;
        for(const l of rooms){
         const actor={lot:l.id,...door},fs=roomFurniture(l.id);
         if(![l.id,...(l.floors246||[])].some(id=>roomFurniture(id).some(f=>f.k==='toilet'&&!(['county','station'].includes(l.id)&&f.i>=7))))issues.push(l.id+' no toilet');
         for(const [i,f] of fs.entries()){
          if(!canPlace(fs,f,i))issues.push(l.id+' overlap');
          if(['station','county'].includes(l.id)&&f.i>=7)continue;
          count++;if(f.wait380)n++;if(f.k==='bench')b++;
          if(f.wc381&&f.k==='toilet'){
           wc++;const s=suite333(f,fs),d=s?.doors[0];if(!d||s.cells.size!==4||!roomPath(actor,d,d))issues.push(l.id+' door')
          }
          if(f.k==='toilet')bar++;
          if(!structure257(f)&&!roomPath(actor,f))issues.push(l.id+' no path: '+f.k);
          if((wet329(f)||controls380(f)||f.wait380)&&!face329(fs,f))issues.push(l.id+' backward: '+f.k);
          if(plumbing331(f)&&!routeStep(actor,{kind:f.k,station:f,flow331:true}))issues.push(l.id+' basin: '+f.k)
         }
        }[rooms.length,count,n,b,wc,bar,issues.length,issues.slice(0,12),frame54()]''');assert a[0]>=1054 and a[2]>200 and a[4]>=577 and a[6:]==[0,[],0],a
        print('PASS · unique rooms / pieces / waiting units / workbenches / partitioned additions / toilets',a[:6],flush=True)
        a=q('''let loc=enter349('motorOffice');const f=roomFurniture().find(f=>f.wait380);show('object',{i:roomFurniture().indexOf(f)});[loc,frame54(),fit349(),!!f,$('panel').innerText.includes('Take a seat')]''');assert a==['motorOffice',0,0,True,True],a
        pg.get_by_role('button',name='Take a seat').first.click()
        a=q('''let i=0;while(!seat244()&&i++<190)queueTick(.055);let v=!!seat244()?.station?.wait380,k=frame54();stand198();const b={k:'bench',i:2,j:3,r:0},c={k:'shelf',i:2,j:4,r:0},d={...c,i:3};[v,k,p.q.length,!placeOK([b,c],d),placeOK([b,c],{...c,i:8}),frame54()]''');assert a==[True,0,0,True,True,0],a
        print('PASS · take a seat, stand up, reject blocked worktop, allow reachable build')
    finally:pg.close()


def dance():
    pg,q=open_city(True);pg.set_default_timeout(6800);panel=pg.locator('#panel')
    def tap(name):panel.get_by_role('button',name=name).first.tap()
    try:
        a=q('''rate=0;G.flags.rent=false;enter349('diner');p.need.bladder=6;p.need.hygiene=10;G.flags.motives=true;restroom(L.diner);const task=p.q[0];let i=0;while(!task.elapsed&&i++<180)queueTick(.07);const lock=task.room333.doors[0],before=doorBusy333(lock),origin=coords(p);const steps=drain349(),after=!doorBusy333(lock);[before,after,steps[0],p.need.bladder>90,p.need.hygiene>16,frame54(),reload54(),frame54()]''');assert a==[True,True,0,True,True,0,0,0],a
        a=q('''let y=supply164(L.diner,true);G.works372=read372(G);G.works372.active[y.id]={id:y.id,start:now(),arrive:now()+.1,end:now()+2};G.works372.next=now()+2;restroom(L.diner);[p.q.length,dry381('diner'),frame54()]''');assert a==[0,True,0],a
        print('PASS · visitor route, latch, handwash, reload, water service')
        a=q('''G.flags.motives=false;enter349('club',20);let l=L[p.lot];window.crowdTest383=(ticks)=>{let jump=0;for(let i=0;i<ticks;i++){worldTime+=.05;const last=guests.map(coords);accessTick(.05);for(let j=0;j<last.length;j++)if(guests[j])jump=Math.max(jump,dist(last[j],guests[j]))}return jump};const jump=crowdTest383(180);let fs=roomFurniture(),f=fs.find(x=>x.prop==='stage'),t=furnPos(f),d=active382(l),actor=guests.find(a=>groupDance(a));show('object',{i:fs.indexOf(f)});[!!d,!!actor,!indoorBlocked(t.x,t.z),jump<.15,guests.every(a=>a.role!=='Staff'||!groupDance(a)),fit349(),frame54()]''');assert a==[True]*5+[0,0],a
        tap('One song');a=q('''const t=now(),task=p.q[0];for(let i=0;i<68;i++){worldTime+=.05;accessTick(.05);queueTick(.05)}let f=frame54(),u=task.elapsed>0&&dist(furnPos(task.station),p)<.7;drain349();let time=Math.round((now()-t)*60);let lost=crowdTest383(400);[u,f,time,lost<.15,frame54()]''');assert a==[True,0,6,True,0],a
        a=q('''const f=p.f,m=.62,r=contact383(m),x=.16,d=.08,y=x+cycle383(f,m,d)/TAU;const v=(sole383(f,m,y)-sole383(f,m,x))*f.height;let a={ph:2,motion:1,f};stride383(a,0,.06);[Math.abs(d-v)<.00001,a.motion,a.ph,frame54()]''');assert a==[True,0,2,0],a
        print('PASS · walkable light tiles, guest reservations, song on pad, staff exclusion, no jump, foot contact and idle')
    finally:pg.close()

if __name__=='__main__':
    try:survey();dance();assert not errors,errors
    finally:browser.close();pl.stop()
