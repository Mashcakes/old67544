"""Counter receipts and store deliveries share a clock, not an inventory."""
from cityChecks349 import open_city,pl,browser,errors
import sys


def supply():
    page,q=open_city(True);panel=page.locator('#panel');page.set_default_timeout(7700)
    def tap(n):panel.get_by_role('button',name=n).first.tap()
    def shot(n):
        if '--shots' in sys.argv:page.wait_for_timeout(440);page.screenshot(path='.tmp/'+n+'374.png')
    try:
        a=q('''rate=0;G.flags.motives=G.flags.weather=G.flags.rent=false;window.q374=l=>{const v=operation352(l);return [v.stock,v.till,available374(l),order374(l)?.units||0,dock374().log.length,fit349(),frame54()]};let dest=parcels.filter(l=>suitable352(l));let all=dest.map(l=>haul374(l).m);enter349('depot');show('place',{id:p.lot});[new Set(dest.map(tradeKey374)).size,all.every(m=>m>0&&m<6000),available374(L.salon)]''');assert a==[11,True,48],a
        tap('Freight desk');shot('receive');tap('Sort 24');a=q('''drain349();dockJob374(L.depot,'salon');[p.q.length,dock374().loaded,G.cash,dock374().inv.salon,fit349()]''');assert a==[0,1,8516,72,0],a
        q('''closeAll();window.store374=parcels.find(l=>suitable352(l)&&l.template==='salon');show('office352',{id:store374.id});start352(store374);current().arg.fn();0''');tap('Plan');tap('Order 12');tap('Confirm');assert q('q374(store374)')==[16,192,60,12,0,0,0]
        tap('Cancel shipment');tap('Cancel shipment');assert q('q374(store374)')==[16,300,72,0,0,0,0]
        tap('Order 12');tap('Confirm');shot('packing');a=q('''closeAll();let s=order374(store374);advance(s.leave-now()+.02);cancel374(store374,leased352(),s);let open=!!current();let r=reload54(),e=order374(store374);let first=q374(store374);advance(e.at-now()+.001);receive374();let b=reload54();[open,r,first,b,q374(store374)]''');assert a==[False,0,[16,192,60,12,0,0,0],0,[28,192,60,0,1,0,0]],a
        a=q('''let v=leased352();v.stock=3;v.till=800;advance(23.99-G.h);let left=v.stock,forecast=closing352(store374);advance(.03);let s=order374(store374);let auto=[s.auto,s.units===forecast.restock,v.stock===left,v.till===forecast.balance];let e=reload54();s=order374(store374);let when=s.at,t=5-(now()%24);advance(t-.031);let y=yardsOf372(L.depot)[0];G.works372=read372(G);G.works372.active[y.id]={id:y.id,start:now(),arrive:now()+.1,end:now()+2};G.works372.next=now()+2;advance(.15);let b=[s.delayed,s.at>when];advance(3);let r=reload54();[auto,e,b,r,dock374().log.length,leased352().stock===left+forecast.restock,dock374().log[0].auto,frame54()]''');assert a==[[True]*4,0,[True]*2,0,2,True,True,0],a
        print('PASS · 254 freight distances, 11 supply lines, paid dock work, reservation, refund, departure, reload, overnight automatic restock and actual depot hold')
    finally:page.close()


def receiving():
    page,q=open_city()
    try:
        a=q('''rate=0;G.flags.motives=G.flags.rent=G.flags.weather=false;let l=L.bodega;window.grocery374=l;G.h=23+59/60;G.bank=1000;let a=handUnit().data.apps;if(!appOn('Orders'))a.push('Orders');setStock(l.id,'water',1);setStock(l.id,'burrito',1);let s=shop214();Object.assign(s,{store:l.id,delivery:false,cart:{water:1,burrito:1},paid:true,drop:false});show('orders');let o=current().arg;let free=checkoutPrice(l,s.cart,false,4),small=checkoutPrice(l,{water:1},true,2),large=checkoutPrice(l,{groceries:3},true);o.quote214=free.total;placeCart(o);let pending=G.town.orders.length,b=reload54();advance(.05);let d=reload54(),v=G.town.orders[0];releaseOrder(v);releaseOrder(v);[pending,b,d,G.bank,stock(l.id,'water'),stock(l.id,'burrito'),free.fee+free.tip,small.fee===small.base374+2,large.fee===large.base374+2,large.small374,G.ship366.due.bodega>G.h,frame54()]''');assert a==[1,0,0,1000,1,0,0,True,True,0,True,0],a
        a=q('''let r=dock374(),t=G.ship366.due.bodega;let ready=basket91().filter(x=>x.ready);r.cold=0;advance(t-G.h+.05);let reduced=cost374('bodega','fruit')>1&&r.cases.bodega===0,hot=stock('bodega','burrito');advance(13-G.h);let n=Object.keys(r.cases).length;unload366();let a=reload54();[n,reduced,hot>0,a,Object.keys(dock374().cases).length,ready.length,ready.every(l=>Object.keys(l.cart).every(k=>orderCatalog(L[l.id]).includes(k))),frame54()]''');assert a==[37,True,True,0,37,6,True,0],a
        # The next front is seeded. Disabling weather forces Clear on each tick.
        a=q('''G.flags.weather=true;for(G.seed=1;G.seed<10000&&outlook72(6*G.day)!=='Rain';G.seed++);setFront72('Clear');advance(24.1-G.h);let h=G.ship366.due.bodega;let due=G.weather==='Rain'&&h===truck366(L.bodega,G.day,true);dock374().cold=140;let sum=sites366().reduce((s,l)=>s+demandCases374(l),0);let b=reload54();advance(14);[due,sum<=140,dock374().cold===140-sum,cost374('bodega','fruit')<1,b,frame54()]''');assert a==[True,True,True,True,0,0],a
        print('PASS · last water and hot food at 23:59, double cancel after midnight and two reloads, fees, six budget offers, 37 receiving stops, cold shortage and rain')
    finally:page.close()

if __name__=='__main__':
    try:supply();receiving();assert not errors,errors
    finally:browser.close();pl.stop()
