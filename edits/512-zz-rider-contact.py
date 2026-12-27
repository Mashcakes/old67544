# 512 continued · a rider and frame can come apart. They do not pin the
# other vehicle to the same swept contact until both stop moving.
before(2863,part('spill512.js'))
edit(2863,' const liable219=responsible219(c,b,old,nv,otherV,hit,speed);', ''' const liable219=responsible219(c,b,old,nv,otherV,hit,speed);
 if(b&&lightRide(c)!==lightRide(b)&&spill512(c,b,hit,speed,liable219))return;''')
edit(2842,'if(b===c||b.removed||abs(b.x-x)>ex+5','if(b===c||b.removed||b.laid512||abs(b.x-x)>ex+5')
edit(2842,'function sitIn(c){', '''function sitIn(c){
 if(rising512(p))return;
 if(c.laid512){
  if(!c.hp)return toast('Repair the frame before riding.');
  if(blockedAt(c,c.x,c.z,c.a))return toast('Wait for space to lift the frame.');
  sliding512.delete(c);delete c.laid512;delete c.tip512
 }''')
# An overturned frame can be stepped around and picked up, not a standing traffic obstruction.
edit(2899,'if(b===c||b.removed||b.deck88&&carLevel88(b)>2.74)continue;', 'if(b===c||b.removed||b.laid512||b.deck88&&carLevel88(b)>2.74)continue;')
edit(2863, 'moveVehicle(c,sin(ang)*c.s*dt,-cos(ang)*c.s*dt,da);','moveVehicle(c,sin(ang)*c.s*dt,-cos(ang)*c.s*dt,da);if(c.laid512)return;')
edit(2959,'worldTime+=dt;G.link134.time+=dt;', 'worldTime+=dt;if(sliding512.size)slide512(dt);G.link134.time+=dt;')
edit(2300,"p.down?'down':p.seated?", "p.down||rising512(p)?'down':p.seated?")
edit(2795,"1,jump>0?'jump':G.surrender", "1,rising512(p)?'down':jump>0?'jump':G.surrender")
edit(2554," const hush=act==='quiet52'?lower52:", """ const fall=fallen&&!pose&&fallPose512(f);
 if(fall){x=mix(fall.from.x,x,fall.progress);z=mix(fall.from.z,z,fall.progress);y+=fall.height}
 const hush=act==='quiet52'?lower52:""")
edit(2554,"roll=fallen?1.54:", "roll=fallen?(fall?.angle??1.54):")
edit(2105,'(open?1.76:belt?1:1.62)', '(open?1.76*(lightRide(c)&&beltOn(c)?.81:1):belt?1:1.62)')
# Clear the transient input state, not the player's activity queue, during a fall.
edit(2962,'else if(G.surrender||held339())','else if(rising512(p)){runAnim=0;walkTarget=null}else if(G.surrender||held339())')
edit(3036,'function handleKey(k){',"function handleKey(k){\nif(playing&&p&&rising512(p)&&k!=='escape'&&k!=='c')return;")
edit(2617,"if(!c.showroom)disc(0,.033,0,d.w*.58,d.l*.59,'#3a3742',10);", """if(!c.showroom)disc(c.laid512?c.laid512*.42:0,.033,0,c.laid512?.68:d.w*.58,d.l*.59,'#3a3742',10);
 if(c.laid512&&!c.showroom&&!board){
  const t=cl((worldTime-(c.tip512??-1))/.31,0,1);roll=c.laid512*1.47*t*(2-t)
 }""")
edit(1496,'function startWorld(g,loaded=false){', 'function startWorld(g,loaded=false){\n sliding512.clear();')
edit(1072,'if(v.hazards512===true&&!isOpenRide(c))c.hazards=true;', '''if(v.hazards512===true&&!isOpenRide(c))c.hazards=true;
if(lightRide(c)&&!c.ai&&!c.stand&&c.vacant&&abs(v.laid512)===1)c.laid512=Math.sign(v.laid512);''')
edit(1095,'if(c.hazards&&(c.own||c===car())&&!isOpenRide(c))v.hazards512=true;', '''if(c.hazards&&(c.own||c===car())&&!isOpenRide(c))v.hazards512=true;
 if(c.laid512&&lightRide(c))v.laid512=c.laid512;''')
edit(2423,'if(c.rescue201)a.rescue201=readCall201(c.rescue201);', '''if(c.rescue201)a.rescue201=readCall201(c.rescue201);
  if(Number.isFinite(c.spill512)&&c.spill512>0)a.spill512=c.spill512;''')
edit(2423,'if(a.wid!=null||a.witnessKey)resumeFoot(a,r);', '''if(a.wid!=null||a.witnessKey)resumeFoot(a,r);
  if(r.spill512>now()&&!r.care&&!r.rescue201&&!a.dead&&!a.ride&&a!==p){
   a.down=true;a.groundUntil=worldTime+90;a.recover=Math.min(now()+12,r.spill512);a.flavor='Injured in traffic';a.motion=0
  }else delete r.spill512;''')
edit(2423,"memory:'My car was taken.'})", "memory:r.spill512?'I fell in traffic.':'My car was taken.'})")
edit(2423,'a.down=a.inCustody=a.inCare=a.ward=a.seated=a.atRest=false;', 'winded512.delete(a.f);if(r)delete r.spill512;\n a.down=a.inCustody=a.inCare=a.ward=a.seated=a.atRest=false;')
