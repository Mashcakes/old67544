# Same body, measured wheel centres, door travel and cabin in all assignments.
# A vacant unit does not need a fake dispatch or a make-believe patient.
before(2617,part('ambulance558.js'))
edit(2105,'if(c.type===11&&active316(c))return {cabZ:-.66,cd:2.47};','if(mercy558(c))return {cabZ:-.66,cd:2.47};')
edit(2105,'van=i===11&&!engine&&!!active316(c)', 'van=mercy558(c)')
edit(2617,'if(c.type===11){const v=active316(c);if(v)return ambulance316(v,simple)}','if(mercy558(c))return ambulance316(body558(c),simple)')
# The former one-piece white engine went all the way through both seats.
# The deck and firewall are independent of the hood and the occupant rig.
edit(2617,"box(0,.305,0,2.016,.305,5.639,navy);", "box(0,.232,0,2.016,.119,5.639,navy);box(0,.349,1.35,2.018,.165,2.91,steel);")
edit(2617,"box(0,.485,-1.391,2.032,.459,2.808,light);", "box(0,.345,-2.244,2.032,.546,1.102,light);box(0,.351,-.971,1.99,.041,1.621,'#303843');")
edit(2617,'box(0,.906,-.109,2.025,1.326,.072,light);','partition558(light,navy);')
edit(2617,'box(0,1.62,-.153,2.14,.629,.123,light);','box(0,1.894,-.153,2.14,.355,.123,light);')
edit(2617,'box(0,.573,-1.371,1.842,.382,.476,navy);','dashboard558(c,close);')
edit(2617,'const inside=q.phase===3&&v.side,close=!simple&&(inside||dist(c,p)<30||v.a===p),opened=', 'const inside=q.phase===3&&(v.side||v.a===p&&camMode===1),close=!simple&&(inside||dist(c,p)<39||v.a===p||exchange?.c===c),opened=')
edit(2617,'const drive=q.phase===0||q.phase===3,flash=!calm95.matches&&sin(realTime*7.57)>0;', 'const flash=!calm95.matches&&sin(realTime*7.57)>0,lit=!!c.ems201;')
edit(2617,'const face=watching&&v.foot432&&inCab432(v,s>0)?crew[Number(s>0)]:s<0?v.job?(p.ride===c.id?p.f:null):drive?crew[0]:null:q.phase===0?crew[1]:null;', 'const face=seat558(v,s);')
edit(2617,'const a=sitting62(c,face||crew[0],-1,cab);','const a=sitting62(c,face||crew[0]||p.f,-1,cab);')
edit(2617," }else box(0,.927,-.967,1.914,1.018,1.546,'#344856');", " }else for(let s of [-1,1])box(.455*s,.64,-.601,.54,.713,.14,navy);")
edit(2617,"const hot=flash===(s>0),lamp=hot?'#ffedc8':red;", "const hot=lit&&(calm95.matches||flash===(s>0)),lamp=hot?'#ffedc8':lit?red:'#842e38';")
edit(2617,"box(.778*s,.669,-2.795,.349,.221,.052,'#ffedbb',.89);", "box(.778*s,.669,-2.795,.349,.221,.052,'#fff1cf',beams(c)?.9:.12);trim558(v,s,close,lit,hot);")
edit(2617,'const opening=watching&&v.foot432&&door432(v,s>0);', 'const opening=v.foot432?door432(v,s>0):q.board557?swing71(1-q.board557/1.45):exchange?.c===c&&c.doorSide===s?c.door:0;')
edit(2617,'box(.985*s,.591,-.914,.064,.406,1.637,light);', 'box(.985*s,.393,-.914,.064,.589,1.637,light);')
edit(2617,'box(0,.591,.818,.064,.406,1.637,light);','box(0,.393,.818,.064,.589,1.637,light);')
edit(2617,'lamp,hot?1:.55','lamp,hot?1:lit?.33:.06')
edit(2617,'lamp,hot?1:.42','lamp,hot?1:lit?.23:.06')
edit(2617,'lamp,hot?1:.45','lamp,hot?1:lit?.24:.06')
# Open compartment above the footwell. The same attendant moves to the
# treatment bench after loading, never duplicated in the front seat.
edit(2617,'if(!riding555&&passenger351(c))occupant62(c,passenger351(c),1,cabZ,true);', '''if(mercy558(c)){
  const v=body558(c),face=seat558(v,1);
  partition558('#e6e5df','#283744');if(face)occupant62(c,face,1,cabZ,true);
  if(v.q.phase===3&&abs(ad(c.a,camYaw))>1.1)bay316(v)
 }else if(!riding555&&passenger351(c))occupant62(c,passenger351(c),1,cabZ,true);''')
edit(2423,'if(drive&&v.side)return bayCamera316(c);','if(drive&&(v.side||camMode===1))return bayCamera316(c);')
edit(2423," if(drive&&camMode===1)return camera({...localPoint(c,.41,1.12),y:1.49-vehicleDrop(c)},c.a,.126,.01,1.36);",'')
edit(2617,'const pos=localPoint(c,.056,-2.647);','const pos=localPoint(c,.123,-2.698);')
edit(2617,'camera({...pos,y:1.99-vehicleDrop(c)},c.a+.03,.396,.012,cl(W/H*.787,.562,1.28))','camera({...pos,y:2.092-vehicleDrop(c)+rise455(c,pos)},c.a-.061,.411,.012,cl(W/H*.699,.486,1.26))')
edit(2617,' reset();box(0,.514,1.35,1.98,.067,2.89,\'#4d6572\');', " reset();box(0,.514,1.35,1.98,.067,2.89,'#4d6572');bayTrim558(c,ink,metal);")
edit(2617,'box(-.782,.612,-.094+.63*j,.365,.46,.61', 'box(-.782,.612,.236+.63*j,.365,.46,.61')
edit(2617,'box(-.589,.917,-.094+.63*j,.021,.029,.286', 'box(-.589,.917,.236+.63*j,.021,.029,.286')
edit(2617,'box(-.762,1.076,.508,.433,.05,1.816', 'box(-.762,1.076,.848,.433,.05,1.816')
edit(2617,'box(-.822,1.84,.081+.863*j,.349,.39,.832', 'box(-.822,1.83,.353+.837*j,.349,.363,.809')
edit(2617,'box(-.646,1.862,.081+.863*j,.028,.334,.773', 'box(-.646,1.848,.353+.837*j,.028,.311,.769')
edit(2617,'box(-.352,1.435,-.058,.771,.5,.122,ink);box(-.352,1.48,.008,.687,.397,.02,\'#132433\');', "box(-.352,1.49,-.058,.771,.445,.122,ink);box(-.352,1.514,.008,.687,.384,.02,'#102235');")
edit(2617,"reset();link([.892,1.736,1.201],[.493,1.018,.894],.025,'#203344',.024,5)", "reset();link([.884,1.505,1.343],[.517,1.04,1.219],.021,'#233647',.021,5)")
edit(2423,"tapered(0,.152,.249,.664,.266,1.282,.485,1.245,'#467896');\n  box(0,.412,-.316,.489,.049,.118,'#d9e5db');", """for(const side of [-1,1]){
   link([side*.324,.155,-.42],[side*.324,.155,.934],.049,'#7cabc4',.042,6);
   for(const z of [.051,.595])link([side*.315,.152,z],[side*.246,.42,z],.028,'#303d4b',.025,5);
  }""")
edit(2423,'function mercyWalk76(l,x,z){\n tr();', '''function mercyWalk76(l,x,z){
 tr();stalls558(l);''')
# Physical boarding is visible at the hospital even when the patient is far.
edit(2423,'  const pose=b&&medic432(v,b,i);','  const pose=q.board557?board558(v,i):b&&medic432(v,b,i);')
edit(2423,'q.board557=Math.max(0,q.board557-d);continue','q.board557=Math.max(0,q.board557-d);staffAt557(v);continue')
edit(2842,'setTurn(c,0);leftParked(c);','setTurn(c,0);leftParked(c);returnUnit558(c);')
edit(1401,'clearStop273(G.task);G.task=null;saveTimer=39;', 'clearStop273(G.task);G.task=null;for(const c of fleet557())returnUnit558(c);saveTimer=39;')
edit(2423,'  const controls=toggle(\'Out of service\'',"  const controls=action371(quick('Locate unit',()=>{G.pin={...coords(c),n:'Medic '+c.unit557,id:''};hudTimer=0;toast('Medic '+c.unit557+' marked on map.')},'pin',!!c.removed))+toggle('Out of service'")
