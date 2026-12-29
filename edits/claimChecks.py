"""Exercise actual counter buttons, ticket deadlines, persistence and stock IDs."""
from filmChecks import city,pl,browser,errors
import sys,re


def claims():
    a,q=city((359,764),True);a.set_default_timeout(4550);panel=a.locator('#panel')
    def tap(s):panel.get_by_role('button',name=re.compile('^'+re.escape(s))).first.tap()
    def act(s):
        tap(s);finished=q('done256()');assert finished[0] and finished[1:]==[0,'shop',0],(s,finished)
    def shot(s):
        if '--shots' in sys.argv:
            a.wait_for_timeout(210);a.screenshot(path='.tmp/claim256'+s+'.jpg',quality=91)
    try:
        q('''G.seed=464432;G.flags.traffic=G.flags.biology=G.flags.motives=G.flags.socialEvents=G.flags.streetLife=G.flags.rent=false;trafficTick(.05);closeAll();visitAt(L.pawn);enterLot('pawn');closeAll();
        G.modern.phones.cove=loadMachine({apps:['Playbay','Soundwave','Loop'],clock170:true,charge:43,date238:'day',storage:2,chip:1,shell:'#a5f0dc',buds:true,stick121:true,light170:58,theme170:'dark'},false);
        G.room.stock.push({k:'tv',condition:71.95,upgrade:2,col:'#621717',r:0});
        window.phone256=clone(G.modern.phones.cove);window.tv256=clone(G.room.stock.at(-1));
        window.done256=()=>{let i=0;while(!ui.length&&p.q.length&&i++<400){worldTime+=.05;queueTick(.05)}return [i,p.q.length,current()?.id,gl.getError()]};
        window.loans256=()=>G.pawn249.loans;window.owed256=()=>loans256().reduce((n,t)=>n+t.amount,0);window.fees256=()=>loans256().reduce((n,t)=>n+fee249(t),0);
        window.agenda256=day=>dailySlots(day).filter(t=>t.key.startsWith('claim:'));
        window.stock256=()=>G.room.stock.filter(f=>f.k==='tv');window.deal256=()=>show('shop',{id:'pawn',tab:'slips'});
        window.delta256=()=>[G.cash,G.pawn249.funds];window.width256=()=>{const e=$('panel');return e.scrollWidth-e.clientWidth};
        show('shop',{id:'pawn',tab:'sell'});''')
        tap('Appraise Television');tap('Pawn $');out=q("let q=p.q[0];p.q.length=0;closeAll();show('shop',{id:'pawn',tab:'sell'});[!!q,delta256(),loans256().length,stock256().length]")
        assert out==[True,[8500,940],0,1],out
        tap('Appraise Television');act('Pawn $');tap('Sell or pawn');tap('Appraise Cyami C12');act('Pawn $')
        before=q('''let s=G.pawn249;window.cashflow256=owed256();window.fee256=fees256();[s.loans.map(v=>v.id),s.loans.every(v=>v.due===8),G.cash-owed256(),s.funds+owed256(),!!G.modern.phones.cove,stock256().length,agenda256(8).length,!!stockedDevice(L.portables,'cove'),width256()]''');assert before==[[227,228],True,8500,940,False,0,2,False,0],before
        v=q('''let ok=reload54();window.original256=encode147();G.day=8;G.h=15.01;advance(.1);let conflicts=skipRisks(6).filter(s=>s.includes('Pawn ticket')).length;show('bag',{});[ok,conflicts,agenda256(8)[1].to,gl.getError()]''');assert v==[0,2,189,0],v
        q("show('wallet659');0");tap('Pawn tickets');tap('Ticket 228');assert 'earbuds' in panel.inner_text() and 'Today' in panel.inner_text();shot('held');act('Extend $');tap('Ticket 227');act('Extend $')
        v=q('''let e=reload54(),t=loans256()[0];deal256();[e,!!brokerDeal249(t,'extend').issue,agenda256(8).length,agenda256(15).length,G.cash-cashflow256+fee256,clone(loans256()[1].device),gl.getError()]''');assert v[:5]==[0,True,0,2,8500] and v[5]==q('phone256') and not v[6],v
        tap('Ticket 228');act('Redeem $');tap('Tickets');tap('Ticket 227');act('Redeem $')
        result=q('''const e=reload54();[e,G.cash+fee256*2,loans256().length,agenda256(15).length,G.pawn249.closed256.map(v=>[v.id,v.tag,v.paid]),clone(G.modern.phones.cove),stock256(),gl.getError()]''');assert result[:4]==[0,8500,0,0] and result[5:]==[dict(q('phone256'),place300='shelf'),[q('tv256')],0],result
        assert sum(row[2] for row in result[4])==q('fee256')*2,result
        print('PASS · interrupted pledge, two deadlines, one renewal each, fees, phone contents and TV condition / upgrade / finish after reload',flush=True)
        v=q('''load54(JSON.parse(original256));G.day=8;G.h=20.8;advance(.12);const b=brokerDeal249(loans256()[0],'redeem');const cash=G.cash;advance(.1);due249();const read=reload54();let stock=G.pawn249.stock;const tags=G.pawn249.closed256.map(t=>t.tag);let listed=stock.filter(t=>tags.includes(t.id));[!!b.issue,read,G.cash-cash,loans256().length,listed.length,listed.every(t=>!t.device),agenda256(8).length,G.pawn249.closed256.length,gl.getError()]''');assert v==[True,0,0,0,2,True,0,2,0],v
        v=q('''G.day=9;G.h=11;roll249(G.pawn249);if(p.lot!=='pawn'){visitAt(L.pawn);enterLot('pawn')}closeAll();let t=G.pawn249.closed256.find(v=>v.kind==='phone');let v=G.pawn249.stock.find(v=>v.id===t.tag);window.before256=delta256();window.price256=v&&price249(v).ask;show('slips249');[t.tag,width256(),!!v,gl.getError()]''');assert v[1:]==[0,True,0],v
        shot('released');tap('View tag #'+str(v[0]));act('Buy $')
        out=q('''let d=G.modern.phones.cove;[G.cash+price256===before256[0],G.pawn249.funds-price256===before256[1],d.apps.length,d.storage,d.buds,d.shell,d.clock170,G.pawn249.stock.some(t=>t.id===G.pawn249.closed256.find(v=>v.kind==='phone').tag),reload54(),gl.getError()]''');assert out==[True,True,0,0,False,'',False,False,0,0],out
        print('PASS · expiry at closing, tagged resale, clean phone on buyback, no residual debt',flush=True)
    finally:a.close()
if __name__=='__main__':
    try:claims();assert not errors,errors
    finally:browser.close();pl.stop()
