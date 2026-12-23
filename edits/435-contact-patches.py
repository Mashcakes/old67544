# Contacts are measured once at the actual swept position. Each vehicle
# reads the same patch in its own reference frame, not the other's heading.
after(2105,part('contacts435.js'))
edit(2842,'if(v)return{...v,environment:o.environment,yard372:o.yard372}', 'if(v)return{...v,environment:o.environment,yard372:o.yard372,face435:{x:o.x,z:o.z,w:o.w/2,l:o.d/2,cs:1,sn:0}}')
edit(2863,'if(hit){resolveHit(c,hit,c.s);','if(hit){hit.sweep435=boundsFor(c,X,Z,A);resolveHit(c,hit,c.s);')
edit(2863,'const liable219=responsible219(c,b,old,nv,otherV,hit,speed);','''if(speed>1.1)patch435(c,hit,b);
 const liable219=responsible219(c,b,old,nv,otherV,hit,speed);''')
edit(2863,'if(v<2.8||c.lastImpact>worldTime)return;c.lastImpact=worldTime+.51;', '''if(v<2.8||repeat435(c,hit,other))return;
 c.lastImpact=worldTime+.51;''')
edit(2863,"puff(c.x,c.z,'#e0ae7e',6)","puff(hit?.point435?.x??c.x,hit?.point435?.z??c.z,'#e0ae7e',6)")
# The responsible driver need not be the vehicle which advanced first.
edit(2423,'if(b!==car()){impact(c,speed);if(b)impact(b,speed*.79)}','''if(b!==car()){
  const inverse=c===hit.other;impact(c,speed,hit,inverse);if(b)impact(b,speed*.79,hit,!inverse)
 }''')
edit(2863,'{impact(c,speed);if(b)impact(b,speed*.79)}','{impact(c,speed,hit);if(b)impact(b,speed*.79,hit,true)}')
section(2105,' const k=other?1:-1,sn=sin(c.a),cs=cos(c.a);\n const front=hit?', ' if(!c.hp&&G.flags.accidents&&!G.fire289', ''' press435(c,prior,speed,hit,other);''')
after(1072,'''if(c.panels290&&v.skin435&&!isOpenRide(c)&&c.type!==18)c.skin435=read435(v.skin435,c.panels290);''')
edit(1095,'if(c.hp<100&&c.panels290)v.panels290=c.panels290;', '''if(c.hp<100&&c.panels290){v.panels290=c.panels290;if(c.skin435)v.skin435=c.skin435}''')
edit(2105,'if(c.hp===100){delete c.panels290;delete c.bag385}\n else if(c.panels290&&loss>0)c.panels290=c.panels290.map(x=>x*(100-c.hp)/loss);', '''if(c.hp===100)reset435(c);
 else if(c.panels290&&loss>0){
  const k=(100-c.hp)/loss;c.panels290=c.panels290.map(x=>x*k);soft435.delete(c);
  if(c.skin435){const s=c.skin435;s.strips=s.strips.map(row=>row.map(x=>x*k));s.links=s.links.map(x=>x*k)}
 }''')
edit(790,"motorBill358(c,fee,100,'Roadside recovery');closeAll();","motorBill358(c,fee,100,'Roadside recovery');reset435(c);closeAll();")
edit(1347,'target.hp=100;', 'target.hp=100;reset435(target);')
after(1357,'reset435(v);')
edit(1475,'car().hp=100;car().service=100', 'car().hp=100;reset435(car());car().service=100')
# A damaged suspension mount belongs to the hub, not a movable tire.
edit(2105,'if(!c?.rubber295)return nominal295;', '''if(!c?.rubber295&&!c?.skin435)return nominal295;''')
edit(2105,'  const t=settle295(c.rubber295[i],time),flag=', '''  const bend=c.hp<100?c.skin435?.links[i]||0:0;
  if(bend){
   const f=i<2?1:.46;steer+=.103*bend*f;drift+=(i%2?1:-1)*bend*.055*f;
   drag+=bend*.08;traction+=bend*.055;if(bend>=.55)cap=Math.min(cap,8.6)
  }
  if(!c.rubber295)continue;
  const t=settle295(c.rubber295[i],time),flag=''')
edit(2105,'pull:1-drag,}', 'pull:Math.max(.35,1-drag),}')
edit(2105,'const load=1+outer*2.4+skid+hard*', 'const load=1+outer*2.4+skid+12*(c.hp<100?c.skin435?.links[i]||0:0)+hard*')
edit(2105,'const yaw=cl(Math.atan(turn*g.base/(g.base-side*g.track*turn)),-.774,.774);', '''const bend=c.hp<100?c.skin435?.links[i]||0:0;
 const yaw=cl(Math.atan(turn*g.base/(g.base-side*g.track*turn))+side*.077*bend,-.774,.774);''')
edit(2105,"const k=contact295(c).worst;return k<0?'':", "const k=contact295(c).worst;return k<0?alignment435(c)>.22?'ALIGN ':'':")
edit(2423,"if(contact295(c).unsafe)return 'Unsafe tires.","if(alignment435(c)>=.55)return 'Bent wheel mount. Check Body & suspension first.';\n if(contact295(c).unsafe)return 'Unsafe tires.")
edit(2423,"&&brokenLight290(c,false,-1))return 'Headlamp failure'", "&&(brokenLight290(c,false,-1)||brokenLight290(c,false,1)))return 'Headlamp failure'")
edit(2105,' const d=c.panels290[back?1:0];return d>=(s===-1?22:42)', ''' if(c.skin435)return value435(c.skin435.strips[back?1:0],s*.71)>.53;
 const d=c.panels290[back?1:0];return d>=(s===-1?22:42)''')
section(2105," if(d[0]>=22)rows.push(", ' if(c.bag385)rows.push(', ''' for(const rear of [false,true]){
  const left=brokenLight290(c,rear,-1),right=brokenLight290(c,rear,1);
  if(left||right)rows.push((left&&right?'Both ':left?'Left ':'Right ')+(rear?'brake light':'headlight')+(left&&right?'s':'')+' out')
 }
 if(alignment435(c)>.22)rows.push(alignment435(c)>=.55?'Wheel mount bent · reduced speed':'Alignment pulls off center');''')
# The incident remembers where contact happened after repair, trade-in or tow.
edit(2105," for(const k of ['driver','checked','exchanged','filed','left','air','belt','open','hurt','help','closed','hazards'])", " if(Number.isFinite(v.offset435))r.offset435=cl(v.offset435,-1,1);\n for(const k of ['driver','checked','exchanged','filed','left','air','belt','open','hurt','help','closed','hazards'])")
edit(2105,' r.hazards=!!c.hazards;\n if(driver){', ''' const contact=zone435(c,hit,c===hit.other);r.offset435=contact.u;r.side=contact.part;
 r.hazards=!!c.hazards;
 if(driver){''')