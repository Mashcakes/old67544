"""Harbor Mutual: event, invoice and payment are independent across saves."""
from cityChecks349 import open_city, pl, browser, errors

BASE='''rate=0;closeAll();G.flags.motives=G.flags.rent=false;G.parole.free=true;
window.house358=()=>asset358('home:'+homeId());
window.unit358=()=>asset358('auto:1');
window.case358=()=>harbor358().claims[0];
window.invoice358=(speed=31)=>{const c=unit358().car;worldTime+=1;impact(c,speed);const n=garagePrice((100-c.hp)*1.6);if(spend(n,'Vehicle repair'))repair290(c,100,n,'Tessa Respray');return case358()};
window.process358=(e=case358())=>{const a=caseAction358(e,'report'),b=caseAction358(e,'submit');advance(e.due-now()+.01);return [a,b,e.state,e.bill,e.payout]};
saveGame('baseline358',true);window.reset358=()=>{load54(store.json('baseline358'));rate=0;closeAll();};0'''

def coverage():
    page,q=open_city()
    try:
        q(BASE)
        a=q('''const before=G.cash+G.bank,base=quote358(unit358(),true),u=unit358();G.points+=2;const invalid=!bindPolicy358(base);G.points-=2;const p=bindPolicy358(base,true);let v=invoice358();const twice=!bindPolicy358(base),report=caseAction358(v,'report'),deadline=agenda227(G.day+7).some(t=>t.key==='loss:'+v.id);let send=caseAction358(v,'submit'),count=harbor358().docs.length;advance(.3);let z=reload54();v=case358();advance(v.due-now()+.001);let status=v.state,t=G.bank,credit=caseAction358(v,'accept'),again=caseAction358(v,'accept'),same=reload54();[invalid,twice,report,deadline,send,count,z,status,credit,again,same,case358().state,case358().payout===v.bill-p.deduct,G.bank-t===v.payout,G.cash+G.bank===before-base.total-p.deduct,frame54()]''')
        assert a==[True,True,True,True,True,1,0,'offer',True,False,0,'paid',True,True,True,0],a
        print('PASS · stale quote and duplicate bind refused, actual collision, calendar, receipt, review across reload, settlement exactly once')
        a=q('''reset358();let old=invoice358();let a=bindPolicy358(quote358(unit358(),true));let retro=caseAction358(old,'report');let c=unit358().car;G.task={ride:c.id,type:'partner351',partner351:{}};let excluded=invoice358();G.task=null;let r=process358(excluded),low=process358(invoice358(8));let late=invoice358();advance(48.1);let pending=canAppeal358(late),accept=caseAction358(late,'appeal'),retry=caseAction358(late,'appeal');advance(late.due-now()+.01);let amt=refund358(a),bank=G.bank;closeRisk358(a.ref,true);closeRisk358(a.ref,true);let x=reload54();let found=case358();[old.state,retro,r[2],!!excluded.exclude,low[2],pending,accept,retry,x,found.state,bank+amt===G.bank,caseAction358(found,'accept'),frame54()]''');assert a==['self',False,'denied',True,'denied',True,True,False,0,'offer',True,True,0],a
        print('PASS · no backdating, paid-use exclusion, deductible denial, late appeal once, unused full-day refund, open offer survives cancellation')
        a=q('''reset358();let a=bindPolicy358(quote358(unit358(),true,true),true);let paid=0;for(let i=0;i<5;i++){let v=invoice358(36);process358(v);if(v.state==='offer'){caseAction358(v,'accept');paid+=v.payout}}let t=reload54(),p=policy358(a.ref);G.day=p.until-1;G.h=23.98;const estimate=nightLedger().policies,q=quote358(unit358(),true,true,true);let old=G.cash+G.bank;advance(.04);let next=policy358(a.ref);const delta=old-G.cash-G.bank;G.day=next.until-1;G.h=23.98;G.bank=G.cash=0;advance(.04);[t,paid,p.limit,p.spent,q.total,delta,p.state,next.prior===p.id,next.state,!!policy358(a.ref),estimate<=q.total,G.bank>=0&&G.cash>=0,frame54()]''');assert a[:4]==[0,145,145,145] and a[4]==a[5] and a[6:]==['expired',True,'lapsed',False,True,True,0],a
        print('PASS · aggregate policy limit, new rate on renewal, insufficient funds lapse, no overdraft')
        a=q('''reset358();let garage=house358(),x=bindPolicy358(quote358(garage,true));enter349(homeId());let f=G.room.fs.find(f=>hazards289.includes(f.k));f.condition=0;G.flags.accidents=true;failure289(f);let r=reload54();let e=case358();let sign=e.part===stamp315(appliance289(G.fire289.call));let item=appliance289(G.fire289.call);G.fire289.call=null;G.inv.parts=1;finishFurn({option:'repair',duration:.5,label:'Repair'},item);let y=process358(e);[sign,item.condition,r,y,e.policy===x.id,frame54()]''');assert a==[True,100,0,[True,True,'offer',29,25],True,0],a
        a=q('''reset358();let l=parcels.find(l=>suitable352(l)&&l.template==='salon');show('office352',{id:l.id});start352(l);current().arg.fn();closeAll();let v=operation352(l);let x=asset358('shop:'+l.id),p=bindPolicy358(quote358(x,true));v.quality=23;v.auto=false;advance(13.01);let active=!!case358(),r=reload54();v=operation352(l);let before=v.till;action352(l,v,'service');current().arg.fn();let e=case358(),cost=before-v.till;let claim=process358(e);[active,r,cost,claim,v.quality,!!get358(p.id),frame54()]''');assert a==[True,0,72,[True,True,'offer',72,60],100,True,0],a
        print('PASS · home fire, spare part consumed and paid repairs, operating counter failure, receipt from the till')
        a=q('''reset358();const s=G.cash;body120(p);show('health',{tab:'cover120'});enroll120(2);current().arg.fn();let b=body120(p);const charge=n=>{const f=rate120(b,n);claim120(b,f,'Mercy visit');return f.cost};let prices=[charge(150),charge(600),charge(200)];let e=reload54();b=body120(p);let m=b.claims.at(-1);let leg=read358({policies:[null,{id:1300,owner:'me',ref:'abc'}],claims:[false],docs:[42]},G);[prices,G.cash===s-76,e,m.ded358,m.tier358,b.oop358,b.deduct,rate120(b,200).cost,rate120(null,310).cost,leg.claims.length+leg.policies.length+leg.docs.length,frame54()]''');assert a==[[33,47,0],True,0,12,2,80,0,0,310,0,0],a
        print('PASS · legacy Health enrollment, out-of-pocket cap, itemized claims across reload, self-pay and malformed import')
    finally:page.close()
if __name__=='__main__':
    try:coverage();assert not errors,errors
    finally:browser.close();pl.stop()
