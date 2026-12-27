"""Home action to physical curb, bank, portal, route day, compost desk, calendar."""
from cityChecks349 import open_city,pl,browser,errors
import sys


def life():
    page,q=open_city(True);panel=page.locator('#panel');page.set_default_timeout(8800)
    def tap(n):panel.get_by_role('button',name=n).first.tap()
    def shot(n):
        if '--shots' in sys.argv:page.wait_for_timeout(330);page.screenshot(path='.tmp/'+n+'373.png')
    try:
        a=q('''G.flags.motives=false;rate=0;let lots=parcels.filter(l=>l.parcel.type==='house').concat(L.home);let v=spot373();Object.assign(p,{x:v.x,z:v.z+1.3,lot:'',a:0});let near=prompts().find(r=>r[1]==='Trash & recycling');let b=houseCost91();[lots.length,lots.every(spot373),!!near,!canStand(v),canStand(homeLot().entry),b.total===b.base+b.power+b.water-b.credit+b.waste,frame54()]''');assert a==[280,True,True,True,True,True,0],a
        q('''enter349('home');G.bank=100;G.flags.rent=false;G.weather='Clear';let w=trash373();w.inside.food=4;G.inv.water=1;useItem('water');show('objects');0''');tap('Trash & recycling');shot('sort')
        for title in ('trash','recycling','organics'):
            tap('Carry out '+title)
            a=q('''const k=carry498.key;exitLot();closeAll();const v=cart498(k);let z=[1.12,-1.12,.86,-.86].map(d=>({x:v.x,z:v.z+d})).find(x=>canStand(x,.32));Object.assign(p,z);
            const right=nearCart498()?.right;handleKey('e');enter349('home');show('objects');[!!z,right,!carry498,frame54(0)]''')
            assert a==[True,True,True,0],a
            tap('Trash & recycling')
        a=q('''let end=drain349(),w=trash373();[end[0],load373(w.inside),load373(w.out),w.out.blue,agenda227(4).some(t=>t.key==='waste373'),fit349()]''');assert a==[0,0,7,2,True,0],a
        tap('Collection service');shot('service');tap('Extra pickup');tap('Pay $12');assert q('G.bank===88&&trash373().extra===33');tap('Cancel pickup');tap('Refund $12');assert q('G.bank===100&&!trash373().extra');tap('Extra pickup');tap('Pay $12');a=q('''let a=reload54();advance(33.02-now());let w=trash373();route373();let b=reload54();[a,w.log.length,w.log[0].extra,w.log[0].food,w.out.food,w.compost,b,trash373().compost,G.bank,frame54()]''');assert a==[0,1,True,4,0,1,0,1,88,0],a
        q('''enter349('publicWorks');G.grid114.roots=48;show('place',{id:p.lot})''');tap('Sanitation desk');tap('Redeem for home garden');a=q('''let end=drain349();chore373(true);[end[0],G.grid114.roots>60,trash373().compost,p.q.length,fit349(),frame54()]''');assert a==[0,True,0,0,0,0],a
        print('PASS · 280 placements, curb collision, kitchen packaging, sort, calendar, prepaid extra collection, cancellation, voucher across two reloads, real depot')
    finally:page.close()


def routes():
    page,q=open_city()
    try:
        a=q('''rate=0;G.flags.rent=G.flags.motives=G.flags.weather=false;G.parole.free=true;G.bank=25;window.w=trash373();w.extra=33;w.auto=false;w.inside.trash=35;let clean=G.room.clean;advance(33.01-now());let empty=G.bank===37;advance(81.5-now());let missed=w.log[0].miss&&w.served===4;route373();let n=w.log.length;w.auto=true;advance(7*24);[empty,missed,n,w.log.length,w.log[0].trash,w.out.trash,w.inside.trash>0,G.room.clean<clean,reload54(),trash373().log.length,frame54()]''');assert a==[True,True,2,3,32,0,True,True,0,3,0],a
        a=q('''let original=G.property.home,l=parcels.find(l=>l.parcel.type==='house'&&mod(l.i+l.j*3,5)===4);G.property.home=l.id;let d=time373(19),e=time373(20);G.property.home=original;let v=read373(G,{out:{food:103},extra:Infinity,log:[null]});[d,forDay(e),v.out.food,v.extra,v.log.length]''');assert a==[0,20,18,0,0],a
        print('PASS · empty paid stop refunded once, missed manual stop, overflow, limited cart, automatic weekly collection, holiday delay, malformed import')
    finally:page.close()

if __name__=='__main__':
    try:life();routes();assert not errors,errors
    finally:browser.close();pl.stop()
