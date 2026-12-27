"""Property, walking, real fixtures and save/load at every landing. Run after assembly."""
from filmChecks import city,pl,browser,errors
import sys


def tour():
    page,q=city((377,820),True);page.set_default_timeout(4620);panel=page.locator('#panel')
    def tap(name):panel.get_by_role('button',name=name,exact=True).first.tap()
    def shot(tag):
        if '--shots' in sys.argv:page.wait_for_timeout(206);page.screenshot(path='.tmp/'+tag+'257.jpg',quality=88)
    try:
        survey=q('''G.flags.motives=G.flags.socialEvents=G.flags.traffic=G.flags.biology=G.flags.rent=false;trafficTick(.05);closeAll();
        const roots=Object.values(L).filter(l=>l.floors246&&!l.parent67),bad=[],seen=new Set(),plans=new Set();
        for(const l of roots){let bath=false;
          if(!l.villa&&!l.n.includes(String(streetNo257(l))))bad.push(l.id+' number');
          for(const [n,id] of l.floors246.entries()){
            const floor=L[id],fs=roomFurniture(id),issues=pathProblems(fs),wc=fs.some(f=>f.k==='toilet');
            if(seen.has(id)||floor.level246!==n||n&&(publicStop(floor)||floor.down246!==l.floors246[n-1]||house246(floor)!==l)||n+1<l.floors246.length&&floor.up67!==l.floors246[n+1])bad.push(id+' stairs');
            if(issues.cut||issues.bad.length||fs.length!==floor.layout67.split(' ').length||fs.some((f,i)=>!canPlace(fs,f,i)))bad.push(id+' footprint');
            if(wc&&!fs.some(f=>f.k==='sink'))bad.push(id+' sink');bath||=wc;seen.add(id);
            const plan=fs.map(f=>[f.k,f.i,f.j,f.r].join(':')).join(' ');if(plans.has(plan))continue;plans.add(plan);
            for(const f of fs)if(!structure257(f)&&f.k!=='rug'&&!roomPath({...p,...door,lot:id},f))bad.push(id+' '+f.k)
          }
          if(!bath)bad.push(l.id+' bath')
        }
        [roots.length,seen.size,plans.size,bad.slice(0,4),street246(L.addr931),gl.getError()]''')
        assert survey[:2]==[433,865] and not survey[3] and survey[4].startswith('2031 ') and not survey[5],survey
        print('PASS · addresses, floors, unique room paths',*survey[:3],flush=True)
        home=q('''const l=L.addr931;G.property.deeds.addr931=G.property.deeds.addr971=G.property.deeds.addr970='house';applyTitles();
        visitAt(l);enterLot(l.id);closeAll();window.floors257=l.floors246;
        window.trip257=(key='')=>{if(key)handleKey(key);let floors=[],tasks=[],n=0;
          while(!ui.length&&(p.q.length||auto484||walkTarget)&&n++<1500){if(floors.at(-1)!==p.lot)floors.push(p.lot);let q=p.q[0];if(q&&tasks.at(-1)!==q.kind)tasks.push(q.kind);simulate(.05)}
          return [floors,tasks,p.lot,p.q.length,current()?.id,frame54(0)]};
        window.visit257=i=>{const l=L[p.lot];return [floors257[i]===l.id&&l.id===G.access.id,hasAccess(l),ownerKey(l),$('status').innerText.startsWith(i+1+'F · '),dist(p,door)<.04,gl.getError()]};
        window.ask257=id=>{show('property');changeResidence(L[id])};window.furn257=()=>G.room.fs.map(f=>[f.k,f.r,f.i,f.j,f.upgrade,f.condition,f.col]);
        openFloors246(l);furn257()''')
        tap('4F');panel.get_by_role('button',name='Select Computer desk · J1',exact=True).tap();shot('desk')
        assert q("$('panel').scrollWidth-$('panel').clientWidth")==0
        tap('Visit 4F');result=q('trip257()');assert result==[['addr931','addr931Up','addr931F3','addr931F4'],['listen'],'addr931F4',0,'object',0],result
        assert 'COMPUTER DESK' in panel.inner_text()
        q("closeAll();p.need.bladder=2;show('objects')");tap('Restroom · 3F')
        result=q("[trip257(),p.need.bladder]");assert result==[[['addr931F4','addr931F3'],['listen','toilet','sink'],'addr931F3',0,None,0],100],result
        check=q('''let f=closestFixture(['sink']);f.condition=67.375;f.upgrade=1;keepFixture246(f);pinLocation(L[p.lot]);const v=G.pin.id;climb246(floors257[0]);[v,trip257(),reload54(),visit257(0)]''');assert check==['addr931',[['addr931F3','addr931Up','addr931'],['listen'],'addr931',0,None,0],0,[True]*5+[0]],check
        print('PASS · touch plan, three consecutive flights, object panel, actual toilet, sink, GPS to street',flush=True)
        def check(i,key):
            result=q(f'''[trip257('{key}'),reload54(),visit257({i})]''')
            assert not result[0][-1] and result[1:]==[0,[True]*5+[0]],result
        for i in (1,2,3):check(i,'v')
        for i in (2,1,0):check(i,'e')
        out=q("[trip257('e'),dist(p,L.addr931.entry)<1.25]");assert out[0][2]=='' and out[1],out
        q("visitAt(L.home);enterLot('home');closeAll();ask257('addr931')");tap('Move in');q('closeAll()')
        for i in (1,2,3):check(i,'v')
        q("ask257('addr971')");tap('Move in');out=q("closeAll();[trip257('v'),reload54(),homeId(),p.lot,furn257()]");assert out[1:]==[0,'addr971','addr971Up',home],out
        q("ask257('addr931')");tap('Move in');out=q('''closeAll();climb246('addr931F3');let trip=trip257(),e=reload54(),f=closestFixture(['sink']);[trip,e,visit257(2),f.condition,f.upgrade,furn257(),gl.getError()]''');assert out[1:]==[0,[True]*5+[0],67.375,1,home,0],out
        legacy=q('''let v=JSON.parse(encode147());v.property.fixtures246.addr970Up={'4:plant':[71.25,1]};const e=load54(v),fs=roomFurniture('addr970Up'),f=fs.find(t=>t.k==='plant');[e,f.condition,f.upgrade,fs.filter(v=>v.k==='toilet').length,gl.getError()]''');assert legacy==[0,71.25,1,1,0],legacy
        print('PASS · 1F–4F both ways, exit, reload at each landing, two moves, old fixture migration and furnishing identity',flush=True)
    finally:page.close()

if __name__=='__main__':
    try:tour();assert not errors,errors
    finally:browser.close();pl.stop()
