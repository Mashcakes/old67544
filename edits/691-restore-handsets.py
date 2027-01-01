# A fresh state's default handset is not the owner's device table. Validate
# stored phones against the restored devices, not just the starter FruitPhone.
unique690('g.slots651=restore651(raw.slots651,g);','')
edit(1092,'restore300(g,raw.modern);','restore300(g,raw.modern);g.slots651=restore651(raw.slots651,g);')
# Debug the same per-device palette that Map settings uses. Selecting a
# spare in the console should never change the active handset's preferences.
edit(1475,"'Phones, computers & power','cable", "'Phones, computers & power','maps appearance palette light dark mode labels theme fuel stations cable")
edit(1475,"toggle('Wi-Fi',a.wifi170!==false,v=>{a.wifi170=v;refresh685(o)})+`<p>","""toggle('Wi-Fi',a.wifi170!==false,v=>{a.wifi170=v;refresh685(o)})+
  select('Map appearance',a.atlas361?.palette||0,['Automatic · device','Light','Dark'],v=>{
   (a.atlas361??=readAtlas361()).palette=+v;if(active)$('radar').next389=0;refresh685(o)
  })+`<p>""")
