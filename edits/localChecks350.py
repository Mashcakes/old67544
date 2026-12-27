from cityChecks349 import open_city,errors,browser,pl
import sys

def local():
    page,q=open_city(True); panel=page.locator('#panel')
    def snap(label):
        if '--shots' in sys.argv:page.wait_for_timeout(380);page.screenshot(path='.tmp/'+label+'.png')
    def tap(n):panel.get_by_role('button',name=n).first.tap()
    try:
        x=q('''show('work');[Object.keys(careers).length,jobs350.length,!!walkers.find(a=>a.local250?.role350),fit349()]''');assert x==[53,9,True,0],x
        tap('Explore local shifts');snap('local350');assert q("[current().arg.sector,fit349()]")==['city350',0]
        x=q('''let id='salon';G.day=boardTime(id).day;enter349(id);show('hiring',{id});[!!canInterview(id),onboardNeeds(id).length,fit349(),frame54()]''');assert x==[True,2,0,0],x
        snap('salon350');tap('Start interview');assert q("drain349();!!jobOffer('salon')")
        assert panel.get_by_role('button',name='Accept offer').is_disabled()
        q("Object.assign(residentCard(),{card:true,social:true});redraw(true)");tap('Accept offer');x=q("drain349();[p.job?.id,shiftReady(p.job),current()?.id,fit349()]");assert x==['salon',True,'shift',0],x
        snap('signed350');tap('Work on the floor')
        x=q('''for(let i=0;i<50;i++){worldTime+=.08;queueTick(.08)}const b=saveDuty159(),t=p.q[0].live.detail;let r=reload54();let ok=t===p.q[0].live.detail;drain349();let f=p.workbook.slips.at(-1);[!!b,ok,r,f.id,f.hours,f.grade,f.extra,p.job.last===G.day,shiftReady(p.job),reload54(),p.workbook.slips.length]''');assert x==[True,True,0,'salon',4,3,20,True,False,0,1],x
        print('PASS · touch, document check, salon interview, signed offer, interrupted floor work, 4h, graded pay once')
        # Test each posting with the same worker, not ten shifts without rest.
        x=q('''saveGame('shiftBaseline350',true);jobs350.map(id=>{load54(store.json('shiftBaseline350'));G.day=8;enter349(id,10);p.job={id,level:0,perf:22,last:0,days:0,vac:1,miss:0};startContract50(p);floorCareer(p.job);let t=p.q[0]?.live?.detail,amt=p.workbook.slips.length;const s=drain349();let f=p.workbook.slips;if(f.length===amt)return [id,s,t,$('toast').innerText];return[id,f.at(-1).grade,f.at(-1).hours,f.at(-1).pay>careers[id][4],+G.h.toFixed(3),frame54()]})''');assert all(v[1:]==[3,4,True,14,0] for v in x),x
        print('PASS ·',len(x),'jobs, each with field stations, handoff and complete shift')
        x=q('''let a=G.people.bea;Object.assign(a,{visit:0,where:'shelter',lot:'shelter',ward:0,ride:0});let d=DEF[a.id];G.h=10;G.day=22;Object.assign(a.job,{level:0,perf:80,last:0});a.skills.cleaning=4;a.attend350=null;attend350(a,d,.5);let r=reload54();a=G.people.bea;let v=a.attend350.hours;a.visit=0;G.h=14;attend350(a,d,4);let pay=settle350(a,d);[r,Math.round(v*60),pay>0,settle350(a,d),a.job.level,a.workbook.slips.at(-1).hours,frame54()]''');assert x==[0,30,True,0,1,4,0],x
        print('PASS · named resident attendance, promotion, no second paycheck, save/reload')
        x=q('''load54(store.json('shiftBaseline350'));G.day=8;G.h=8;G.flags.autonomy=true;syncNPCs(true,true);advance(8);let mid=G.people.omar.attend350?.hours;reload54();advance(7);let z=G.people.omar,who=walkers.filter(a=>a.local250?.role350);[mid,z.job.last,z.workbook.slips.filter(v=>v.day===8).length,who.some(a=>localPay350(a.local250)>0),frame54()]''');assert x==[4,8,1,True,0],x
        print('PASS · autonomous attendance and payroll through the simulation clock and reload')
    finally:page.close()

if __name__=='__main__':
    try:local();assert not errors,errors
    finally:browser.close();pl.stop()
