"""Open the real gate, change live values and reload a profile. No test hooks in the release."""
import sys
from cityChecks349 import open_city,pl,browser,errors


def check(touch=False):
    page,q=open_city(touch);panel=page.locator('#panel');page.set_default_timeout(6500)
    def shot(name):
        if '--shots' in sys.argv:page.wait_for_timeout(430);page.screenshot(path='.tmp/'+name+str(touch)+'.png')
    def hit(name):
        b=panel.get_by_role('button',name=name,exact=True).first
        b.tap() if touch else b.click()
    def go(name):
        if touch and panel.locator('.return371:visible').count():hit('All systems')
        panel.locator('#seek371').fill(name);panel.locator('#seek371').press('Enter')
    try:
        if touch:
            q("show('pause')");panel.locator('h1').dispatch_event('pointerdown',{'pointerType':'touch'});page.wait_for_timeout(1100)
        else:page.keyboard.press('Shift+F12')
        assert q('royalGate.open');page.locator('#royal-answer').fill('I am here');page.keyboard.press('Enter');page.wait_for_selector('#seek371');shot('debug371')
        a=q('''Object.keys(modules371).map(k=>{let o=current().arg;o.tab=k;o.menu371=false;try{redraw();return [k,fit349(),[...$('panel').querySelectorAll('input[type=number]')].filter(q=>!q.validity.valid).length]}catch(e){return [k,e.message]}})''');print('Sections',len(a),'issues',[x for x in a if x[1:]!=[0,0]])
        assert len(a)>=20 and all(x[1:]==[0,0] for x in a),a
        go('nutrition');assert q("current().arg.tab==='biology'");shot('biology371');n=q('p.bio.nutrition');panel.get_by_label('Nutrition',exact=True).first.fill('342');assert q('p.bio.nutrition===100');hit('Undo value');assert q('p.bio.nutrition')==n
        panel.get_by_label('Left leg',exact=True).fill('32');go('Session cheats');panel.get_by_text('Stay rested',exact=True).first.click();assert q('cheats.rest371&&body120(p).parts[4].pain===32')
        go('DMV');hit('Issue ID & proof');hit('All classes');hit('Suspend 2 days');assert q("!qualified('D')");hit('Issue Class D');hit('Sport · 14 days');shot('classes371');assert q("licenseTypes.every(k=>qualified(k))&&validTier()===1&&!docsMissing(residentCard())")
        go('payroll');hit('Review lease');hit('Sign lease');hit('Fill supplies');panel.get_by_label('Till · $',exact=True).fill('337');assert q('leased352().stock===limit352&&leased352().till===337');shot('company371')
        go('shopping');hit('Sell out');assert q("current().arg.tab==='retail'&&!!Object.keys(G.stocks).length");go('devices');hit('Drain battery');assert q('handUnit().data.charge===0');hit('Full charge');go('Utilities');hit('Power cut');assert q('outage114()===1');hit('End maintenance');go('items');panel.locator('#narrow371').fill('water');assert panel.locator('#narrow371').count()
        a=q('''[reload54(),!tools108,Object.keys(cheats).length,leased352().stock,leased352().till,qualified('P'),Math.abs(body120(p).parts[4].pain-32)<.01,validTier(),outage114(),frame54()]''');assert a==[0,True,0,120,337,True,True,1,0,0],a
        print('PASS ·', 'touch' if touch else 'keyboard','search, undo, biology, license holds, ID, lease, documents, charge, cut, clear and reload')
    finally:page.close()

if __name__=='__main__':
    try:check();check(True);assert not errors,errors
    finally:browser.close();pl.stop()
