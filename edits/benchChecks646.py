"""One shop rule: whatever the desk offers, it can do, gearbox included; keys handed over; parts by mail, skill and garage needed, refunds, saves, bad saves, layout."""
from cityChecks349 import open_city,browser,pl,errors
SET=r"""window.B=re=>[...$('panel').querySelectorAll('button')].find(b=>re.test(b.textContent));
 window.car646=(ty=0)=>{closeAll();p.q=[];p.ride=0;if(p.lot)exitLot();G.heat=0;G.h=11;G.cash=90000;G.flags.traffic=G.flags.streetLife=G.flags.motives=G.flags.biology=false;const c=G.cars.find(c=>c.own);Object.assign(c,{type:ty,removed:false,stored:false,s:0,hp:100,fuel:100,tune:0,flooded:false,driver:null,mods:{engine:0,tires:0,armor:0,audio:0,spoiler:false}});c.build=readBuild({});return c};
 window.run646=()=>{let n=0;while(p.q.length&&n++<9000){simulate(.05);if(ui.length&&!p.q.length)break}return n};
 window.shop646=(d,how,ty=0)=>{const c=car646(ty),e=L.paint.entry;Object.assign(p,freeFoot(e),{lot:'',ride:0});Object.assign(c,{x:outside().x+d,z:outside().z});if(how==='in'){visitAt(L.paint);enterLot('paint',false,true);closeAll()}if(how==='car'){sitIn(c);closeAll()}return c};0"""
def main():
 pg,q=open_city();pg.set_default_timeout(200000);q(SET)
 r=q(r"""(()=>{const out=[];for(const how of ['foot','car','in'])for(const d of [3,5,8,10,12]){const res=[];
  for(const what of ['engine','gear']){const c=shop646(d,how);openGarage();if(!ui.length){res.push('not seen');continue}
   if(what==='engine'){const b=B(/Fit ·/);if(b.disabled){res.push('off');continue}b.click()}else{B(/^Gearbox|Gearbox ·/).click();const b=$('panel').querySelector('button.primary');if(!b||b.disabled||/Stand beside/.test($('panel').innerText)){res.push('off '+$('panel').querySelector('.note')?.innerText);continue}b.click()}
   const cash=G.cash;B(/Approve/).click();run646();res.push(what==='engine'?c.mods.engine===1&&G.cash<cash:!!fitted562(c)&&G.cash<cash&&current()?.id==='garage')}
  out.push([how,d,...res])}
  // Every job, for a registered car and for one that is not: same answer.
  const J={engine:[c=>openGarage(),/Fit ·/,c=>c.mods.engine],repair:[c=>openGarage(),/^Repair/,c=>c.hp>99],service:[c=>openGarage(),/Full service/,c=>c.service>99],tune:[c=>openGarage(),/Stage 1/,c=>c.tune],spoiler:[c=>{Object.assign(c.mods,{engine:3,tires:3,armor:3,audio:3});openGarage()},/^Fit · \$/,c=>c.mods.spoiler],respray:[c=>{show('garage',{id:c.id,col:'#123456'})},/^Respray/,c=>c.col==='#123456'],
   gearbox:[c=>show('gearbox562',{id:c.id,shop:true}),/Install manual/,c=>!!fitted562(c)],brakes:[c=>show('rideBuild',{id:c.id,shop:true}),/Performance pads/,c=>rig(c).brakes],suspension:[c=>show('rideBuild',{id:c.id,shop:true}),/Lowering springs/,c=>rig(c).chassis],drivetrain:[c=>show('rideBuild',{id:c.id,shop:true}),/transmission cooler/i,c=>rig(c).trans],economy:[c=>show('rideBuild',{id:c.id,shop:true}),/Low-rolling/,c=>rig(c).power],
   finish:[c=>show('rideBuild',{id:c.id,shop:true,color:'#224466'}),/Apply finish/,c=>c.col==='#224466'],tires:[c=>show('runningGear44',{id:c.id}),/Sharper/,c=>rig(c).compound==='summer'],steering:[c=>show('runningGear44',{id:c.id}),/Quick steering/,c=>rig(c).sportRack],pair:[c=>{set295(c).forEach(t=>t.life=40);show('wheels295',{id:c.id})},/Replace front/,c=>c.rubber295[0].life>99],body:[c=>show('inspect437',{id:c.id,part:0,shop:true}),/^Fix|^Repair|\$\d+/,c=>!(c.panels290?.[0]>0)]};
  const policy={};for(const k in J)policy[k]=[true,false].map(own=>['foot','car','in'].map(how=>{const c=shop646(how==='in'?4:9,how);c.own=own;c.stolen=!own;c.col='#c44845';c.service=k==='service'?40:100;if(k==='repair'||k==='body'){c.hp=70;c.panels290=[30,0,0,0]}J[k][0](c);const b=B(J[k][1]);if(!b||b.disabled){c.own=true;return 'off'}const m=G.cash;b.click();const y=B(/Approve|^Repair|^Fit|Continue|Confirm/);if(y&&current()?.id==='confirm')y.click();else $('panel').querySelector('button.primary')?.click();run646();const ok=!!J[k][2](c)&&G.cash<m&&!p.ride;c.own=true;c.stolen=false;closeAll();return ok}).join());
  // A car with its driver in it, or a patrol car, is nobody's to hand in.
  const busy=[];for(const o of [{ai:true,vacant:false},{stand:true,vacant:false},{patrol:true}]){const c=shop646(5,'foot');Object.assign(c,{own:false,...o});for(const v of G.cars)if(v!==c&&dist(v,p)<30)v.removed=true;$('toast').replaceChildren();openGarage();busy.push(!ui.length&&!shop647(c));Object.assign(c,{own:true,ai:false,stand:false,vacant:true,patrol:false});closeAll()}
  // Parts stay on a car that is not yours, through a save.
  const s=shop646(6,'foot');s.own=false;s.stolen=true;changeBox562(s);rig(s).brakes=2;const g=readState(JSON.parse(JSON.stringify(G))),t=g.cars.find(v=>v.id===s.id),kept=[!!t?.build?.swap562,t?.build?.brakes];s.own=true;s.stolen=false;changeBox562(s);
  // Handling page and tires from the desk, 10 m away.
  const h=shop646(10,'foot');show('rideBuild',{id:h.id,shop:true});const bb=B(/Performance pads/);const on=!bb.disabled;bb.click();B(/Approve/).click();run646();const brakes=h.build.brakes;
  const w=shop646(40,'foot');show('gearbox562',{id:w.id});const far=$('panel').innerText;closeAll();return {out,policy,busy,kept,handling:[on,brakes],far:[/Tessa Respray fits it/.test(far),/Order parts/.test(far)]}})()""")
 for v in r['out']:print('  ',v)
 for k,v in r['policy'].items():print('  ',k,v)
 print('  ',r['busy'],r['kept'],r['handling'],r['far']);assert all(v[2]==v[3] and v[2] is True for v in r['out']) and all(v==['true,true,true']*2 for v in r['policy'].values()) and all(r['busy']) and r['kept']==[True,2] and r['handling']==[True,1] and r['far']==[True,True]
 r=q(r"""(()=>{const o={},c=car646();const home=homeLot(),b=home.apron;delete G.parts646;Object.assign(c,{x:b.x,z:b.z,a:b.a});Object.assign(p,freeFoot(sideSpot(c,1)),{lot:'',ride:0});p.skills.mechanic=2;
  const cash=G.cash;show('bench646',{id:c.id});B(/Order · \$\d+/);const row=[...$('panel').querySelectorAll('.listrow')].find(e=>/speed kit/.test(e.innerText));row.querySelector('button').click();B(/^Order ·/).click();const v=G.parts646.list[0];o.order=[v.k,cash-G.cash,v.price,garagePrice(kits562[0].fee)>v.price,v.ready>now()&&v.ready<now()+48];o.early=why646(c,v,offer646(c,'gearbox'));
  buy646(c,'gearbox');o.once=G.parts646.list.length;closeAll();advance(v.ready-now()+.1);fulfillmentTick();o.told=v.told;o.skill=why646(c,v,offer646(c,'gearbox'));fit646(c,v);o.noskill=p.q.length;
  p.skills.mechanic=6.5;const at={x:p.x,z:p.z};Object.assign(p,freeFoot(L.diner.entry));o.away=why646(c,v,offer646(c,'gearbox'));Object.assign(p,at);o.ok=why646(c,v,offer646(c,'gearbox'));
  const g=readState(JSON.parse(JSON.stringify(G)));o.save=JSON.stringify(g.parts646)===JSON.stringify(G.parts646);
  closeAll();show('bench646',{id:c.id});B(/^Fit$/).click();const h=now();run646();o.fit=[!!fitted562(c),G.parts646.list.length,+(now()-h).toFixed(1),current()?.id];closeAll();
  // Each other system, stored inside the garage as well as on the drive.
  o.all=[];for(const k of ['engine','tune','trans','brakes','chassis','power','armor','audio','spoiler']){const f=offer646(c,k);p.skills.mechanic=10;G.parts646.list.push({id:++G.parts646.seq,car:c.id,k,lv:f.lv,back:false,name:f.name,price:f.price,ready:0,told:true});fit646(c,G.parts646.list.at(-1));run646();closeAll();o.all.push(levelOf501(c,k))}
  secure163(c);visitAt(home);enterLot(homeId(),false,true);closeAll();o.garage=[!!garageAccess(c),bench646(c)];if(p.lot)exitLot();
  // Refund when the shop got there first, and when the car is gone.
  const f=offer646(c,'engine');G.parts646.list=[{id:900,car:c.id,k:'engine',lv:f.lv,back:false,name:f.name,price:f.price,ready:0,told:true}];c.mods.engine++;o.stale=why646(c,G.parts646.list[0],offer646(c,'engine'));const m=G.cash;c.own=false;mail646();c.own=true;o.refund=G.cash-m===f.price&&!G.parts646.list.length;
  o.bad=JSON.stringify(read646({seq:'x',list:[{k:'gearbox',ready:'no'},{k:'__proto__',ready:1,id:1,car:1},{id:4,car:2,k:'engine',lv:99,name:'<b>',price:-5,ready:3},{id:4,car:2,k:'tune',ready:3},null]}));
  o.bike=offer646({type:20,build:{}},'engine');o.ev=offer646({type:27,build:{},mods:{},tune:0},'gearbox');o.cars=CAR.map((d,i)=>i).every(i=>Object.keys(need646).every(k=>{const f=offer646({type:i,build:readBuild({}),mods:{},tune:0},k);return !f||f.price>0&&f.hours<=6&&f.name&&f.need<=6}));return o})()""")
 for k,v in r.items():print('  ',k,v)
 assert r['order'][0]=='gearbox' and r['order'][1]==r['order'][2] and r['order'][3] and r['order'][4] and 'Arrives' in r['early'] and r['once']==1 and r['told'] and 'Needs Mechanical 6' in r['skill'] and r['noskill']==0 and 'garage' in r['away'] and r['ok']=='' and r['save'] and r['fit'][:2]==[True,0] and r['fit'][3]=='bench646' and r['all']==[1]*9 and r['garage']==[True,True] and 'No longer' in r['stale'] and r['refund'] and r['bad'].count('"k"')==1 and r['bike'] is None and r['ev'] is None and r['cars']
 pg.close()
 from PIL import Image
 ims=[]
 for t,w,h in ((False,1180,770),(True,390,844),(True,320,568)):
  pg,q=open_city(t);pg.set_viewport_size({'width':w,'height':h});q(SET)
  q("(()=>{const c=shop646(10,'foot');openGarage();show('gearbox562',{id:c.id,shop:true})})();0");pg.wait_for_timeout(200)
  for js in ("0","(()=>{const c=car646();G.parts646={seq:1,list:[{id:1,car:c.id,k:'gearbox',lv:1,back:false,name:offer646(c,'gearbox').name,price:306,ready:0,told:true}]};show('bench646',{id:c.id})})();0"):
   q(js);pg.wait_for_timeout(200);f=q("(()=>{const e=$('panel');return e.scrollWidth<=e.clientWidth+1&&[...e.querySelectorAll('button')].every(b=>b.scrollWidth<=b.clientWidth+2)})()");print(w,h,f);assert f
   pg.screenshot(path='/tmp/k.png');a=Image.open('/tmp/k.png').convert('RGB');a.thumbnail((700,720));ims.append(a)
  pg.close()
 im=Image.new('RGB',(sum(a.width for a in ims),720));x=0
 for a in ims:im.paste(a,(x,0));x+=a.width
 im.save('/tmp/bench646.jpg',quality=86)
if __name__=='__main__':
 try:main();assert not errors,errors;print('PASS · one policy for sixteen jobs, registered or not, keys, order, skill, garage, refunds, saves, layout')
 finally:browser.close();pl.stop()
