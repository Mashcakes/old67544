"""263b: stop during framing. Take the unbuilt drawing to another slot via Satchel."""
from filmChecks import city, pl, browser, errors
from profileChecks import extract,cloud_item
import sys


def run():
    a,q=city((430,816),True);a.set_default_timeout(5200);panel=a.locator('#panel')
    def tap(n):panel.get_by_role('button',name=n,exact=True).first.tap()
    def cell(n):panel.locator('[data-point262="%d"]'%n).tap()
    def shot(key):
        if '--shots' in sys.argv:
            a.wait_for_timeout(186);a.screenshot(path='.tmp/frame265'+key+'.jpg',quality=88)
    def book():
        panel.locator('.quote262').tap();tap('Book installation');panel.locator('.primary').last.tap()
    try:
        q('''closeAll();G.flags.traffic=G.flags.motives=G.flags.biology=G.flags.socialEvents=G.flags.rent=false;trafficTick(.05);visitAt(L.home);enterLot('home');closeAll();
        window.watch265=(u=1)=>{let n=0;while(!ui.length&&p.q.length&&++n<560&&p.q[0].elapsed<p.q[0].total*u)simulate(.05);let k=p.q[0];return [!!k,frame54(0),G.cash,roomFurniture().length,k?.live?.frames263?.length||0,G.property.receipts262?.length||0,!!G.property.sheets262?.[p.lot]]};
        window.cross265=()=>{let from=cellCenter(4,3),to=cellCenter(4,5),wall=x=>!footSegment(cellCenter(x,3),cellCenter(x,5),p.lot);Object.assign(p,from);let k=0;while(walkToward(p,to,.05,1.5)&&++k<100)worldTime+=.05;return [dist(p,to)<.22,wall(3),wall(5),wall(6),frame54(0)]}''')
        for i in range(2):
            if i:
                a.set_viewport_size({'width':1032,'height':718})
                assert q('''closeAll();exitLot();closeAll();G.h=10;G.property.deeds.addr931='house';G.property.home='addr931';applyTitles();visitAt(L.addr931);enterLot('addr931');closeAll();climb246('addr931F4');watch265();[p.lot,gl.getError()]''')==['addr931F4',0]
            state=q('''closeAll();open262();watch265()''');cash,n,receipts=state[2],state[3],state[5]
            tap('Build');cell(47);cell(50);tap('Sliding door');cell(48)
            fee=q('review262(p.lot).quote.total');assert fee>0
            book();s=q('watch265(.70)');assert s==[True,0,cash,n,4,receipts,True],s
            shot('in'+str(i))
            r=q('''cancel159(0);closeAll();saveGame(slots181[1][0],true);show('saves',{load:true});watch265()''');assert r==[False,0,cash,n,0,receipts,True],r
            tap('Back up Slot 1 to cloud')
            raw,items=extract(cloud_item(a));world=items['saves/Slot-1.identity'];assert world['cash']==cash and world['property']['sheets262']
            tap('Import Satchel');panel.locator('#savefile').set_input_files({'name':'plans.bag','mimeType':'application/zip','buffer':raw});tap('Review import')
            panel.locator('select').select_option(value='play');tap('Play now');tap('Play now')
            after=q('rate=0;closeAll();open262();[watch265(),review262(p.lot).quote?.total]');assert after==[r,fee],after
            book();v=q('''watch265(.81);let z=watch265();[z,reload54(),watch265(),cross265()]''');done=[False,0,cash-fee,n+4,0,receipts+1,False];assert v==[done,0,done,[True]*4+[0]],v
            q('open262()');tap('Remove')
            for j in range(47,51):cell(j)
            charge=q('review262(p.lot).quote.total');book();s=q('watch265(.66)');shot('out'+str(i));z=q('watch265();reload54();watch265()');assert z==[False,0,cash-fee-charge,n,0,receipts+2,False],z
            print('PASS ·',q('p.lot'),'· cancel, .bag, single charge, walk through E5, adjacent walls block, remove, reload',flush=True)
    finally:a.close()

if __name__=='__main__':
    try:run();assert not errors,errors
    finally:browser.close();pl.stop()