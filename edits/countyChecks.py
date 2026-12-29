"""County regression: road clearance, order lifetime, connected floors and guests."""
from filmChecks import city, browser, pl, errors


def run():
    a,q=city((389,828),True)
    try:
        assert q('''[localStops67.length,estates67.length, Object.values(L).filter(l=>l.parent67).length,
        Object.keys(stands67).every(id=>{const l=L[id],t=l.lane;for(let j=-25;j<25;j+=.4)if(blockedAt(G.cars[0],t.x,l.bounds.z+j,t.a,[]))return false;return true})]''')==[16,8,26,True]
        q('''window.go67=(l,c=G.cars[0])=>{closeAll();p.lot='';Object.assign(c,l.lane.first,{s:0,a:l.lane.a,ai:false,own:true});p.ride=c.id;Object.assign(p,coords(c));updateHUD();handleKey('e')};G.h=11;go67(L.addr983)''')
        assert q("[current()?.id,$('panel').clientWidth===$('panel').scrollWidth]")==['window67',True]
        a.get_by_role('button',name='Honey biscuit',exact=False).first.tap()
        order=q('''const w=G.cash;[!!ticket67(),reload54(),!!ticket67(),G.cash-w,ticket67()?.pick]''')
        assert order==[True,0,True,0,2],order
        cost=q('''let l=L.addr983,c=car(),cash=G.cash;Object.assign(c,l.lane.last);Object.assign(p,coords(c));p.need.food=15;fulfill67(l,2,true);let cost=cash-G.cash;advance(.053);fulfill67(l,2,true);fulfill67(l,2,true);[cost,cash-G.cash,ticket67(),p.need.food>26||!!p.meal514]''')
        assert cost==[0,6,None,True],cost
        assert q('''go67(L.addr963);order67(L.addr963,1);advance(.51);[!!ticket67(),gl.getError()]''')==[False,0]
        print('PASS · clear lanes, touchscreen order, save, early/duplicate/expired collection',flush=True)
        a.close();a,q=city()
        tour=q('''G.h=14;const l=L.addr970;visitAt(l);Object.assign(p,l.entry);enterLot(l.id,false,true);closeAll();handleKey('v');[frame54(64),p.lot,reload54(),hasAccess(L[p.lot]),roomFurniture().some(x=>x.k==='bed2'),handleKey('e'),frame54(64),p.lot]''')
        assert tour==[0,'addr970Up',0,True,True,None,0,'addr970'],tour
        guest=q('''exitLot();G.day=6;G.h=15.42;G.weather='Clear';const l=weekendHome67(G.day);Object.assign(p,poolDeck67(l.villa.pool));syncNPCs(true);frame54(2);const visit=people().filter(a=>a.where===l.id);return67: {let t=l.villa.pool;handleKey('e');const glErr=frame54(232),n=surf.pool?.lengths;handleKey('e');frame54();G.weather='Rain';[glErr,visit.length,n,inSurf(),openPool(t),nightsOn().some(v=>v.backyard)]}''')
        assert guest[0]==0 and guest[1]>=2 and guest[2:]==[1,False,False,False],guest
        print('PASS · tour, stairs, save upstairs, private pool, weekend guests, weather',flush=True)
        assert not errors,errors
    finally:a.close()


if __name__=='__main__':
    try:run()
    finally:browser.close();pl.stop()
