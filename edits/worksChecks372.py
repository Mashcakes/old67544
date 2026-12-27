"""Fenced utility yards, actual contacts, browser, city reports and meter continuity."""
from cityChecks349 import open_city,pl,browser,errors
import sys


def check():
    page,q=open_city(True);panel=page.locator('#panel');page.set_default_timeout(8000)
    def tap(t):panel.get_by_role('button',name=t).first.tap()
    def shot(t):
        if '--shots' in sys.argv:page.wait_for_timeout(310);page.screenshot(path='.tmp/'+t+'372.png')
    try:
        a=q('''G.flags.motives=false;rate=0;window.yard=supply164(homeLot(),false);window.gate=L[yard.id];
         const list=worksPlots114.map(y=>{let l=L[y.id],c=G.cars.find(c=>c.own);visitAt(l);show('place',{id:l.id});const safe=!/demand|addresses served|load|flow\\.state/i.test($('panel').innerText);closeAll();return safe&&byGate372(y)&&blockedAt(c,y.x,y.z+4.4*y.face,y.face<0?PI:0,[])?.yard372===y&&!frame54()});
         enter349('home');show('place',{id:gate.id});[list.length,list.every(Boolean),!byGate372(yard),!$('panel').innerText.includes('Damage enclosure'),fit349()]''');assert a==[12,True,True,True,0],a
        q('''closeAll();exitLot();visitAt(gate);show('place',{id:gate.id})''');shot('gate');tap('Use call box');assert q("drain349()[0]===0&&$('panel').innerText.includes('Gate office')")
        tap('Damage enclosure');tap('Cancel');assert q('!ticket372(yard)')
        q('''closeAll();let s=shop214();Object.assign(s,{store:'bodega',cart:{water:1},paid:true,drop:true,delivery:true});G.bank=1500;setStock('bodega','water',6);handUnit().data.apps.push('Orders');show('orders');let o=current().arg;o.quote214=checkoutPrice(L.bodega,s.cart,true).total;placeCart(o);window.first372=G.town.orders[0].ready;window.paid372=G.bank;closeAll();show('place',{id:gate.id})''')
        tap('Damage enclosure');tap('Damage enclosure');a=q('''drain349();let e=ticket372(yard);window.worksEnd=e.end;[outage114(),phoneLoss225(.5),!serviceOpen(L.bodega),G.local.log.at(-1).kind,!break372(yard),G.town.orders[0].ready>first372,G.bank===paid372,frame54()]''');assert a==[1,.5,True,'Public property vandalism',True,True,True,0],a
        a=q('''handUnit().data.charge=0;open372();let blocked=$('panel').innerText.toLowerCase().includes('charge required');closeAll();handUnit().data.charge=50;show('contacts',{tab:'services'});[blocked,$('panel').innerText.includes('Palm Current'),fit349()]''');assert a==[True,True,0],a
        tap('Palm Current');tap('Report interruption');panel.locator('.links372').get_by_text('Network').tap();shot('network');a=q('''let e=ticket372(yard),end=e.end;report372(yard,e);[online372(),here84(current().arg).section,$('panel').querySelectorAll('.row372').length,e.filed,end<worksEnd,e.end===end,fit349(),frame54(),reload54(),ticket372(yard).filed,outage114()]''');assert a==[True,'network',12,True,True,True,0,0,0,True,1],a
        a=q('''let end=ticket372(yard).end;advance(.4);let shot=frame54();advance(end-now()+2);clock372();[shot,serviceOpen(L.bodega),outage114(),reload54(),G.works372.log.length,!!G.works372.log[0].mins,G.town.orders.length,G.bank===paid372,G.carry.shelf.water,frame54()]''');assert a==[0,True,0,0,1,True,0,True,1,0],a
        print('PASS · 12 fenced yards, intercom, cancel, timed vandalism, district interruption, frozen QuickCart payment, report, restoration and delivery across reloads')
    finally:page.close()


def collision():
    page,q=open_city();panel=page.locator('#panel');page.set_default_timeout(8500)
    try:
        a=q('''rate=0;G.flags.motives=false;let c=G.cars.find(c=>c.own),y=yardsOf372(homeLot())[1],l=L[y.id];visitAt(l);Object.assign(c,{x:l.x,z:l.z,a:y.face>0?0:PI,ai:false,stored:false,removed:false,s:14});p.ride=c.id;Object.assign(p,coords(c));let hit=blockedAt(c,y.x,y.z+4.4*y.face,c.a,[]);resolveHit(c,hit,4);let gentle=!ticket372(y);resolveHit(c,hit,14);let e=ticket372(y);[gentle,e.collision,G.local.log.at(-1).kind,G.local.log.at(-1).registered,phoneLoss225(.5),loss372(now()+.5,true),outage114(),frame54()]''');assert a==[True,True,'Municipal property collision',True,0,.5,2,0],a
        print('PASS · water service: actual pad collider, scrape vs collision, recorded review, laundry paused, power still available')
    finally:page.close()
    page,q=open_city();panel=page.locator('#panel')
    try:
        q("enter349('home');show('computer')");panel.get_by_role('button',name='Internet',exact=True).first.click()
        a=q('''let o=current().arg;[...['','/network','/repairs','/garden'].map(k=>{netSearch43(o,'flow.state'+k);return online372()&&!!$('windowPane83')?.querySelector('.links372')&&!fit349()}),frame54()]''');assert a==[True]*4+[0],a
        print('PASS · active computer and all four Palm Current pages in the desktop browser')
    finally:page.close()

if __name__=='__main__':
    try:check();collision();assert not errors,errors
    finally:browser.close();pl.stop()
