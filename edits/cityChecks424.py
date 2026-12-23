"""Shared handset regressions. Run after assembly, with the local check harness."""
from cityChecks349 import open_city, browser, errors, pl


def audiences():
    page,q=open_city()
    try:
        got=q('''G.flags.socialEvents=true;G.flags.autonomy=G.flags.biology=G.flags.motives=false;G.h=13;
        const w=web43();w.notices=[];w.pending=[];
        const t={id:'p'+(++w.serial),by:p.id,body:'Brisket dinner at seven',friends:true,at:now(),likes:[],replies:[],story:false};keepPost43(t);
        for(const id of ['june','kai','nia']){Object.assign(relation(id),{met:true,trust:47});if(id!=='nia')notifyLater43(t,G.people[id],true)}
        for(const v of w.pending)v.at=now()+.1;
        const original=w.pending.length;second54();account417().saved.push(t.id);const allowed=allowed417(t);
        for(const id of ['nia','kai'])relation(id,'me').trust=0;
        const load=reload54();G.h+=.18;loopClock43();const r=lookup418(t.id);show('loop',{tab:'saved'});
        const denied=[original,allowed,load,p.id,r.replies.map(v=>v.by),!!allowed417(r),!!link305({post:r.id}),web43().unread,$('panel').innerText.includes(r.body)];
        closeAll();switchMember('me');const unread=unread417();enter349('home',13.3);show('computer');openApp83(current().arg,'loop');
        [...denied,unread,online420(current().arg),frame54(),fit349()]''')
        assert got==[2,True,0,'nia',['june'],False,False,0,False,1,True,0,0],got
        page.locator('#panel').get_by_role('button',name='Activity').first.click()
        got=q('''let shown=$('panel').innerText.includes('Brisket dinner at seven');relation('june').trust=0;redraw();
        [shown,notices417().length,web43().unread,$('panel').innerText.includes('Brisket dinner at seven'),frame54()]''')
        assert got==[True,0,0,False,0],got
        print('PASS · saved link, pending replies, owner badge, desktop preview and withdrawn access across a resident switch and reload')
    finally:page.close()


def receipts():
    page,q=open_city(True)
    try:
        got=q('''G.flags.autonomy=G.flags.biology=G.flags.motives=G.flags.weather=false;
        show('mercy367');const at=hours367('speech')[0];reserve367(current().arg,'speech',at);
        const r=save395({kind:'street',loc:L.park,note:'Hole at the curb'},'city.state');ticket421(r,'Palmera 311',id395(r)+' · Pothole received by Streets division.');
        const mine=v=>v.from==='Mercy Health'||v.case421===r.id;
        const initial=visible305(handUnit()).filter(mine).length;closeAll();second54();
        const load=reload54();advance(at-now()-.3);advance(.94);clock367();clock395();
        const result=[initial,load,p.id,visible305(handUnit()).filter(mine).length,!!visit367(),mine395().length,reload54()];
        switchMember('me');const lines=visible305(handUnit()).filter(mine);
        [...result,lines.filter(t=>t.from==='Mercy Health').length,lines.every(v=>v.owner305==='me'),file367().log.map(v=>v.note),lines.some(v=>v.case421===r.id),frame54()]''')
        assert got==[2,0,'nia',0,False,0,0,3,True,['Missed visit · no charge'],True,0],got
        print('PASS · specialist booking, reminder, missed window, one patient history and city receipts stay on the original line')
    finally:page.close()


if __name__=='__main__':
    try:
        audiences();receipts();assert not errors,errors
    finally:browser.close();pl.stop()