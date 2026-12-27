"""First purchase vs. duplicates, same-dye selection, wear, basket and saves."""
from filmChecks import city,pl,browser,errors
import sys

def run(touch):
    a,q=city((356,786) if touch else (1060,762),touch)
    a.set_default_timeout(4150)
    panel=a.locator('#panel')
    def hit(k):
        t=panel.get_by_role('button',name=k,exact=True).first
        if touch:t.tap()
        else:t.click()
    try:
        q('''closeAll();G.flags.biology=G.flags.traffic=G.flags.socialEvents=G.flags.motives=false;trafficTick(.05);visitAt(L.outfit);enterLot('outfit');closeAll();
        window.done255=()=>{let i=0;while(p.q.length&&!ui.length&&i++<500){worldTime+=.055;queueTick(.055)}if(i>490)throw Error('stuck');return [G.cash,worn96(p),rack96().look.map(t=>t.id),gl.getError()]};
        window.preview255=()=>[editModel.look,editModel.copy96,styleQuote(editModel).total,$('panel').scrollWidth-$('panel').clientWidth,gl.getError()];openLook(40)''')
        for cut in ('Unisex','Female','Male'):
            hit(cut)
            vals=q("[...new Set([...document.querySelectorAll('[data-cut248]')].map(el=>el.dataset.cut248))]")
            assert vals==[cut],vals
        assert q('preview255()')==[4,4,55,0,0]
        hit('Buy without changing');assert q('done255()')==[8445,0,[1,0,4],0]
        q('openLook(40)');hit('Male');hit('Buy a spare · $55');assert q('done255()')==[8390,0,[1,0,4,100],0]
        assert q('''linen79(p).pieces[4]={use:38,spot:true,odor183:15};piece97(p,4).condition=21;let t=reload54();openLook(40);t''')==0
        hit('Male');assert panel.get_by_role('button',name='Needs mending',exact=True).is_disabled()
        hit('Choose fresh');assert q('preview255()')==[4,100,0,0,0]
        hit('Unisex');hit('Male');hit('My wardrobe · 4');assert q('preview255()')==[4,100,0,0,0]
        if '--shots' in sys.argv:
            panel.locator('.copies255').scroll_into_view_if_needed();a.wait_for_timeout(177);a.screenshot(path='.tmp/copies255'+str(touch)+'.jpg',quality=91)
        hit('Save outfit');hit('Apply');assert q('done255()')==[8390,100,[1,0,4,100],0]
        out=q('''let a=reload54();[a,worn96(p),p.outfits[0].copy96,piece97(p,4).condition,!!washPiece79(p,4).spot,!!washPiece79(p,100)?.spot,G.cash,gl.getError()]''')
        assert out==[0,100,100,21,True,False,8390,0],out
        q('''openLook(40);editModel.pal.shirt='#173489';changeLook()''');assert q('done255()')==[8335,101,[1,0,4,100,101],0]
        out=q('''let t=reload54();[t,worn96(p),piece97(p,4).colors[0]===piece97(p,100).colors[0],piece97(p,101).colors[0],G.cash,gl.getError()]''')
        assert out==[0,101,True,'#173489',8335,0],out
        print('PASS ·', 'touch' if touch else 'desktop', '· first #4, matching #100, new color #101, stain, repair, preview and reload',flush=True)
    finally:a.close()
if __name__=='__main__':
    try:run(True);run(False);assert not errors,errors
    finally:browser.close();pl.stop()
