"""Build 105. Real storage, shared wash cycles and return to the same save.
Run after assembly with CHECK_TIMEOUT=75000 python3 -B edits/careChecks791.py.
"""
from cityChecks349 import open_city, browser, pl, errors


def test(touch):
    page, q = open_city(touch)
    try:
        x = q('''enter349('home');G.flags.streetLife=G.flags.autonomy=G.flags.approaches=G.flags.biology=false;G.flags.motives=true;
        const f=closetHere711();Object.assign(p,freeIndoor(furnPos(f).x,furnPos(f).z+.81,p.lot));stock706();
        window.ward791=()=>sources550().find(wardrobe711);
        window.mine791=()=>things652().objs.filter(v=>layer727(v)&&v.own===p.id);
        window.count791=()=>[mine791().length,rack96().look.length];
        window.box791=()=>{closeAll();show('bag',{box:ward791().id,page707:'box',layers727:true});return volume550(ward791())};
        window.move791=(v,s)=>move651(current().arg,'obj:'+v.id,s);
        const n=count791(),err=reload54();[n,err,count791(),box791(),fit349()]''')
        assert x[0] == x[2] and x[0][0] >= 15 and x[0][1] >= 5 and not x[1] and not x[4], x
        fold = page.locator('#panel .foldRow791 button').first
        fold.tap() if touch else fold.click()
        after = q('''let m=volume550(ward791());closeAll();[m,reload54(),box791(),count791(),fit349()]''')
        assert after[0] < x[3] and after == [after[0], 0, after[0], x[0], 0], after
        r = q('''const tee=mine791().find(v=>v.k==='tee'),id=careID790(tee),set=worn96(p);
        move791(tee,'wear706:top');closeAll();const before=washPiece79(p,set)?.use||0;
        linenClock79(12);const socks=equipped727(p).socks,inner=careID790(socks);
        const worn=washPiece79(p,id),dirty=washPiece79(p,inner);
        const clean=mine791().find(v=>v.k===socks.k&&!worn727(v));box791();move791(socks,'box');move791(tee,'box');
        window.laundry791=[inner,id];closeAll();show('linen79',{pick:laundry791});
        [!tee.folded790,dirty.use>worn.use,worn79(worn),!worn79(record791(clean)),before===(washPiece79(p,set)?.use||0),
        fullLining790(object790(p,set)),!canFold791(object790(p,set)),!canFold791(tee),
        document.querySelectorAll('.pick184[aria-pressed=true]').length,fit349(),frame54(0)]''')
        assert r == [True]*8+[2,0,0], r
        page.locator('.filters791 button').filter(has_text='Layers').first.click()
        assert q("[fit349(),current().arg.filter791,document.querySelectorAll('.pick184[aria-pressed=true]').length]") == [0, 'layers', 2]
        # The laundromat needs payment. Pick up the wallet by wearing the original jacket.
        r = q('''box791();p.bio.wet=0;
        move791(object790(p,0),'wear706:look');
        const spare=object790(p,1);unfold791(current().arg,spare,true);closeAll();
        laundry791.push(spare.copy);for(const id of laundry791)object790(p,id).at=me652('bag');
        enter349('laundry');const total=loadSize790(laundry791);wash79({},'wash',laundry791);drain349();
        const saved=saveGame('care791',true);window.before791=store.get('care791');
        [total,load184(p)?.ids,saved,frame54(1)]''')
        assert 1 < r[0] < 3 and len(r[1] or []) == 3 and r[2] and r[3] == 0, r
        state = q('''loadGame('care791');rate=0;closeAll();let v=load184(p),piece=object790(p,laundry791[0]);
        show('bag',{page707:'bag'});move791(piece,'hand:r');const still=spot652(piece)==='bag'&&!canFold791(piece);closeAll();
        cycleClock184(1.5);const clean=v.ids.every(k=>!worn79(washPiece79(p,k))&&damp183(washPiece79(p,k)));
        wash79({},'dry',v.ids);drain349();const e=reload54();cycleClock184(1.5);unload184(load184(p));drain349();
        const reload=reload54();[still,clean,e,reload,!load184(p),laundry791.every(id=>object790(p,id).folded790),store.get('care791')===before791,gl.getError()]''')
        assert state == [True,True,0,0,True,True,True,0], state
        print('PASS ·', 'touch' if touch else 'desktop', '· separate wear, pockets, closet space, mixed cycle, dryer, folding and reload')
    finally:
        page.close()


if __name__ == '__main__':
    try:
        test(False); test(True)
        assert not errors, errors
    finally:
        browser.close(); pl.stop()
