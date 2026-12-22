"""Mixed-OS restore tests, including setup and old device copies."""
from cityChecks349 import open_city,browser,pl,errors


def matrix():
    pg,q=open_city(True)
    try:
        a=q('''rate=0;G.flags.rent=G.flags.biology=false;enter349('home');let b=G.modern;
        net36().plan.vault.until=12;
        for(const id in handsetModels){b.phones[id]=loadMachine({apps:['Playbay','Camera','Dormant','racing','Vylo','Playbay'],charge:28,transfer230:{key:'Soundwave',pct:.16,paused:true},paired287:['car'],mount:true},false);b.phone=id;let u=handUnit();if(!save375(u,true)||!backupMobile43(true))throw Error(id)}
        let r=reload54(),all=Object.keys(handsetModels);b=G.modern;let ok=0,no=0;
        for(let id of all){b.phone=id;let u=handUnit();for(let os of ['droid','fruit'])for(let vault of [true,false])for(const record of backups375(os,vault)){
          if(record.apps.join()!=='Playbay,Vylo'||record.paired287||record.transfer230||record.mount||record.charge||vault&&record.pin!=null)throw Error('contents');
          let pass=permitted375(u,record,vault,false);if(pass!==(os===u.model.os))throw Error('cross restore');
          if(permitted375(u,record,!vault,true)||permitted375(handUnit(true),record,vault,true))throw Error('source');
          pass?ok++:no++
        }}[r,all.length,ok,no,frame54()]''');assert a==[0,19,386,336,0],a
        print('PASS · 19 phones × 19 sources × 2 providers, no cross-OS, wrong-provider or PC installs')
        a=q('''let m=G.modern;let old={model:'leaf',hour:12,apps:['Rideshare','PalmZip','racing','Mystery',null,1]};m.web.fruit.copy=old;m.web.fruit.older375=[];m.web.droid.copy=old;m.web.droid.older375=[];m.network.backup=old.apps;let lists=m.network.lists375;lists.droid=[lists.fruit[0],null,old,{...lists.droid[0],os:'fruit'}];lists.fruit=[];let err=reload54();let u=handUnit(),d=net36();[err,web43().fruit.copy.apps,web43().droid.copy,d.legacy375,d.lists375.fruit.length,d.lists375.droid.length,restoreApps36(u,old.apps),pending235(u),frame54()]''');assert a==[0,['Vylo','Satchel'],None,True,0,0,False,['Soundwave'],0],a
        print('PASS · old native profile kept, aliases migrated, malformed and untagged lists never queued')
        a=q('''let m=G.modern;m.phone='moto';let u=handUnit();u.data.wifi170=false;u.data.save=true;let saver=save375(u,true,true,true);u.data.save=false;u.data.charge=1;let power=backupMobile43();u.data.charge=10;u.data.found121=now()+1;let lost=backupMobile43();u.data.found121=0;save375(u,true);let stale=net36().lists375.droid[0];save375(u,true);let list=net36().lists375.droid[0];m.phone='cove';let v=handUnit();v.data.apps=[];let wrong=restoreApps36(u,list.apps,list),removed=restoreApps36(v,list.apps,stale);net36().plan.vault.until=1;let expired=restoreApps36(v,list.apps,list);net36().plan.vault.until=33;let selected=restoreApps36(v,['Bank','Vylo'],list);let again=restoreApps36(v,['Vylo'],list);[saver,power,lost,wrong,removed,expired,selected,again,pending235(v),v.data.transfer230.pct,frame54()]''');assert a==[False]*6+[True,True,['Soundwave','Vylo'],.16,0],a
        print('PASS · battery saver, no power, lost, inactive phone, superseded copy, lapsed service, selection and resume offset')
    finally:pg.close()


def upgrade():
    pg,q=open_city(True)
    try:
        q('''G.flags.rent=false;enter349('portables');net36().plan.vault.until=99;let u=handUnit();u.data.apps.push('Tally');u.data.paper=3;u.data.light170=69;save375(u,true);show('replacePhone',{model:'moto',trade:true})''')
        assert 'No Droid Link backup' in pg.locator('#panel').inner_text()
        pg.locator('#panel').get_by_role('button',name='Buy & set up').first.tap()
        a=q('''drain349();closeAll();let r=reload54(),u=handUnit(),source=net36().lists375.fruit[0];let old=web43().fruit.copy;let a=restoreCloud43(u,false,old),b=restoreApps36(u,source.apps,source);transferTick230(9);[r,u.id,!!G.modern.phones.leaf,old.model,source.model,a,b,u.data.apps,pending235(u),u.data.paper,u.data.light170,frame54()]''');assert a==[0,'moto',False,'leaf','leaf',False,False,[],[],0,100,0],a
        print('PASS · store trade-in FruitPhone → Motorolla, real setup, no apps or preferences cross and source snapshots retained')
    finally:pg.close()

if __name__=='__main__':
    try:matrix();upgrade();assert not errors,errors
    finally:browser.close();pl.stop()