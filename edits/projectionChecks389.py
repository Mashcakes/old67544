"""Pair a real handset. Check the HUD, directions, orientation and session lifetime."""
from cityChecks349 import open_city,pl,browser,errors
import sys

def run(touch):
    pg,q=open_city(touch);panel=pg.locator('#panel');pg.set_default_timeout(7400)
    def press(el):el.tap() if touch else el.click()
    def hit(s):press(panel.get_by_role('button',name=s,exact=True).first)
    def rect():
        return q('''frame54();let rect=t=>$(t).getBoundingClientRect(),r=rect('radar-wrap');['status','nav','helpbar','rate','touch-buttons','stick','quick'].filter(t=>{let a=rect(t);return a.width>0&&getComputedStyle($(t)).visibility==='visible'&&a.right>r.left+1&&a.left<r.right-1&&a.bottom>r.top+1&&a.top<r.bottom-1})''')
    try:
        a=q('''G.flags.rent=G.flags.motives=false;let c=G.cars.find(c=>c.own);sitIn(c);closeAll();opt.mapNorthUp=false;const m=G.modern;if('''+('false' if touch else 'true')+'''){m.phones.moto=loadMachine({theme170:'dark'},false);m.phone='moto'}
        window.hud389=()=>{const c=car();$('radar').next389=0;updateHUD();return [!!$('radar').project389,$('radar').width,!!roadTrip(),$('radar-wrap').dataset.os,!!linked287(),gl.getError()]};c.s=2;show('dash287');[hud389(),fit349()]''');assert a==[[False,360,False,None,False,0],0],a
        assert panel.get_by_role('button',name='Pair phone',exact=True).is_disabled()
        q('car().s=0;redraw();0');hit('Pair phone');hit('Resume');os='fruit' if touch else 'droid';state=[True,576,False,os,True,0]
        assert q('hud389()')==state
        press(pg.locator('#radar-btn'));assert q('current().id')=='map'
        a=q('''closeAll();pinLocation(L.orchard);closeAll();let state=hud389(),png=$('radar').toDataURL();camYaw+=2.55;hud389();let n=course286();[state,$('maneuver389').title.includes(n.road),n.turn,n.road,png===$('radar').toDataURL(),n.next>45]''');assert a==[state,True,'Right turn','Grand Blvd',True,True],a
        press(pg.locator('#maneuver389'));assert q('current().id')=='dash287' and q('fit349()')==0
        hit('Settings');press(panel.get_by_text('Project to minimap',exact=True));hit('Resume');assert q('hud389()')==[False,360,False,None,True,0]
        a=q('''let e=reload54(),old=handUnit().data.project389;handUnit().data.project389=true;let n=course286(),first=n.path.turns[0];
        window.leg389=s=>{let c=car(),pt=roadSample(n.path,s);Object.assign(c,pt,{s:0});Object.assign(p,coords(c));worldTime+=.16;let state=hud389(),m=course286();return [m.turn,m.road,m.next,state]};let v=leg389(first.start-14),w=leg389(first.end+6);[e,old,v,w,G.pin.id]''');assert a[:2]==[0,False] and a[2][:2]==['Right turn','Grand Blvd'] and 10<a[2][2]<19 and a[2][-1]==a[3][-1]==state and a[3][1]!='Grand Blvd' and a[-1]=='orchard',a
        print('PASS ·',os,'moving lock, pairing, open Maps, pin, free look, settings & reload, first real GPS turn to',a[3][:2])
        for w,h in ([(320,568),(375,812),(768,1024),(812,375),(667,375),(568,320),(915,412),(1080,720)] if touch else [(1180,770),(940,640),(812,375),(412,842)]):
            pg.set_viewport_size({'width':w,'height':h});pg.wait_for_timeout(150);b=rect();assert not b,(w,h,b)
            if '--shots' in sys.argv:pg.wait_for_timeout(145);pg.screenshot(path='.tmp/p'+str(w)+os+'.png')
        a=q('''let d=handUnit().data,old=G.pin;d.charge=.95;let low=hud389();d.charge=65;let wireless=hud389();forget287(d,car());let off=hud389();d.mount=true;let idle=hud389();cable672(car(),d);let cord=hud389();G.pin=null;let free=hud389();[low,wireless,off,idle,cord,free,!!roadTrip(),$('maneuver389').title.includes(name287(handUnit()))]''');off=[False,360,False,None,False,0];assert a==[off,state,off,off,state,state,False,True],a
        print('PASS · power, disconnect, cable, no automatic steering, no pin, clear of navigation and driving controls')
    finally:pg.close()
if __name__=='__main__':
    try:run(True);run(False);assert not errors,errors
    finally:browser.close();pl.stop()
