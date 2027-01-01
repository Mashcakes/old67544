# Append plans; old plan and address numbers stay put. Generated visits,
# new residents, mirrors, shopping quotes and undo use the same plan text.
unique690('const plans186=[',part('plans775.js')+'\nconst plans186=[')
unique690(',...flats199,...porches246,...homes302,...suites329];',',...flats199,...porches246,...homes302,...suites329,...catalog775];')
unique690('const plan=plans186[index];l.match246=index;', '''const design=design775(l,index),plan=plans186[design];l.match246=design;
  if(plan.style775){
   l.design775=plan.style775;
   l.tiles246=layout186(plan,flip,true,{fs:[],stock:[]}).surface.tiles.map(k=>k<0?plan.tone[1]:k)
  }
  ''')
unique690('const q=layout186(plans186[l.match246],l.flip246,true,g.room);', '''const q=layout186(plans186[l.match246],l.flip246,true,g.room);
 if(l.design775)g.room.mill303=l.design775.mill;''')
unique690('fs=restrooms381(l,fs);finish545(l,fs);', 'fs=restrooms381(l,fs);finish545(l,fs);if(l?.design775)fabric775(fs,l.design775);')
unique690(' const stock=available.filter(g=>!matched.has(g)),moved=', ' if(plan.style775)fabric775(fs,plan.style775);\n const stock=available.filter(g=>!matched.has(g)),moved=')
unique690('p.lot===homeId()?G.room.mill303:mod((l?.seq||0)', 'p.lot===homeId()?G.room.mill303:l?.design775?.mill??mod((l?.seq||0)')
unique690(":i>=14?'bath':i>=10?'flex'", ":rows[i]?.style775?i<19?'park':'street':i>=14?'bath':i>=10?'flex'")
unique690("flex:'Flex homes',bath:'Bath suites'},category,v=>{o.index={bath:14,flex:10", "flex:'Flex homes',bath:'Bath suites',park:'Manufactured',street:'Suburban'},category,v=>{o.index={park:16,street:19,bath:14,flex:10")
unique690('tr();const l=L[p.lot],f=homeLot().front185,day=', 'tr();const l=L[p.lot],f=l.front185,day=')
unique690('if(resident186)trim186(w,d,col,home);else interiorTrim(theme,w,d,col);', 'if(resident186){trim186(w,d,col,home);dress775(w,d)}else interiorTrim(theme,w,d,col);')
unique690('if(home)homeWindows(w,d);else if(!L[p.lot]?.parent67', 'if(glazing775(L[p.lot]))windows775(w,d);else if(home)homeWindows(w,d);else if(!L[p.lot]?.parent67')
unique690("else if(s>0||!home&&theme!=='theater'&&theme!=='beacon'", "else if(s>0||!home&&!glazing775(L[p.lot])&&theme!=='theater'&&theme!=='beacon'")
unique690('if(home)for(const x of [-5.2,.72,5.13]){', 'if(home&&!glazing775(l))for(const x of [-5.2,.72,5.13]){')
unique690(' h+=inspector759(id,items)+inspection774(fs);',' h+=inspector759(id,items)+inspection774(fs)+check775(L[id]);')
unique690('if(home||residential186()){overhead303(w,d);tr();return}', 'if(home||residential186()){overhead303(w,d);fan775();tr();return}')
