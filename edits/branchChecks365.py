"""Map, stock, room reachability, alternates, old search terms and device catalog."""
from cityChecks349 import open_city,browser,pl,errors

def districts():
    page,q=open_city(True);panel=page.locator('#panel')
    try:
        a=q('''rate=0;window.companies=blocks.filter(l=>l.retail357);window.banners=companies.filter(l=>l.retail357.former365);window.changed365=companies.filter(plan365);
        let names=[...new Set(companies.map(l=>l.retail357.name))],newItems=Object.keys(pantry365);
        [companies.length,new Set(companies.map(l=>l.n)).size,names.length,banners.length,changed365.length,banners.every(l=>serviceSearch(l).includes(l.retail357.former365)&&searchExtras361(l).includes(l.retail357.former365)),newItems.length,newItems.every(k=>!!ITEMS[k]&&!!unit365(k,4)&&stores357().some(id=>orderCatalog(L[id]).includes(k))),companies.every(l=>l.retail357.added.every(k=>!!package365(k)&&!!ITEMS[k])),frame54()]''');assert a==[448,448,85,97,241,True,18,True,True,0],a
        a=q('''let err=[],shape=new Set();for(const l of changed365){let cells=new Set();shape.add(l.retail357.layout365);for(const f of roomFurniture(l.id)){let [w,h]=furnSize(f);for(let i=0;i<w;i++)for(let j=0;j<h;j++){let x=f.i+i,z=f.j+j,k=x*16+z;if(x<0||x>10||z<0||z>7||z>=7&&x===5||cells.has(k))err.push([l.n,x,z]);cells.add(k)}}} [shape.size,err.slice(0,5)]''');assert a==[20,[]],a
        a=q('''let used=0,checks=0,err=[],tested=new Set();for(const l of changed365){let key=l.retail357.layout365+'_'+l.seq%2;if(tested.has(key))continue; tested.add(key); closeAll();if(p.lot)exitLot();visitAt(l);let first=frame54(),id=enter349(l.id,12);if(first||frame54()||l.id!==id||!canStand(door,.29,l.id))err.push([id,l.id,'door']);for(const v of roomFurniture().filter(k=>k.prop||k.k==='counter')){checks++;if(!routeStep(p,{kind:'packUp',station:v}))err.push([l.id,v.k,v.i,v.j])}if(l.retail357.book365){used++;fixtureUse(roomFurniture().find(f=>f.prop==='leaf365'));if(current()?.id!=='shelf364'||fit349()>0)err.push(l.id)}}[tested.size,checks,used,err.slice(0,4)]''');assert a[0]>=38 and a[1]>=299 and a[2]>=4 and not a[3],a
        print('PASS · 85 names, 97 aliases, 18 product labels, 241 rooms,',a[0],'layout/mirror pairs and',a[1],'station paths, café & library shelves')
        q('''closeAll();exitLot();handUnit().data.apps.push('Orders');openMap();0''');k=q('banners.find(l=>l.retail357.partner365).id');old=q('L["'+k+'"].retail357.former365')
        page.locator('#query160').fill(old);page.locator('#query160').press('Enter');assert q("mapPick?.id")==k
        panel.get_by_role('button',name='QuickCart').first.tap();a=q('''[current().id,current().arg.store==="'''+k+'''",!!document.querySelector('.pack365'),$('panel').innerText.includes('Stockyard partner'),fit349(),frame54()]''');assert a==['orders',True,True,True,0,0],a
        page.set_viewport_size({'width':320,'height':600})
        a=q('''let h=banners.find(l=>l.retail357.partner365);enter349(h.id);show('shop',{branch:h.id,id:h.template});let pos=usedSpace(G.inv),n=price('juice64',h.id);[n,stock(h.id,'juice64'),pos,fit349(),frame54()]''');panel.locator('.shelf365').filter(has_text='Brightwell').first.get_by_role('button',name='Buy').first.tap()
        b=q('''let h=L[p.lot];let n=stock(h.id,'juice64'),id=h.id,r=reload54();let delta=usedSpace(G.inv);useItem('juice64');[r,n,stock(id,'juice64'),delta,usedSpace(G.inv),G.cash,frame54()]''');assert a[3:]==[0,0] and b==[0,a[1]-1,a[1]-1,a[2]+2,a[2],8500-a[0],0],(a,b)
        print('PASS · legacy search to current partner in Maps and QuickCart, 320px store, two-liter pack consumed after reload')
    finally:page.close()
if __name__=='__main__':
    try:districts();assert not errors,errors
    finally:browser.close();pl.stop()
