"""Business desk: exercise game inputs, the clock, real save serializer and property ledger."""
from cityChecks349 import open_city, errors, pl, browser
import sys


def run():
    page,q=open_city(True);panel=page.locator('#panel')
    def press(s): panel.get_by_role('button',name=s).first.tap()
    def snap(s):
        if '--shots' in sys.argv:
            page.wait_for_timeout(480);page.screenshot(path='.tmp/'+s+'352.png')
    try:
        x=q('''G.flags.motives=G.flags.rent=false;G.flags.autonomy=G.flags.lifeSimSchedules=true;
          window.sites=parcels.filter(l=>suitable352(l));window.salon=sites.find(l=>l.template==='salon');window.report352=()=>operation352(salon);
          window.sign352=l=>{closeAll();show('office352',{id:l.id});start352(l);current().arg.fn();closeAll();return operation352(l)};
          window.confirm352=()=>{if(current()?.id==='confirm')current().arg.fn()};
          saveGame('preDesk352',true);show('deed',{id:salon.id});[sites.length,sites.every(l=>serviceOpen(l,openHour352(l)+3.99)),new Set(sites.map(l=>l.template)).size,fit349()]''');assert x==[254,True,11,0],x
        press('Lease a counter');press('Review lease');press('Cancel');assert q('!report352()&&G.cash===8500')
        press('Review lease');press('Sign lease');snap('start')
        x=q('''let v=report352(),s=G.cash,r=estimate352(salon);[v.lease,v.first,v.end,ownedLots().length,G.cash===8500-r.total,!!startIssue352(sites[0]),fit349(),!G.town.loan]''');assert x==[True,1,7,0,True,True,0,True],x
        press('Plan');press('Premium');press('2');press('Order 12');press('Confirm');press('Promote');press('Confirm');snap('plan')
        # 374: orders encumber the till now but can't be sold until the delivery arrives.
        x=q('''let v=report352();[v.price,v.team,v.stock,order374(salon).units,v.till,v.expenses,v.ad,fit349()]''');assert x==[2,2,16,12,150,42,2,0],x
        assert 'Payroll shortfall' in panel.inner_text()
        press('Books');press('Fund till');press('Confirm');snap('books');press('Today')
        x=q('''let l=enter349(salon.id);let v=report352();show('office352',{id:l});[l===salon.id,counterOpen(salon),v.till,fit349()]''');assert x==[True,True,300,0],x
        press('Cover the counter');x=q('''let t=p.q[0].live.detail, s=drain349(),v=report352();help352(salon,v);[!!t,s[0],p.q.length,!!v.good,v.rep,v.help,Math.round(G.h*60)]''');assert x==[True,0,0,True,70,1,705],x
        x=q('''let v=report352(),state=JSON.stringify(v),a=closing352(salon);for(let i=0;i<25;i++)dailyIncome();let ok=state===JSON.stringify(v);advance(1.5);let r=v.lock;let people=v=>v.lock.wids.filter(k=>k>=0).map(k=>walkers.find(a=>a.wid===k));let active=people(v);let cash=active.map(a=>a.local250.r.cash),t=v.till,u=v.stock;clock352();let balance=v.till===t&&u===v.stock;let e=reload54();let newer=report352();let same=JSON.stringify(cash)===JSON.stringify(people(newer).map(a=>a.local250.r.cash));let duty=people(newer).every(a=>agenda250(a).place===salon.id&&a.local250.r.desk352===G.day);[ok,r.team,r.names.length,active.length>0,balance,e,same,duty,newer.expenses,newer.till===300-r.pay-r.fixed,newer.stock===28-r.sold]''');assert x==[True,2,2,True,True,0,True,True,42,True,True],x
        q("show('office352',{id:salon.id})");snap('shift');press('Books');assert panel.get_by_role('button',name='End lease').is_disabled();press('Plan');press('Standard');press('1')
        x=q('''closeAll();let v=report352(),due=closing352(salon);let s=v.stock;pickup352(salon);let hit=closing352(salon),m=G.cash;advance(23.98-G.h);let a=reload54();advance(.06);let r=G.ops352.history[0],b=reload54();[due.price,due.team,hit.profit-due.profit,hit.orders,r.customers===hit.sold,r.payout===hit.payout,G.cash-m===r.payout,r.profit===r.sales-r.pay-r.fixed-r.supplies,report352().profit===r.profit,G.ops352.history.length,a,b]''');assert x==[2,2,6,1,True,True,True,True,True,1,0,0],x
        print('PASS · 254 sites, 11 sectors, touch, approval, capital, owner shift, labor by actor id, stock, pickup, shift lock, reload and one payout')
        x=q('''let v=report352(),fee=v.fee;advance(6*24);let history=G.ops352.history;let profit=history.reduce((a,b)=>a+b.profit,0);[G.day,history.length,new Set(history.map(e=>e.day)).size,!leased352(),G.cash+G.bank===8500-fee-42+profit,frame54()]''');assert x==[8,7,7,True,True,0],x
        print('PASS · 7-day lease end, inventory buyback, profit net of prepaid rent, ads and operating costs; no leaked balance')
        x=q('''load54(store.json('preDesk352'));let l=sites[0];G.property.deeds[l.id]='shop';applyTitles();let old=rentalReturn(l);let v=sign352(l);let income=titleIncome()===closing352(l).payout;v.till=4;let forecast=closing352(l);v.till=300;let w=v.stock;v.stock=0;let no=closing352(l);v.stock=w;v.quality=12;let quality=closing352(l);action352(l,v,'service');confirm352();let spent=v.expenses;stop352(l,v);confirm352();let r=reload54();let now=rentalReturn(l);advance(24-G.h+.01);[income,forecast.note,no.note,quality.note,spent,r,now,rentalReturn(l)===old,!!operation352(l),G.ops352.history.length,G.cash===8500-72,frame54()]''');assert x==[True,'Payroll shortfall','Out of supplies','Equipment offline',72,0,0,True,False,0,True,0],x
        x=q('''load54(store.json('preDesk352'));let v=sign352(salon);v.till=-123;v.team=9;v.stock=200;v.lock={day:1,pay:23};G.ops352.units.park={...v,id:'park'};G.ops352.units[sites[0].id]={...v,id:sites[0].id};let e=reload54();let b=leased352();[e,Object.keys(G.ops352.units).length,b.till,b.stock,b.team,!!b.lock,frame54()]''');assert x==[0,1,0,120,3,False,0],x
        print('PASS · passive payout replacement & resumption, payroll/stock/equipment holds, malformed imports, one lease only')
    finally:page.close()


if __name__=='__main__':
    try:run();assert not errors,errors
    finally:browser.close();pl.stop()
