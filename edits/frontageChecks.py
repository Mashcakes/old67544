"""Repeat civic releases, saved foot routes, bus pathways and shared-stop cases."""
from filmChecks import city,errors,pl,browser

def check():
    page,q=city((884,608))
    try:
        q('''G.flags.traffic=G.flags.motives=G.flags.biology=false;trafficTick(.05);
        window.exitSweep173=id=>{const l=L[id];visitAt(l);closeAll();G.h=12;
          const group=()=>walkers.slice(169,184);for(const a of group()){pauseCitizen(a,'custody');resumeCitizen(personKey(a),id)}
          let path=group().map(()=>0),old=group().map(coords),bad=0,sep=99;
          for(let a of group())for(let b of group())if(b!==a)sep=Math.min(sep,dist(a,b));
          for(let i=0;i<740;i++){worldTime+=.05;walkerTick(.05);
            group().forEach((a,j)=>{path[j]+=dist(a,old[j]);old[j]=coords(a);if(solid(a.x,a.z,.27))bad++});
            if(i===27)bad+=reload54()
          }
          return [group().filter(a=>dist(a,l.entry)<5||a.walkout173).length,bad,+sep.toFixed(2),Math.round(Math.min(...path)),frame54()]};true''')
        for loc in ('benchHall','station','clinic','county'):
            row=q('exitSweep173("%s")'%loc);print(loc,row,flush=True)
            assert row[0]==row[1]==row[-1]==0 and row[2]>.88 and row[3]>13,row
        assert q('''let x=L.benchHall.entry,a=walkers[210];resumeFoot(a,{foot:[x.x,x.z,x.z,x.x-41,x.x+41,1,1,0]});[a.walkout173,a.horizontal,a.hi-a.lo>93]''')==[True,False,True]
        row=q('''let count=0,bad=[];for(const r of Object.values(lines134))if(!r.rail)for(const l of r.links)for(let t=0;t<=l.length;t+=.42){
          const v=roadSample(l.path,t);if(blockedAt({type:18,s:0},v.x,v.z,v.a,[]))bad.push([r.key,l.index,t]);count++
        } [count,bad.length,bad.slice(0,3)]''');print('Coach sweep',row);assert not row[1]
        q('''window.headways174=(id,t,jump=false)=>{visitAt(L['bus'+id]);closeAll();let n=0,bad=0,min=999,queued=false,ids=new Set();G.link134.late={};G.link134.time=t;
          for(let step=0;step<(jump?1:700);step++){
           G.link134.time+=.05;worldTime+=.05;streetTick136(.05);
           for(let a of near136){ids.add(token134(a));if(delay134(a)>1)queued=true;
            for(let b of near136)if(a!==b){n++;min=Math.min(min,dist(a,b));if(overlap(a.shell,b.shell))bad++}
           }
          }
          return [bad,min.toFixed(2),n,ids.size,queued,frame54()]};true''')
        for i,t in [(1,261),(6,466),(3,454),(5,1211),(8,1440),(1,278),(6,482)]:
            row=q('headways174(%s,%s,%s)'%(i,t,'true' if t in (278,482) else 'false'));print('Bus',i,t,row,flush=True)
            assert not row[0] and row[2] and not row[-1],row
        assert not errors,errors
    finally:page.close()
if __name__=='__main__':
    try:check()
    finally:browser.close();pl.stop()
