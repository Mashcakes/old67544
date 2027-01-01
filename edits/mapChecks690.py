"""Actual sheet ink on phones and in desktop windows, not just the map canvas."""
from cityChecks349 import open_city,browser,pl,errors
from slotChecks651 import SET

INK=r'''window.ink690=()=>{
 const root=$('panel').querySelector('.sheet160');let low=21,n=0,bad=[];
 const rgb=c=>c.match(/[\d.]+/g).map(Number),mix=(top,bottom)=>top.slice(0,3).map((v,i)=>v*(top[3]??1)+bottom[i]*(1-(top[3]??1)));
 const light=c=>c.slice(0,3).reduce((v,a,i)=>{a/=255;return v+[.2126,.7152,.0722][i]*(a<=.04045?a/12.92:((a+.055)/1.055)**2.4)},0);
 if(root.clientWidth+1<root.scrollWidth)bad.push('sheet');
 for(const e of root.querySelectorAll('.selected-dest :is(b,strong,small,span,p),.passport-note :is(p,strong,.tag),.coast-card :is(b,small,span),.zone-legend span,.districts-list small,#places .choice>span,#places .choice>small,#matches311 b,#matches311 small,.tag')){
  if(!e.getClientRects().length||!e.innerText?.trim()||e.closest('svg'))continue;
  const s=getComputedStyle(e),ink=rgb(s.webkitTextFillColor||s.color),path=[];
  for(let t=e;t;t=t.parentElement){path.push(t);if(t.matches('.atlas361'))break}
  let backgrounds=[[255,255,255]];
  for(const t of path.reverse()){
   const st=getComputedStyle(t),bg=rgb(st.backgroundColor),ends=st.backgroundImage.match(/rgba?\([^)]+\)/g);
   backgrounds=backgrounds.map(b=>mix(bg,b));if(ends)backgrounds=backgrounds.flatMap(b=>ends.map(c=>mix(rgb(c),b)))
  }
  for(const bg of backgrounds){const x=light(mix(ink,bg)),y=light(bg),c=(Math.max(x,y)+.05)/(Math.min(x,y)+.05);low=Math.min(c,low);n++;if(c<4.5||e.scrollWidth>e.clientWidth+1||s.opacity==='0')bad.push([e.innerText.slice(0,26),+c.toFixed(2),e.scrollWidth-e.clientWidth])}
 }
 return [bad.slice(0,4),+low.toFixed(2),n]
};window.test690=()=>{
 let min=21,total=0;const issues=[];
 const check=k=>{const [bad,low,n]=ink690();if(bad.length)issues.push([k,bad]);if(n)min=Math.min(min,low);total+=n};
 for(const [i,k] of ['fuel','all','coast','sights','reports','services','parking','sale','transit135'].entries()){
  switchMap(k);check(k);
  if(k==='fuel')for(const s of fuelStops){select361(s);check(s.id);if(!$('panel').querySelector('.pump-detail .between').textContent.includes(usDistance44(Math.round(routeLen(outside(),s)))))issues.push('units')}
  if(k==='all'){select361(L.clinic);check('clinic');type361('Gas');check('search')}
 }
 return [issues,min,total,fit349(),gl.getError()]
};0'''

def maps(touch):
 page,q=open_city(touch);page.set_default_timeout(65000);panel=page.locator('#panel');q(INK)
 try:
  for k in (['leaf','moto'] if touch else ['pc']):
   q('closeAll();rate=0;G.h=12;G.flags.rent=false;0')
   if k=='pc':
    q("enter349('home');show('computer');0")
    for name in ['Applications','Googie Maps']:panel.get_by_role('button',name=name,exact=True).first.click(timeout=15000)
    q('mapOwner361().palette=1;0')
   else:
    assert q('''G.modern.phone='%s';G.modern.phones[G.modern.phone]??=loadMachine({charge:91},false);mapUnit160().theme170='light';openFuelMap();mapOwner361().palette=0;redraw();day361(handUnit())'''%k)
   for w,h in ([(320,568),(390,844)] if touch else [(1366,816)]):
    page.set_viewport_size({'width':w,'height':h});page.wait_for_timeout(195);r=q('G.modern.miles='+str(w!=320).lower()+';test690()');print(k,w,r)
    assert not r[0] and r[1]>=4.5 and r[2]>80 and r[3:]==[0,0],r
   r=q('''mapOwner361().palette=2;switchMap('fuel');select361(fuelStops[1]);const dark=getComputedStyle($('panel').querySelector('.fuel-banner b')).color;mapOwner361().palette=1;redraw();[dark,getComputedStyle($('panel').querySelector('.fuel-banner b')).color]''');assert r[0]=='rgb(255, 255, 255)' and r[0]!=r[1],r
 finally:page.close()

def handoff(touch):
 page,q=open_city(touch);page.set_default_timeout(49000);q(SET)
 try:
  r=q('''set651({water:1});moveIn(G.people.nia);closeAll();G.modern.phones.moto=loadMachine({charge:69},false);G.modern.phones.moto.place300=carried300();G.inv.water=bagLimit()-1;kit651();let ok=switch301('moto');[!canPack301(),packed301(),usedSpace(G.inv)===bagLimit(),ok,agree651()]''');assert r==[True,1,True,True,''],r
  q("show('debug',{tab:'device',unit371:'phone:moto'});0")
  page.locator('#panel').get_by_role('combobox',name='Map appearance',exact=True).select_option(label='Light',timeout=7000)
  r=q('''closeAll();switchMember('nia');let access=switch301('leaf');const other=packed301();let first=reload54();switchMember('me');const held=packed301(),k=mapUnit160().atlas361.palette;let o=open651('shelf');move651(o,'phone','box');closeAll();switchMember('nia');let second=reload54();const m=handUnit(),where=location301(m);show('map');const lock=$('panel').innerText;closeAll();[access,other,first,held,k,second,where,phone361(),store651().left.moto?.by,lock.includes('Not available')&&!lock.includes('Home shelves'),G.modern.phones.leaf.atlas361.palette]''');assert r[:6]==[False,0,0,1,1,0] and 'Home shelves' in r[6] and r[7:]==[False,'me',True,0],r
  r=q('''const o=open651('shelf');move651(o,'boxphone:moto','pocket:0');closeAll();const a=phone361();switchMember('me');const before=usedSpace(G.inv),next=switch301('leaf');const err=reload54();[a,next,err,usedSpace(G.inv)===before,packed301(),mapUnit160().atlas361.palette,!!store651().left.moto,agree651(),gl.getError()]''');assert r==[True,True,0,True,1,0,False,'',0],r
  print('PASS',touch,'two residents, full pack, second phone on shelf, local appearance, two reloads and physical pickup')
 finally:page.close()
if __name__=='__main__':
 try:
  for t in [False,True]:handoff(t);maps(t)
  assert not errors,errors
 finally:browser.close();pl.stop()
