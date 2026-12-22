"""Fixtures, team training and contract continuity in the on-device GameDay app."""
from cityChecks349 import open_city, browser, errors, pl


def schedule():
    pg,q=open_city(True);panel=pg.locator('#panel');pg.set_default_timeout(7200)
    def hit(n):panel.get_by_role('button',name=n,exact=True).first.tap()
    try:
        a=q('''enter349('home');rate=0;if(!appOn('GameDay'))handUnit().data.apps.push('GameDay');show('gameDay',{hand369:true});window.fit369=()=>[...$('panel').querySelectorAll('.sports369 button')].every(b=>b.scrollWidth<=b.clientWidth)&&fit349()===0;
        [fit369(),!!$('panel').querySelector('.gameday369'),frame54()]''');assert a==[True,True,0],a
        hit('Tomorrow');hit('Hockey');hit('Add to calendar')
        a=q('''const e=current().arg.edit,f=dayFixture('icePark',2);[current().id,e.minute===f.hour*60,e.lead,e.place232,e.day,fit349()]''');assert a==['entry227',True,30,'icePark',2,0],a
        hit('Save');a=q('''let f=dayFixture('icePark',2);[!!event369(f),current().id,$('panel').innerText.includes('Edit reminder'),reload54(),!!event369(dayFixture('icePark',2))]''');assert a==[True,'gameDay',True,0,True],a
        pg.set_viewport_size({'width':320,'height':568})
        a=q('''let k=Object.keys(handsetModels).find(k=>handsetModels[k][2]==='droid');G.modern.phones[k]=loadMachine({apps:['GameDay']},false);G.modern.phone=k;G.h=17.8;closeAll();show('gameDay',{hand369:true,id:'court'});[fit369(),$('panel').classList.contains('droid305'),frame54()]''');assert a==[True,True,0],a
        hit('Watch live');a=q('''const m=liveMatch(),start=m.slice.frac;let x=frame54(6);let caption=$('match-hud').innerText;handUnit().data.charge=0;frame54(6);[m.source369,start>0,x,caption.includes('GameDay'),!liveMatch(),G.league.games.length]''');assert a==['Phone',True,0,True,True,0],a
        print('PASS · phone and narrow DroidOS filters, Calendar save and reload, live feed, captions, battery interruption without player credit')
    finally:pg.close()


def practice():
    pg,q=open_city();panel=pg.locator('#panel');pg.set_default_timeout(7300)
    def hit(n):panel.get_by_role('button',name=n,exact=True).first.click()
    try:
        q("enter349('home');show('computer')");hit('Applications');hit('GameDay');hit('My team')
        assert q('''!!$('windowPane83')?.querySelector('.drill369:disabled')&&fit349()===0''')
        hit('Minimize');hit('GameDay');hit('Maximize');assert q("!!$('windowPane83').querySelector('.gameday369')&&fit349()===0")
        q("closeAll();exitLot();visitAt(L.court);show('gameDay',{page:'team',id:'court'})");panel.locator('.drill369').nth(1).click()
        a=q('''let t=now();drain349();const c=athlete141(),d=c.files.court;workout141(c,1);let b=session369('court'),f=createPersonalGame('court','pickup');[Math.round((now()-t)*60),d.form,d.trust,trainingLog().at(-1).name,p.q.length,b,f.session369,reload54(),session369('court'),frame54()]''');assert a==[45,42,49,'Closeouts',0,2,2,0,2,0],a
        a=q('''closeAll();G.flags.motives=G.flags.biology=false;visitAt(L.court);startPersonal('court','pickup',true);[current().id,session369('court'),G.league.games.length,!!$('panel').querySelector('.recap369'),frame54()]''');assert a==['finalScore',0,1,True,0],a
        a=q('''let bad=0;for(let id of leagueIds){const f=dayFixture(id);for(let i=0;i<462;i++){let s=phaseAt(f,i/462);for(const source369 of ['TV','Venue','Court']){let c=call369({source369,playing:source369==='Court'},s);if(!c.line||/undefined|NaN|null/.test(c.line)||!c.who)bad++}}}bad''');assert not a,a
        print('PASS · desktop resume, field-specific drill, Fitness, daily lock, boost consumed once, recap, 8,316 broadcast/PA/sideline calls')
    finally:pg.close()


def standings():
    pg,q=open_city()
    try:
        a=q('''G.flags.motives=G.flags.biology=G.flags.rent=false;enter349('commons');enrollUni('Business',false);closeAll();exitLot();visitAt(L.diamonds);show('sports',{id:'diamonds'});teamSign('diamonds');const u=G.uni,r=[];for(let score of [3,3,0]){for(let i=0;i<6;i++)recordMatch(u,score,1,'Northgate');r.push(rank369(u.team))} [Object.keys(sportNames).length,r,reload54(),G.uni.team,rank369('diamonds'),frame54()]''');assert a==[6,[1,2,1],0,'diamonds',1,0],a
        # Feed deterministic results into the game's own standings and fee settlement.
        a=q('''closeAll();let c=athlete141();c.id='diamonds';c.offer=3;let d=entered141(c,c.id);d.level=2;signing141(c,false);current().arg.fn();let first=records360()[0];for(let i=0;i<7;i++){const f=proGame141(c,next141(c));settle141(c,p.id,f,[5,1],83)}freshOffer141(c);signing141(c,true);current().arg.fn();let r=reload54();c=athlete141();[first.end,c.tour.level,c.files[c.id].level,records360()[0].value,records360().filter(live360).length,!G.uni.team,r,frame54()]''');assert a==['Season complete',3,3,442,1,True,0,0],a
        a=q('''let c=athlete141(),d=c.files[c.id],trust=d.trust;cancel141(c);current().arg.fn();[records360()[0].end,!!c.tour,trust-d.trust,reload54(),records360().filter(live360).length]''');assert a==['Released',False,15,0,0],a
        print('PASS · six Westgate sports, two promotions and relegation, pro championship → Premier, signed terms, roster release and reload')
    finally:pg.close()

if __name__=='__main__':
    try:schedule();practice();standings();assert not errors,errors
    finally:browser.close();pl.stop()
