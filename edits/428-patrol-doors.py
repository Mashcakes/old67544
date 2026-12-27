# A police sedan has a back seat. Move its rear skin, crest, handle and
# window as a unit, not the mirror and the front passenger door. The normal
# entry, exchanges and saved vehicles use their existing meshes and controls.
before(3147,part('custody428.js'))
edit(2105,'function swing251(c,s,w,start){','function swing251(c,s,w,start,back=false){')
edit(2105,'const sweep=c.doorSide===s?cl(c.door||0,0,1):0;', 'const sweep=c.doorSide===s&&back===rear428(c,s)?cl(c.door||0,0,1):0;')
edit(2105,'function jamb251(c,s,w,start,end,trim){','function jamb251(c,s,w,start,end,trim,back=false){')
edit(2105,'if(c.doorSide===s&&c.door>.01){', 'if(c.doorSide===s&&c.door>.01&&back===rear428(c,s)){')
edit(2105,'function sideTrim251(c,s,w,l,cz,cd,low){', 'function sideTrim251(c,s,w,l,cz,cd,low){\n if(rear428(c,s))return;')
edit(2617,'  skin(end,tail)', '''  if(rear428(c,k))rearPanel428(c,k,w,h,col,end,tail,liner);
  else skin(end,tail)''')
edit(2617,'if(s===1&&c.booking)passenger3(c);', '''if(s===1){
   if(watching&&c.type===8&&(c.booking||c.rider428))passenger428(c,close);
   else if(c.booking)passenger3(c)
  }''')
# Use seated and walking representations of the same person, never both.
edit(2930,'c.duty=\'deployed\';c.vacant=true;c.doorSide=s;c.s=0;c.door=1;', '''c.duty='deployed';c.vacant=true;c.doorSide=s;c.s=0;c.door=1;
 if(watching&&c.detail416){o.road428=true;stepDoor428(c,o,0)}''')
edit(2930,' if(o.emerging>0){o.emerging-=dt;', ''' if(o.road428&&o.emerging>0){
  o.emerging=Math.max(0,o.emerging-dt);stepDoor428(c,o,1-o.emerging/.91);return false
 }
 if(o.emerging>0){o.emerging-=dt;''')
edit(2412,'  const goal=freeFoot(sideSpot(c,o.side));\n  if(dist(o,goal)>.53)', '''  const goal=freeFoot(sideSpot(c,o.side));
  if(o.road428&&(o.board384||dist(o,goal)<=.53)){
   if(!o.board384)o.goal=coords(o);
   o.board384=(o.board384||0)+dt;
   stepDoor428(c,o,1-cl(o.board384/.98,0,1));
   if(o.board384>=.98){returning384.delete(c);departUnit(c)}
   continue
  }
  if(dist(o,goal)>.53)''')
edit(2412,'const draw=o=>{if(o&&o.lot===p.lot', 'const draw=o=>{if(o&&!o.in428&&o.lot===p.lot')
edit(2412,"o.ph,o.motion||0,0,1,o.down?'down':o.board384", "o.ph,o.motion||0,o.step423||0,1,o.down?'down':o.board384")
edit(3147,'if(o&&visible(o,2))humanoid(o.f,o.x,o.z,o.a,o.ph,o.motion,o.step423', 'if(o&&!o.in428&&visible(o,2))humanoid(o.f,o.x,o.z,o.a,o.ph,o.motion,o.step423')
edit(3147,'if(d&&s.exited>.13&&visible(d,2))', 'if(d&&!d.in428&&s.exited>.13&&visible(d,2))')
edit(3147,'c.door=swing71(t);if(!s.transfer426)c.vacant=s.exited>.13;', '''c.door=swing71(t);d.in428=k<.16;
  if(s.transfer426){c.rear428=t<1;c.rider428=d.in428?d.f:null}
  else c.vacant=!d.in428;''')
edit(3147,'u.doorSide=t<.5?1:-1;u.door=swing71(mod(t*2,1));', '''u.doorSide=t<.5?1:-1;u.rear428=t>0&&t<.5;u.door=swing71(mod(t*2,1));
 d.in428=t>=.35;u.rider428=d.in428?d.f:null;o.in428=t>=.86;u.vacant=!o.in428;''')
edit(2423,' if(watching&&c.detail416){\n  t.event427=', ' if(watching&&c.detail416){\n  c.rider428=null;t.event427=')
edit(3147,'  c.doorSide=k<.5?-1:1;c.door=', '  c.doorSide=k<.5?-1:1;c.rear428=k>=.5&&k<1;c.door=')
edit(3147,'b.out=u>.01','b.out=u>.16')
edit(3147,'o.unit=c.id;o.step423=0;', 'o.unit=c.id;o.road428=true;o.step423=0;')
# Stay with the driver until it's time to split for opposite doors.
edit(3147,'  if(waiting)walkToward(d,gate,dt,1.83,.4);', '''  const together=dist(d,u)>4.2,gap=dist(o,d);
  if(waiting&&(!together||gap<3.25))walkToward(d,gate,dt,1.83,.4);''')
edit(3147,'  if(dist(o,post)>.55){walkToward(o,post,dt,2.05,.39);return false}', '''  if(together){
   if(gap>1.49)walkToward(o,d,dt,2.21,.81);else{o.motion=0;o.a=angle(o,d)}
   return false
  }
  if(dist(o,post)>.55){walkToward(o,post,dt,2.05,.39);return false}''')