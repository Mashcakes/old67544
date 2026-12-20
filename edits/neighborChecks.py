"""Local browser checks for schedules, off-camera families and reply continuity."""
from filmChecks import city, browser, pl, errors


def doorway():
    page,q=city((1016,692))
    try:
        # Use the normal simulation and door actions, not a forced resident
        # placement. Reload once with Mina still on the outdoor leg.
        q('''G.h=11.2;G.flags.biology=G.flags.motives=G.flags.traffic=false;
        visitAt(L.college);enterLot('college');closeAll();
        window.route70=()=>{let a=G.people.mina;return [p.lot,a.where,a.lot,a.x,a.z,journeys65.get(a)?.to,a.flavor,dialogue?.a?.id||'',people().filter(x=>x.id==='mina').length]};''')
        assert q('route70().slice(0,3)')==['college','college','college']
        entry=q('''let n=0;while(G.people.mina.lot&&n++<460)simulate(.05);let a=G.people.mina;[route70(),dist(a,L.college.entry)]''')
        assert entry[1]<1.6 and entry[0][5]=='commons',entry
        leg=q('''exitLot();let a=G.people.mina;let moved=0,n=0;
          while(n++<125&&dist(a,L.college.entry)<4){Object.assign(p,freeFoot({x:a.x+.9,z:a.z}));let t=coords(a);simulate(.05);moved=Math.max(moved,dist(a,t))}
          const before=route70(),err=reload54();[before,route70(),moved,err]''')
        assert leg[0][5]=='commons' and leg[1][5]=='commons' and .02<leg[2]<.21 and leg[3]==0,leg
        assert sum(abs(leg[0][i]-leg[1][i]) for i in [3,4])<.15,leg
        end=q('''const a=G.people.mina;let n=0,max=0,edge=null;
          while(n++<3050&&journeys65.has(a)){
            if(!a.lot&&!p.lot){Object.assign(p,freeFoot({x:a.x+.83,z:a.z}));if(dist(p,L.commons.entry)<7){edge=route70();enterLot('commons');closeAll()}}
            const t=coords(a),room=a.lot;simulate(.05);if(a.lot===room)max=Math.max(max,dist(a,t))
          }[route70(),edge,max,n,frame54(2)]''')
        assert end[0][:3]==['commons','commons','commons'] and end[0][-2:]==['',1] and end[1] and end[2]<.36 and end[4]==0,end
        print('PASS · lecture exit, walking handoff, reload en route, single arrival via Union door',flush=True)
    finally:page.close()


def run():
    page,q=city((385,835),True)
    try:
        q('''G.flags.biology=G.flags.motives=G.flags.rent=false;
        window.hello65=(id='nia')=>{endDialogue();const a=G.people[id];Object.assign(a,freeFoot({x:p.x+1.2,z:p.z}),{seated:false,lot:p.lot,visit:now()+2,where:'park'});a.bio.battery=93;return tryDialogue('talk',{id})};
        window.turn65=k=>{const d=dialogue,ans=d.choices.find(v=>v[1]===k);if(!ans)throw Error('Missing '+k);chooseLine(k,ans[0]);frame54(44);return d.line};hello65()''')
        page.locator('#dialogue footer button').first.tap();q('frame54(44)')
        assert q("[dialogue.choices.length,ui.length,!!dialogue.line,dialogue.tone]")==[3,0,True,'talk']
        page.locator('#dialogue footer button').nth(1).tap()
        d=q('''frame54(44);turn65('ask65:me');endDialogue();let v=relation('nia').story65;[v.id,v.out,gl.getError(),reload54(),relation('nia').story65.id]''')
        assert d[2:4]==[0,0] and d[0]==d[4],d
        assert q("advance(24,p);hello65();let r=relation('nia').story65;[turn65('story65').includes(incidents65[r.id][r.out+5]),r.closed,ui.length]")==[True,True,0]
        print('PASS · touch conversation, next-day callback after reload',flush=True)
        walk=q('''endDialogue();G.h=11.2;visitAt(L.college);syncNPCs(true);let b=G.people.mina;Object.assign(p,{x:b.x+.8,z:b.z});G.h=11.29;syncNPCs();const lead=journeys65.get(b)?.to;let delta=0;
        for(let k=0;k<1450&&journeys65.has(b);k++){worldTime+=.08;const old=coords(b);journeyStep65(b,.08);Object.assign(p,{x:b.x+.8,z:b.z});if(journeys65.has(b))delta=Math.max(delta,dist(old,b))}
        [lead,b.where,!!journeys65.has(b),delta]''')
        assert walk[:3]==['commons','commons',False] and .045<walk[3]<.3,walk
        print('PASS · followed Mina from class to the union',flush=True)
        life=q('''atSet54();const x=G.people.dante,y=G.people.zuri,r=relation(x.id,y.id);x.f.family=y.f.family='yes';x.purse=y.purse=500;
        Object.assign(r,{status:'Dating',trust:84,love:75,dates:5,since65:1});G.cash=50000;let tags=[];
        for(let i=0;i<24;i++){advance(24,p);if(!tags.includes(r.status))tags.push(r.status)}
        const n=r.child65;[tags,n,G.children.length,G.house.length,reload54(),relation('dante','zuri').child65,G.people.dante.afters.family]''')
        assert life[0]==['Dating','Engaged','Married'] and life[1] and life[2:5]==[0,1,0] and life[5]==life[1] and life[5] in life[6],life
        print('PASS · NPC commitment, marriage, adoption, independent child and save',flush=True)
        assert not errors,errors
    finally:page.close()

if __name__=='__main__':
    try:doorway();run()
    finally:browser.close();pl.stop()