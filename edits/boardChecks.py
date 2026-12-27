"""Paper lives on the furniture, including while it's in storage."""
from filmChecks import city, pl, browser, errors


def gestures(touch):
    page,q=city((320,724) if touch else (1130,737),touch)
    panel=page.locator('#panel');page.set_default_timeout(4500)
    def hit(label,exact=True):
        el=panel.get_by_role('button',name=label,exact=exact).first
        el.tap() if touch else el.click()
    try:
        q('''G.flags.traffic=G.flags.socialEvents=G.flags.biology=G.flags.motives=false;trafficTick(.05);visitAt(L.home);enterLot('home');closeAll();
          G.day=218;G.h=8;let f=G.room.fs.find(v=>v.k==='fridge');Object.assign(p,furnPos(f));p.z+=1.3;
          G.diary227=readDiary227({events:[{id:1,day:218,minute:710,span:15,name:'Studio tour',place232:'backlot'}]});show('jots228',{f});
          window.card233=()=>{let [a,b]=G.paper228.cards;return [a.slot,b.slot,board228(b).k,$('panel').scrollWidth-$('panel').clientWidth,gl.getError()]};''')
        hit('Write today’s agenda',False);hit('Post note');page.wait_for_timeout(192)
        assert q("[G.paper228.cards[0].body,card233()]")==['11:50 AM · Studio tour · Founders Film Set',[0,1,'fridge',0,0]]
        slots=panel.locator('.board228 button')
        if touch:
            client=page.context.new_cdp_session(page)
            def center(n):
                r=slots.nth(n).bounding_box();return [r['x']+r['width']*.5,r['y']+r['height']*.5]
            def point(action,x=0,y=0):
                client.send('Input.dispatchTouchEvent',{'type':action,'touchPoints':[] if action in ['touchEnd','touchCancel'] else [{'x':x,'y':y}]})
            x,y=center(1);a,b=center(5)
            for stop in ['touchCancel','touchEnd']:
                point('touchStart',x,y)
                for j in range(1,9):point('touchMove',x+(a-x)*j/8,y+(b-y)*j/8)
                page.locator('.lift233').wait_for();point(stop);page.wait_for_timeout(160)
                if stop=='touchCancel':assert q('card233()')==[0,1,'fridge',0,0]
        else:slots.nth(1).drag_to(slots.nth(5))
        assert q('card233()')==[0,5,'fridge',0,0]
        slots.nth(5).focus()
        for direction in ['Up','Left','Left']:page.keyboard.press('Shift+Arrow'+direction)
        assert q('card233()')==[1,0,'fridge',0,0]
        def carry():
            hit('Shopping list');hit('Move');hit('Desk',False);hit('Empty spot 6')
            assert q("[p.q[0]?.label,board228(G.paper228.cards[1]).k]")==['Carry to Desk','fridge']
        carry()
        assert q('''simulate(.1);cancel159(0);if(current()?.id==='confirm')current().arg.fn();closeAll();let x=reload54();show('jots228',{f:board228(G.paper228.cards[1])});[x,card233()]''')==[0,[1,0,'fridge',0,0]]
        carry()
        assert q('''let i=0;while(p.q.length&&i++<500)simulate(.05);[current()?.id,card233(),frame54()]''')==['jots228',[1,5,'desk',0,0],0]
        print('PASS ·','touch, cancel' if touch else 'mouse','· agenda, drag, keyboard swap, interrupted carry, reload and delivery',flush=True)
    finally:page.close()


def prints():
    page,q=city((353,727),True);panel=page.locator('#panel');page.set_default_timeout(4600)
    def tap(k):panel.get_by_role('button',name=k,exact=True).first.tap()
    try:
        sizes=q('''G.flags.socialEvents=G.flags.traffic=G.flags.biology=G.flags.motives=false;trafficTick(.05);visitAt(L.home);enterLot('home');closeAll();G.property.deeds.addr14='house';applyTitles();
        const f=G.room.fs.find(x=>x.k==='desk');Object.assign(p,furnPos(f));let n=net36();n.plan.vault.until=381;
        // Ten unique large camera-roll JPEGs, including the last index.
        n.album=Array.from({length:10},(_,i)=>{const cv=document.createElement('canvas');cv.width=376;cv.height=290;
        let ctx=cv.getContext('2d'),img=ctx.createImageData(cv.width,cv.height),r=rng(4522+i);for(let k=0;k<img.data.length;k+=4){img.data[k]=r(0,255);img.data[k+1]=r(0,255);img.data[k+2]=r(0,255);img.data[k+3]=255}ctx.putImageData(img,0,0);
        return {caption:'Test print '+(i+1),photo:cv.toDataURL('image/jpeg',.56)}});
        window.roll233=n.album.map(c=>c.photo);window.check233=()=>{let f=[...G.room.fs,...G.room.stock].find(x=>x.k==='desk'),c=papers228(f);return [homeId(),G.room.stock.includes(f),c.length,c.every(a=>a.photo===roll233[a.slot+4]),gl.getError()]};show('jots228',{f});roll233.map(a=>a.length)''')
        assert all(55000<d<66000 for d in sizes),sizes
        for i in range(1,7):
            tap('Empty spot '+str(i));panel.locator('#jotTitle228').fill('Print '+str(i));tap('Add photo');tap('Attach Test print '+str(i+4));tap('Post note')
        assert q('''closeAll();let data=JSON.parse(encode147());let x=reload54();let d=G.room.fs.find(v=>v.k==='desk');openBuild();build.sel=G.room.fs.indexOf(d);redraw();[x,data.paper228.cards.filter(c=>c.print233!=null&&!c.photo).length,check233()]''')==[0,6,['home',False,6,True,0]]
        tap('Store');assert q('''closeAll();let x=reload54();net36().album=[];show('property');changeResidence(L.addr14);[x,check233()]''')==[0,['home',True,6,True,0]]
        assert '6 prints' in panel.inner_text();tap('Move in')
        assert q('''closeAll();let x=reload54();show('jots228');[x,net36().album.length,check233()]''')==[0,0,['addr14',True,6,True,0]]
        tap('Print 4');panel.get_by_role('button',name='Place Desk').tap()
        assert q('''build.rot=1;buildCell(10,5);closeAll();let x=reload54();[x,frame54(),check233()]''')==[0,0,['addr14',False,6,True,0]]
        print('PASS · six large prints survive storage, album deletion, relocation, reload and desk rotation')
    finally:page.close()

if __name__=='__main__':
    try:gestures(True);gestures(False);prints();assert not errors,errors
    finally:browser.close();pl.stop()
