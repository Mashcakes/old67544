# One piece of paper, one board, six places. Unfitted upstairs rooms store
# the board number with the fixture, just like an upgrade or a lamp dial.
edit(1042,'g.paper228=readPaper228(g,raw.paper228,raw.modern?.network?.album);\nreadProjects262(g,raw.property);', 'readProjects262(g,raw.property);\ng.paper228=readPaper228(g,raw.paper228,raw.modern?.network?.album);')
edit(1411,'...(k.endsWith(":lamp")?[int(v[2],1,0,3)]:[])', '...(k.endsWith(":lamp")?[int(v[2],1,0,3)]:/:(desk|fridge|divider)$/.test(k)&&v[2]?[int(v[2],0,0,1e7),v[3]===-1?-1:1]:[])')
edit(1411,"...(f.k==='lamp'?[f.light122??1]:[])","...(f.k==='lamp'?[f.light122??1]:f.jot228?[f.jot228,f.side267||1]:[])")
edit(1411,"if(f.k==='lamp')f.light122=v[2]??1", "if(f.k==='lamp')f.light122=v[2]??1;else if(v[2]){f.jot228=v[2];if(f.k==='divider')f.side267=v[3]}")
before(1963,part('boards267.js'))
edit(1963,"f.k==='fridge'||f.k==='desk'", "f.k==='fridge'||f.k==='desk'||f.k==='divider'&&f.jot228")
edit(1963,'{jot228:int(f.jot228,0,0,1e7)}',"{jot228:int(f.jot228,0,0,1e7),...(f.k==='divider'?{side267:f.side267===-1?-1:1}:{})}")
edit(1963,'G.room.fs.find(f=>f.jot228===c.board)', 'surfaces267().find(f=>f.jot228===c.board)')
edit(1963,"const item228=f=>f.k==='fridge'?'Fridge':'Desk';", "const item228=f=>f.k==='fridge'?'Fridge':f.k==='divider'?'Pinboard':'Desk';")
edit(1963,'for(const f of [...g.room.fs,...g.room.stock]){','''const levels=L[g.property?.home]?.floors246||[],fitted=levels.flatMap(id=>{const r=g.property.fitted262?.[id];return r?[...r.fs,...r.stock]:[]});
 for(const f of [...g.room.fs,...g.room.stock,...fitted]){''')
edit(1963,' for(const row of arr(x?.cards).slice(0,60)){',''' for(const id of levels)if(!g.property.fitted262?.[id])for(const [k,v] of Object.entries(g.property.fixtures246?.[id]||{})){
  if(!v[2]||!/:(desk|fridge|divider)$/.test(k))continue;
  if(boards.has(v[2]))v.length=2;else{boards.add(v[2]);serial=Math.max(serial,v[2])}
 }
 for(const row of arr(x?.cards).slice(0,60)){''')
edit(1963,"const list=G.room.fs.filter(v=>v.k===f.k);return item228(f)+(list.length>1?' '+(list.indexOf(f)+1):'')", "const id=floor267(f),list=roomFurniture(id).filter(v=>surface228(v)&&v.k===f.k);return item228(f)+(list.length>1?' '+(list.indexOf(f)+1):'')+label267(id)")
edit(1963,'if(!surface228(f)||!G.room.fs.includes(f))return false;', 'if(!surface228(f)||!here267(f)||!Number.isInteger(slot)||slot<0||slot>5)return false;')
edit(1963,'f.jot228||=++G.paper228.serial;c.board=', 'f.jot228||=++G.paper228.serial;if(L[p.lot]?.level246)keepFixture246(f);c.board=')
edit(1963,'const atPaper228=f=>p.lot===homeId()&&G.room.fs.includes(f)', 'const atPaper228=f=>here267(f)')
edit(1963,"if(p.lot!==homeId()||!G.room.fs.includes(f)||!surface228(f)||p.q.length)","if(!here267(f)&&residing246(p.lot)&&floor267(f))return stairsPaper267(f,note,slot,source);\n if(!here267(f)||!surface228(f)||p.q.length)")
edit(1963,"if(!c||!G.room.fs.includes(f)||p.lot!==homeId())", "if(!c||!residing246(p.lot)||!floor267(f))")
edit(1963,"'Walk over and post this note · 2 min'", "here267(f)?'Walk over and post this note · 2 min':'Take the stairs to '+surfaceName228(f)+'. After pickup, interrupted deliveries stay in Jotpad.'")
edit(1963,"const targets=G.room.fs.filter(v=>surface228(v)&&v!==f);", "const targets=surfaces267().filter(v=>v!==f);")
edit(1963,"const item=G.room.stock.find(f=>f.jot228===c.board);", "const where=shelf267(c);if(where&&where.id!==homeId())return stored267(where);\n const item=where?.item;")
edit(1963,"if(p.lot!==homeId())return tile('home','Stored with '", "if(p.lot!==homeId()&&residing246(p.lot))return tile('home','Stored with '+name,'Return to 1F to place this piece',()=>climb246(homeId(),()=>show('jotView228',{id:c.id})));\n if(p.lot!==homeId())return tile('home','Stored with '")
edit(1963,"if(p.lot!==homeId())return tile('home','Go home to post notes'", "if(!residing246(p.lot))return tile('home','Go home to post notes'")
edit(1963,'const fs=G.room.fs.filter(surface228);', 'const fs=surfaces267();')
edit(1963,"f.k==='desk'?'desktop':'food',surfaceName228(f)", 'symbol267(f),surfaceName228(f)')
edit(1963,"v.k==='fridge'?'food':'desktop',surfaceName228(v)", 'symbol267(v),surfaceName228(v)')
edit(1963,"!physical?p.lot===homeId()?tile('home','Visit '", "!physical?residing246(p.lot)?tile('home','Visit '")
edit(1963,":'<p>Visit home to edit this paper note.</p>'", ":tile('home','Visit '+surfaceName228(f),'Go home to edit this paper note',()=>openMap(homeId()))")
edit(1963,"const stations=`<h3>At home</h3>${getSurfaces228()}`;", "const stations=`<h3>At home</h3>${getSurfaces228()}${installChoices267()}`;")
edit(1963,"function paperLink228(f){", "function paperLink228(f){\n if(f.k==='divider'&&!f.jot228)return installLink267(f);")
edit(1963,"jotSave228();if(current()?.id==='jotWrite228')back();", """jotSave228();
  if(current()?.id==='jotWrite228'){
   const dest=ui.at(-2);
   if(dest?.id==='jots228'){dest.scroll=0;delete dest.restore83}
   back()
  }""")
edit(1889,' if(q.live?.site262&&!other)return roomPath(a,q.live.site262);', ''' if(q.live?.paper228&&q.station?.k==='divider'&&!other){
  const f=q.station,s=q.live.side267||f.side267||1;
  return face267(f,s)||face267(f,-s)
 }
 if(q.live?.site262&&!other)return roomPath(a,q.live.site262);''')
edit(1963,"return panel(item228(f)+' notes',homeLot().n+' · '","return panel(item228(f)+' notes',homeLot().n+label267(floor267(f))+' · '")
edit(1963,"${desk?'wood228':'steel228'}", "${desk?'wood228':f.k==='divider'?'cork267':'steel228'}")
edit(1963,"let extra=kitchen?", "let extra=f.k==='divider'?'<h3>Household pinboard</h3><p>Post an agenda or a reminder for the next person to pass by.</p>':kitchen?")
edit(1963,"const notes=G.paper228.cards.filter(c=>c.board),prints", "const notes=G.paper228.cards.filter(c=>c.board&&!upper267(c)),prints")
edit(1496,'movingPapers233(),G.chilled239', "movingPapers233(),G.paper228.cards.some(upper267)?'Upstairs notes and prints will be collected in Jotpad.':'',G.chilled239")
edit(1496,'unpack226(move);for(const m of G.chilled239)', 'collect267();unpack226(move);for(const m of G.chilled239)')
edit(1964,"p.lot===homeId()?btn('Notes & photos'", "residing246(p.lot)?btn('Notes & photos'")
edit(1969,"${home?paperLink228(f):''}", "${residing246(p.lot)?paperLink228(f):''}")
edit(2649,'if(p.lot===homeId()){drawPaper228(f,','if(residing246(p.lot)){drawPaper228(f,')
edit(2649," }else if(k==='divider'){\n  box(0,1.702", " }else if(k==='divider'){\n  if(f.jot228&&residing246(p.lot))cork267(f);\n  box(0,1.702")
edit(2649,'function drawPaper228(f,z){\n const desk=', "function drawPaper228(f,z){\n const cork=f.k==='divider',side=f.side267===-1?-1:1;\n const desk=")
edit(2649,'const x=desk?-1.049+col*.248:-.164+col*.258,y=desk?-.36+row*.672:1.598-row*.371;', 'const x=cork?(col-1)*.299*side:desk?-1.049+col*.248:-.164+col*.258,y=cork?1.366-row*.302:desk?-.36+row*.672:1.598-row*.371;')
edit(2649,'box(x+u,y+v-h*.5,z+off,w,h,.004,color);', 'box(x+u*side,y+v-h*.5,z+side*off,w,h,.004,color);')
edit(2649,'if(!desk)box(x,y+.077,z+.017,.05,.042,.038,magnets228[card.color]);', "if(!desk)box(x,y+.077,z+side*.017,cork?.022:.05,cork?.023:.042,.038,magnets228[card.color]);")
edit(1549,'Stored furniture keeps its notes and prints.', 'Stored furniture keeps its notes and prints. Jotpad lists desks and fridges on every floor. Choose Add a pinboard to mount cork on a room divider. When carrying paper between floors, cancel after picking it up to keep it loose in Jotpad.')
edit(286,'</style>',part('boards267.css')+'\n</style>')