"""Local-only regression harness. python3 -B edits/cityChecks349.py"""
from playwright.sync_api import Page
from filmChecks import city,pl,browser,errors
import sys

# The game loads the complete simulation in one document. On the build VM,
# provisioning WebGL can outlast the six-second UI interaction timeout.
set_timeout=Page.set_default_timeout
def allow_load(page,ms):
    set_timeout(page,ms); page.set_default_navigation_timeout(40000)
Page.set_default_timeout=allow_load

def open_city(mobile=False):
    page,q=city((375,812) if mobile else (1180,770),mobile);page.set_default_timeout(15000)
    q('''G.flags.socialEvents=false;G.flags.accidents=G.flags.traffic=false;trafficTick(.05);G.h=11;G.weather='Clear';
     window.enter349=(id,h=11)=>{closeAll();if(p.lot)exitLot();G.h=h;visitAt(L[id]);enterLot(id);closeAll();return p.lot};
     window.drain349=()=>{let x=0;while(p.q.length&&x++<1600){const v=p.q[0].live;if(v?.choice&&v.answer==null){let s=v.series;v.answer=s?s.index===2?Number(s.ticket113.team):s.brief.targets[s.calls.length]:(v.yes??0)}worldTime+=.07;queueTick(.07);if(current()?.id)break}return [p.q.length,current()?.id,x]};
     window.fit349=()=>$('panel').scrollWidth-$('panel').clientWidth;0''')
    return page,q

def dressing():
    page,q=open_city(True)
    try:
        panel=page.locator('#panel')
        assert q("[private349(),!!blocked349(),enter349('home'),private349()]")==[False,True,'home',True]
        q("show('bag',{page707:'more'})");panel.locator('.baseRow349').tap();assert q('fit349()')<=0
        panel.get_by_role('button',name='Set aside',exact=False).tap()
        x=q('''let copy=worn96(p),n=rack96().look.length;drain349();let a=[base349(),setAside335(p),frame54(),block328>0];[a,reload54(),base349(),worn96(p)===copy,rack96().look.length===n,block328>0]''')
        assert x==[[True,True,0,True],0,True,True,True,True],x
        x=q('''let a=G.people.nia;G.flags.socialEvents=true;Object.assign(a,{lot:p.lot,x:p.x+.25,z:p.z+.15,where:'home',visit:now()+1,ride:0});relation(a.id).met=true;relation(a.id).trust=4;G.dress349.last=0;scene349(.1);[G.dress349.social,G.dress349.warning,G.fines.length]''');assert x==[True,False,0],x
        x=q('''handleKey('8');[base349(),frame54(),block328,readDress349(G,{owner:'nia'})]''');assert x==[False,0,0,None],x
        print('PASS · private change, visitor, mask, same outfit across reload, prompt to dress')
        x=q('''G.flags.traffic=true;G.flags.socialEvents=false;atSet54(12);let c=G.cars.find(v=>onBeat(v));if(!c){c=makeCar(657,8,0,0,0,'#111111');Object.assign(c,{stand:true,patrol:true,ai:true});driverOf(c)}G.cars=[c];Object.assign(p,{x:road(-1),z:road(-1)+4});Object.assign(c,{x:p.x,z:p.z+6,a:0,deck88:'',hp:100,s:0});window.tick349=(n)=>{for(let i=0;i<n;i++){G.h+=1/60;scene349(1/60)}};Object.keys(genders).map(g=>{p.f.gender=g;G.dress349=readDress349(G,{owner:p.id});let t=G.fines.length;tick349(1);let d=G.dress349;tick349(9);const n=G.fines.length;c.x+=95;tick349(1);c.x-=95;tick349(13);let f=G.fines.at(-1);tick349(9);return [d.warning,d.billed,n===t,G.fines.length===t+1,f?.civil,f?.amount]})''');assert all(v==[True,True,True,True,True,75] for v in x),x
        print('PASS · equivalent rules for four identities, real officer sight line, interrupted warning, one civil ticket')
    finally:page.close()

def stack776(touch):
    page,q=open_city(touch)
    try:
        panel=page.locator('#panel')
        # Observe the real wardrobe mesh and mask, not just an inventory label.
        q('''enter349('home');show('bag',{box:'shelf',page707:'gear',layers727:true});
        const copy=worn96(p),body=core334,shirt=torso727;let whole=0,top=0;
        core334=(...args)=>{if(args.at(-1)&&veil304===-4)whole++;return body(...args)};
        torso727=(...args)=>{top++;return shirt(...args)};
        window.same776=()=>worn96(p)===copy;
        window.test776=preview=>{
          whole=top=0;if(preview){cache720=null;draw720()}else frame54(0);
          return [base349(),baseLayer706(p)===p.f,whole>0,top,gl.getError()]
        };0''')
        slots=['look','shoes','baseTop','socks','underwear']
        for i,slot in enumerate(slots if touch else reversed(slots)):
            if touch:
                panel.locator('[data-to651="wear706:'+slot+'"]').first.tap()
                panel.get_by_role('button',name='Take off',exact=True).tap()
            else:
                q("const s='"+slot+"',v=equipped727(p)[s];move651(current().arg,v?'obj:'+v.id:'gear706:'+s,'box')")
            assert q('base349()')==(i==len(slots)-1),slot
        wanted=[True,True,True,0,0]
        assert q('[test776(true),fit349(),Object.keys(equipped727(p)).length,layer182(p).warmth]')==[wanted,0,0,0]
        assert q('closeAll();[test776(false),reload54(),test776(false)]')==[wanted,0,wanted]
        assert q('''handleKey('8');const o=current().arg;
        const t=things652().objs.find(v=>v.k==='undershirt'&&v.own===p.id);
        move651(o,'obj:'+t.id,'wear706:baseTop');let a=[current().id,base349(),equipped727(p).baseTop===t];
        move651(o,'obj:'+t.id,'box');const b=test776(true);
        const set=stored706('look',piece97(p,worn96(p)));move651(o,'obj:'+set.id,'wear706:look');
        [a,b,same776(),!!equipped706('look'),base349(),!!G.dress349,G.cash,frame54(0),block328]''')==[['bag',False,True],wanted,True,True,False,False,8500,0,0]
        print('PASS · last piece, mosaic, avatar, reload, layer and outfit with pockets ·', 'touch' if touch else 'desktop')
    finally:page.close()

if __name__=='__main__':
    try:dressing();stack776(False);stack776(True);assert not errors,errors
    finally:browser.close();pl.stop()
