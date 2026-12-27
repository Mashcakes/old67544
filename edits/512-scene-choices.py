# A collision record is not a charge. Witnesses need to see the departure
# and have a person or plate to link it to. The driver controls the hazards.
before(2105,part('scene512.js'))
edit(2105,'c.bag385=c.hazards=true;c.pop385=', 'c.bag385=true;c.pop385=')
edit(2105,'gearNum:1};c.hazards=false;hudTimer=0;rig(c)', 'gearNum:1};hudTimer=0;rig(c)')
edit(1072,'if(v.bag385===true&&c.hp<100&&four295(c)){c.bag385=true;c.hazards=true}', '''if(v.bag385===true&&c.hp<100&&four295(c))c.bag385=true;
if(v.hazards512===true&&!isOpenRide(c))c.hazards=true;''')
edit(1095,'if(c.hp<100&&c.bag385)v.bag385=true;', '''if(c.hp<100&&c.bag385)v.bag385=true;
 if(c.hazards&&(c.own||c===car())&&!isOpenRide(c))v.hazards512=true;''')
edit(2105,"c.s=0;c.hazards=true;raise289('car'", "c.s=0;if(c!==car())c.hazards=true;raise289('car'")
edit(2423,'endResponse289(q);return}c.s=0;c.hazards=true}', 'endResponse289(q);return}c.s=0;if(c!==car())c.hazards=true}')
# Do not let the older crash contact path replace a newer manual switch setting.
edit(1095, 'kerb483:snapshot483(),span387:SPAN,', 'kerb483:snapshot483(),road385:G.road385?{...G.road385,hazards:!!car385(G.road385.car)?.hazards}:null,span387:SPAN,')
edit(2105,"'closed','hazards'])r[k]=v[k]===true;", """'closed','hazards','gone512','released512'])r[k]=v[k]===true;
 if(r.driver&&!r.closed&&!r.hurt&&!r.checked&&!r.exchanged)r.go512=num(v.go512,0,0,6);""")
edit(2105,'const other385=r=>{const c=car385(r.other);', 'const other385=r=>{if(r.gone512)return null;const c=car385(r.other);')
edit(2105,"b.stopFor=worldTime+r.wait;b.hazards=!lightRide(b);b.driverLine=r.hurt?'I need medical help.':'Are you okay? Let’s exchange details.';", """r.go512=departure512(r,b,v);
  b.stopFor=worldTime+(r.go512||r.wait);b.hazards=!r.go512&&!lightRide(b);
  b.driverLine=r.hurt?'I need medical help.':r.go512?'I can’t stay here.':'Are you okay? Let’s exchange details.';""")
edit(2105,"if(r.driver&&b&&dist(b,r)<23&&b.ai){", """if(r.driver&&b&&b.ai)response512(r,b,dt);
 if(r.driver&&b&&!r.released512&&dist(b,r)<23&&b.ai){""")
edit(2105,'if(b&&r.driver&&!unsafe289(b))', 'if(b&&r.driver&&!r.released512&&!unsafe289(b))')
section(2105, '   if(r.driver&&b){const e=log385(r);', '\n  }\n }\n}\nfunction act385', '''   const e=log385(r);
   if(!r.gone512&&e?.player===p.id&&mine)left512(e,mine,r,'Leaving a collision');''')
edit(2105,'r.checked=true;useHands(\'talk\',2.8);', '''r.checked=true;r.go512=0;
  if(b&&r.driver){r.released512=false;b.stopFor=worldTime+r.wait}
  useHands('talk',2.8);''')
edit(2105,"if(!r.checked)h+=btn(r.driver?'Check on the driver'", "if(r.gone512)h+='<p>The other driver left. You can still file a statement with the traffic desk.</p>';else if(!r.checked)h+=btn(r.driver?'Check on the driver'")
edit(2105,'if(r.other&&!r.exchanged&&!r.help)h+=b?', 'if(r.other&&!r.exchanged&&!r.help&&!r.gone512)h+=b?')
section(2423,' const observed=e.statements.filter(s=>{let a=callerFor(s);'," recordCase('Injury crash',e.who,'Left the scene');\n}",""" if(c&&first?.player===p.id)left512(first,c,e,'Leaving an injury crash');""")
edit(2423,'The other driver stopped to check on you.', 'Another driver was involved. Check for injuries.')
