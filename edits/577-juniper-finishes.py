# Keep the old addresses, route and triangle batches. Don't put a collage
# of billboards or a second route over the existing county junctions.
before(1475,part('roadside577.js'))
edit(1475,'box(x,0,0,.099,3.42,.09,', 'box(x,-.145,0,.099,3.565,.09,')
edit(1475," tr();addSolid(q.x,q.z,.55,.55,3.5,'scenery')", " for(const x of [-1.51,1.51])propBounds(x,0,.114,.109,3.4);tr()")
# Eliminate overlapping ground at the junctions. The paint and tire wear
# follow the same bends as the pavement. Stop before the through street.
section(1475,"  stripe(-6.09,6.09,-.081,'#af9878');", "  if(j%24===23||j===spine553.length-2)",'''  if(d<h0-7.8){
   const near=abs(v-COURT553.z)<9.3&&d<h1+60;
   const flare=q=>1.32*easeBody((q.x-h0+17)/9);
   const band=(l,r,y,col)=>quad(corner(a,l-flare(a),y),corner(b,l-flare(b),y),corner(b,r+flare(b),y),corner(a,r+flare(a),y),col);
   band(-6.11,6.11,-.081,'#b49a72');band(-4.48,4.48,-.028,'#464652');
   if(d<h0-16.5)for(const k of [-1,1]){
    const lot=k===1&&near;
    if(!lot){
     stripe(k*4.01,k*4.136,.003,'#f9efe0',.17);
     stripe(k*4.47,k*4.93,-.064,'#927c64');
     if(j%4===2&&d<h0-25){const q=off553(a,k*5.87);box(q.x,-.081,q.z,.127,.884,.119,'#705643');box(q.x,.788,q.z,.13,.15,.122,'#ffe3a1',.75)}
    }
    for(const t of [1.39,2.92])stripe(k*(t-.187),k*(t+.187),-.019,'#434350');
   }
   if(d<h0-14)for(const k of [-1,1])stripe(k*.066,k*.151,.006,'#e6b657',.12)
  }
''')
# Avoid tuning the speed boards separately from driving advice. Put each
# pair of entry signs in its own local culling bounds, not in the court.
edit(1475,"'JUNIPER CUT','MOTOR COURT   ↑')", "'JUNIPER CUT','MOTOR COURT   ↑');\n  const p=spine553[i===6?23:spine553.length-24];limit577(off553(p,i===6?6.54:-6.54),i===6?p.a:p.a+PI);store(p)")
edit(1475,"sign553(q,s===1?PI:0,'MOTOR COURT',s===1?'NEXT RIGHT':'NEXT LEFT')", "sign553(q,s===1?PI:0,'MOTOR COURT',s===1?'NEXT RIGHT':'NEXT LEFT');store(q)")
edit(1475,' store(COURT553);court553();store(COURT553)',' court553();store(COURT553)')
# Copper bluffs stand behind the playable edge rather than overhanging a
# walkable plain. Keep the survey's RNG calls in the same order.
edit(1475,"tapered(x,-.28,Z,w,h,a,w*.32,a*.35,pickSeed(r,['#885d4b','#b08358','#87573e','#a97654','#8d7859']));continue", "bluff577(q,w,h,a,pickSeed(r,['#885d4b','#b08358','#87573e','#a97654','#8d7859']));continue")
edit(1475,"    addSolid(x,Z,.38,.38,tall*.58,'scenery')", "    disc(x,-.112,Z,tall*.32,tall*.25,'#767e51',7);addSolid(x,Z,.38,.38,tall*.58,'scenery')")
edit(1475,'  store(center)\n }\n for(const north', '  grass577(d,z);store(center)\n }\n for(const north')
edit(1475,"   tapered(q.x,-.38,q.z,19,h,18,9,8,j%2?'#9d684a':'#855943')", "   bluff577({...q,z:q.z+(north?-2.1:2.1)},19,h,18,j%2?'#9d684a':'#855943',true)")
edit(1475,'  }store(local553(65+i*98,north?-42:570))', '''  }rim577(i,north);store(local553(65+i*98,north?-42:570))''')
# Tie the car park to the western white edge. The old rectangle extended
# across the centerline. Keep the show pad and usable benches clear.
edit(1475,"flat(x+37,-.018,z,19,14,'#585762');", 'apron577(x,z);')
edit(1475,"for(let i=-5;i<5;i++)box(x+(i+.5)*4,.01,z+24.84*s,2.14,.091,.29,'#bdafa4');", "for(let i=-5;i<5;i++)space577(x+(i+.5)*4,z,s,i+6);")
edit(1475,"  box(8.6*i,3.89,4.6,6.98,.101,.165,'#ffedba',.76)", "  bay577(8.6*i,i)")
edit(1475,"box(0,4.22,4.63,25,1.46,.23,'#24353d');facadeType(0,5.43,4.78,'JUNIPER    MOTOR    COURT',22,.94,'#ffda8b',.69);", "front577();")
edit(1475,"cylinder(0,.024,0,.072,8.52,'#434852',7)","cylinder(0,-.04,0,.072,8.6,'#434852',7)")
