"""Walk to the real rear pads, edit fittings, work, move house and reload."""
from cityChecks349 import open_city,pl,browser,errors

def run():
    pg,q=open_city(True);panel=pg.locator('#panel')
    def tap(s):panel.get_by_role('button',name=s).first.tap()
    try:
        a=q('''rate=0;G.flags.rent=G.flags.biology=G.flags.motives=false;window.arrive392=id=>{closeAll();if(inBay212())garageDoor212(true);if(p.lot)exitLot();if(id!=='home')G.property.deeds[id]='house';G.property.home=id;applyTitles();enter349(id);garageDoor212();camMode=3;};arrive392('home');openBuild();[inBay212(),!!hold392(),private392(),fit349(),frame54()]''');assert a==[True,True,False,0,0] and not panel.get_by_role('button',name='Fit workbench').count(),a
        q('''arrive392('addr20');const c=G.cars.find(t=>t.own);Object.assign(c,{stored:true,removed:true,type:15});G.grid114.plug212=c.id;handleKey('b');0''');tap('Fit workbench');tap('Swap sides');assert 'Disconnect' in panel.inner_text()
        q('G.grid114.plug212=0;redraw();0');tap('Slate epoxy');assert 'Move vehicles out' in panel.inner_text();tap('Concrete');tap('Review ·');assert '<' not in panel.inner_text();tap('Install ·');a=q('''queueTick(.05);cancel159(0);[G.cash,current392().rail[1].k,frame54()]''');assert a==[8500,'counter',0],a
        q('openBuild();0');tap('Fit workbench');tap('Swap sides');tap('Review ·');tap('Install ·');a=q('''drain349();[G.cash,current392().rail[0].k,near392(),fit349(),frame54()]''');assert a==[8267,'bench',0,0,0],a
        tap('Use');tap('Start ·');a=q('''let n=material240('parts'),v=p.q[0].live;v.answer=v.right;drain349();[G.cool.tray240,material240('parts')-n,frame54(),reload54(),near392(),current392().rail[0].k,frame54()]''');assert a==[1,1,0,0,0,'bench',0],a
        q('openBuild();0');tap('Open');a=q('''drain349();let a=G.inv.snack;stowAtHome('snack',false);let b=[a-G.inv.snack,G.carry.shelf.snack,shelf392(),fit349()];stowAtHome('snack',true);[...b,G.inv.snack-a,frame54()]''');assert a==[1,1,True,0,0,0],a
        print('PASS · shared lock, plugged EV, floor interlock, cancel, swap, workbench, materials, shared stock, reload')
        a=q('''let steps=[];for(const id of ['addr20','addr2','addr471']){arrive392(id);const a=unit216();for(let j=bays212().length;j<a.count;j++){const car=makeCar(nextCarId(),0,0,0,0,'#334477',true);car.stored=car.removed=true;G.cars.push(car)}G.grid114.depot216=[];const bays=bays212();steps.push([a.count,bays.length,!!path392(0),!!path392(1),bays.every(b=>[0,1].every(i=>gap212(b,rail392(i,true))>.335)),frame54()])}steps''');assert a==[[n,n,True,True,True,0] for n in [1,2,3]],a
        a=q('''for(const c of G.cars)if(c.own)c.stored=false;const old=current392().rail[0].k;openBuild();[old,!!bays212().length,fit349()]''');assert a==['rack',False,0],a
        tap('Slate epoxy');tap('Review ·');tap('Install ·');a=q('''drain349();let k=current392().floor;arrive392('addr20');let e=reload54();let sold=readTitles({...G.property,deeds:{addr471:'house'},home:'addr471'});[k,G.cash,e,current392().rail[0].k,!sold.garage392.addr20,sold.garage392.addr471.floor,frame54()]''');assert a==[1,8105,0,'bench',True,1,0],a
        print('PASS · one, two and three loaded bays, reachable pads, empty slab, installations follow deed not person, sold deed ignored')
    finally:pg.close()

if __name__=='__main__':
    try:run();assert not errors,errors
    finally:browser.close();pl.stop()
