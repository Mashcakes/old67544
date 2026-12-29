"""Top-left block at every size; only lights and sirens the character can see or hear; lean by speed and turn; motorcycles and solo falls; save and pick up."""
from cityChecks349 import open_city,browser,pl,errors
import policeChecks627 as P
def block(touch):
 pg,q=open_city(touch);pg.set_default_timeout(60000)
 for w,h in ([(390,844),(320,568),(844,390),(768,1024)] if touch else [(1440,900),(1024,668)]):
  pg.set_viewport_size({'width':w,'height':h})
  for js in ("if(p.lot)exitLot()","enter349('home',18)"):
   q(js+";closeAll();hudTimer=0;updateHUD();0");pg.wait_for_timeout(160)
   r=q("(()=>{const s=$('status').getBoundingClientRect(),t=$('rate').getBoundingClientRect(),b=[...$('rate').children].map(e=>e.getBoundingClientRect());return [abs(t.top-s.bottom)<1.1,abs(t.left-s.left)<1&&abs(t.width-s.width)<1.1,b.every((x,i)=>x.right<=t.right+.5&&(!i||x.left>=b[i-1].right-.5)),[...$('rate').children].every(e=>e.scrollWidth<=e.clientWidth+1)]})()")
   assert all(r),(w,h,js,r)
 print('Top left joined',touch);pg.close()
def senses(q):
 r=q(r"""(()=>{const out={};const set=(ahead,side,o={})=>{boot627(5);G.flags.traffic=false;for(const c of G.cars)if(c.ai)c.removed=true;runs201.clear();const l=leg627([4,3],[3,4]),c=G.cars.find(c=>c.own);Object.assign(c,lanePoint(l,58,3.25),{s:0,removed:false,stored:false,hp:100,fuel:100});if(!o.foot)sitIn(c);Object.assign(p,o.foot?{...lanePoint(l,58,3.25),lot:''}:coords(c));p.a=l.a;camYaw=l.a;camMode=0;
   const at=localPoint({...lanePoint(l,58,3.25),a:l.a},side,ahead),u=makeCar(nextCarId(),o.type??8,at.x,at.z,l.a,'#253b5d');Object.assign(u,{pursuit:!o.dark,vacant:false,duty:'respond',response:!!o.ems&&!o.dark});if(o.type===11)u.engine289=0;G.cars.push(u);senses631.at=-9;if(o.inside)enter349('home',12);const s=sense631();show631('');return [s.lights,s.label,$('wanted').textContent.trim(),$('tr').dataset.lights631]};
  out.ahead=set(30,0);out.behind=set(-30,0);out.behindFoot=set(-30,0,{foot:true});out.dark=set(30,0,{dark:true});out.far=set(200,0);out.inside=set(20,0,{inside:true});out.ambulance=set(30,0,{type:11,ems:true});
  // Heat, reports and searches alone never put anything on the screen.
  boot627(5);for(const c of G.cars)if(c.ai)c.removed=true;runs201.clear();G.heat=4;G.search=60;G.local.bolos=[{id:9,kind:'Assault',level:4,person:p.id,until:now()+9}];senses631.at=-9;readStreet518();out.hidden=[$('wanted').textContent,$('tr').dataset.lights631||''];return out})()""")
 for k,v in r.items():print('  ',k,v)
 assert r['ahead'][0]=='police' and r['behind'][:2]==['police','Lights behind you'] and r['behindFoot'][:2]==['','Siren nearby'] and r['dark'][:2]==['',''] and r['far'][:2]==['',''] and r['inside'][:2]==['',''] and r['ambulance'][0]=='medical' and r['hidden']==['',''],r
def bikes(q):
 r=q(r"""(()=>{const run=(type,v,w,sec=2)=>{const b=makeCar(900+type,type,0,0,0,'#fff');b.ai=true;b.driver=p.f;for(let i=0;i<sec*20;i++){worldTime+=.05;b.s=v;b.a+=w*.05;lean632(b)}return +lean632(b).toFixed(2)};return {right:run(20,12,.5),left:run(20,12,-.5),faster:run(20,16,.4),slower:run(20,8,.4),straight:run(20,15,0),bicycle:run(22,6,.5),board:run(24,5,.9),wild:run(20,40,3)}})()""");print('Lean, radians',r)
 assert r['right']>.4 and abs(r['right']+r['left'])<.03 and r['faster']>r['slower'] and abs(r['straight'])<.02 and .2<r['bicycle']<.45 and r['board']<=.18 and r['wild']<=.73,r
 r=q(r"""(()=>{const go=(type,v,o={})=>{boot627(5);G.flags.traffic=G.flags.accidents=false;for(const c of G.cars)if(c.ai)c.removed=true;const l=leg627([4,3],[3,4]),car0=G.cars.find(c=>c.own),b=makeCar(nextCarId(),type,0,0,l.a,'#d8563a');Object.assign(car0,lanePoint(l,o.wall?20:58,3.25),{s:0,removed:false,stored:false,hp:100,type:0});Object.assign(b,lanePoint(l,o.wall?58:52,3.25),{own:true,hp:100});G.cars.push(b);
   let m=b;if(o.parked){Object.assign(b,lanePoint(l,64,3.25),{vacant:true});sitIn(car0);m=car0}else sitIn(b);controlsFor(car()).secure=!o.bare;m.s=v;const hp=p.hp;
   if(o.wall){const hit={nx:-sin(l.a),nz:cos(l.a),depth:.1,environment:true};resolveHit(b,hit,v)}
   else for(let i=0;i<30&&!b.laid512;i++){worldTime+=.05;moveVehicle(m,sin(m.a)*m.s*.05,-cos(m.a)*m.s*.05);if(m.s<.2)break}
   const down=!!b.laid512,off=p.ride!==b.id,hurt=+(hp-p.hp).toFixed(0);for(let i=0;i<40;i++){worldTime+=.05;slide512(.05)}const err=frame54(0);
   let keep=null,up=null;if(o.save){saveGame('b632',true);loadGame('b632');closeAll();const c=G.cars.find(c=>c.id===b.id);keep=!!c?.laid512;worldTime+=9;c.hp=80;sitIn(c);up=[car()===c,!c.laid512]}
   return [down,off,hurt,Math.round(b.hp),err,canStand(p,.3)||!!p.ride,keep,up]};
  return {motoCar:go(20,14,{save:true}),motoTap:go(20,3),motoParked:go(21,9,{parked:true}),motoWall:go(20,14,{wall:true}),bareWall:go(20,14,{wall:true,bare:true}),bikeWall:go(22,7,{wall:true}),bikeSlow:go(22,3.5,{wall:true})}})()""")
 for k,v in r.items():print('  ',k,v)
 a=r['motoCar'];assert a[0] and a[1] and a[2]>0 and a[6] and a[7]==[True,True] and not r['motoTap'][0] and r['motoParked'][0] and r['motoParked'][2]==0 and r['motoWall'][0] and r['motoWall'][1] and r['bareWall'][2]>=r['motoWall'][2] and r['bikeWall'][0] and not r['bikeSlow'][0] and all(v[4]==0 and v[5] for v in r.values()),r
if __name__=='__main__':
 try:
  block(False);block(True);pg,q=open_city();pg.set_default_timeout(150000);q(P.BOOT);senses(q);bikes(q);pg.close();assert not errors,errors;print('PASS · block, senses, lean, falls, save, pick up')
 finally:browser.close();pl.stop()
