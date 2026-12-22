"""Main street: exercise shop, inventory, NPCs, app orders and saves together."""
from cityChecks349 import open_city, pl, browser, errors
import sys

def retail():
    page,q=open_city(True)
    panel=page.locator('#panel')
    def click(text):panel.get_by_role('button',name=text).first.tap()
    try:
        x=q('''window.chains=blocks.filter(l=>l.retail357);window.grocers=chains.filter(l=>l.retail357.basket);window.ware=grocers.find(l=>l.retail357.key===1);
         let added=Object.keys(goodsList357),list=stores357();G.flags.socialEvents=false;G.flags.motives=false;
         [chains.length,new Set(chains.map(l=>l.n)).size,grocers.length,new Set(grocers.map(l=>l.retail357.name)).size,
          new Set(grocers.map(l=>l.retail357.layout)).size,list.length,added.length,added.every(k=>own(ITEMS,k)&&list.some(id=>orderCatalog(L[id]).includes(k))),list.every(id=>shopSite(L[id])&&orderCatalog(L[id]).length),grocers.every(l=>publicStop(l)&&serviceOpen(l,openHour352(l)+3.9)&&serviceSearch(l).includes(l.retail357.alias)),frame54(),new Set(grocers.map(l=>l.retail357.key)).size,new Set(grocers.map(plan365)).size]''')
        assert x==[448,448,32,12,3,60,24,True,True,True,0,8,8],x
        print('PASS · 448 distinct branches, 32 grocery branches, 12 banners, 8 formats & plans, 3 legacy layouts, hours, products, aliases and 60 QuickCart stores')
        x=q('''window.basket357=()=>[price('riceBox',ware.id),stock(ware.id,'riceBox'),G.cash,days357(),G.inv.riceBox||0,fit349(),frame54()];enter349(ware.id);show('shop',{id:ware.template,branch:ware.id});basket357()''')
        click('Join for $15');click('Cancel');assert q('basket357()')==x
        click('Join for $15');click('Join · $15');click('Buy $');b=q('basket357()')
        assert b[0]<x[0] and b[1:]==[x[1]-1,x[2]-15-b[0],7,1,0,0],(b,x)
        x=q('''useItem('riceBox');closeAll();const app=handUnit().data.apps;if(!appOn('Orders'))app.push('Orders');show('orders',{store:ware.id});[G.inv.riceBox||0,$('panel').innerText.includes('Member prices'),fit349()]''');assert x==[0,True,0],x
        if '--shots' in sys.argv:page.wait_for_timeout(360);page.screenshot(path='.tmp/club357.png')
        x=q('''let s=shop214(),o=current().arg;Object.assign(s,{store:ware.id,delivery:true,cart:{riceBox:1},paid:true,drop:true});G.bank=1500;o.quote214=checkoutPrice(ware,s.cart,true).total;placeCart(o);let bank=G.bank,stocked=stock(ware.id,'riceBox'),r=reload54(),cart=G.town.orders.at(-1);advance(4);[r,G.bank===bank,stocked,cart?.store===ware.id,G.carry.shelf.riceBox,retail357().receipts.map(t=>t.order),days357(),frame54()]''');assert x==[0,True,b[1]-1,True,1,[True,False],7,0],x
        print('PASS · membership canceled then signed, actual store purchase, consumption, prepaid delivery after reload and shared receipts')
        x=q('''G.weather='Clear';G.h=19.4;let v=ware.retail357,deal=deal357(ware,'rotisserie'),sale=price('rotisserie',ware.id);G.h=9;let r={cash:0,stress:3};setStock(ware.id,v.feature,5);errand357(ware,r,{roll:0});let bare=[stock(ware.id,v.feature),r.stress];r.cash=99;errand357(ware,r,{roll:0});let quote=checkoutPrice(ware,{riceBox:1},true);G.weather='Rain';let rain=checkoutPrice(ware,{riceBox:1},true);let f=residentCard();f.card=1;let checks=[handoff357({delivery:true},{wine:1}),handoff357({delivery:false},{wine:1})];f.card=0;checks.push(handoff357({delivery:false},{wine:1}));G.day=8;[deal,price('rotisserie',ware.id)>sale,bare,r.stress,stock(ware.id,v.feature),r.cash<99,rain.picked>quote.picked,checks,days357(),frame54()]''');assert x==['Closing deal',True,[5,4],3,4,True,True,[False,True,False],0,0],x
        x=q('''G.day=1;G.h=15;setFront72('Clear');G.front72.at=0;let r={cash:80,stress:4};setStock(ware.id,'water',5);errand357(ware,r,{roll:0});[outdoor182(now(),G.weather,ware).temp>=32,r.shop366.want,r.shop366.k,stock(ware.id,'water')]''');assert x==[True,'water','water',4],x
        x=q('''let chosen=grocers.filter((v,i)=>grocers.findIndex(l=>l.retail357.key===v.retail357.key)===i);let frames=chosen.map(l=>{closeAll();if(p.lot)exitLot();visitAt(l);let c=frame54(),id=enter349(l.id,12);show('shop',{id:l.template,branch:id});return [id===l.id,c,frame54(),fit349()]});[frames.length,frames.every(f=>f[0]&&!f[1]&&!f[2]&&!f[3])]''');assert x==[8,True],x
        print('PASS · weather, closing discount, club expiry, NPC cash & stock, ID check and eight exterior/interior render pairs')
    finally:page.close()
if __name__=='__main__':
    try:retail();assert not errors,errors
    finally:browser.close();pl.stop()
