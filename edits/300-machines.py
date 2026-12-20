# 'pc' tracks the last session, not what's installed on a piece of furniture.
# Keep the model key as the disk identity used by Satchel, notes & downloads.
after(1579,part('machines300.js'))
edit(1092,'g.modern=readModern(raw.modern);','g.modern=readModern(raw.modern);restore300(g,raw.modern);')
edit(1014,'g.modern=readModern();',"g.modern=readModern();g.modern.desks.harbor.place300='desk:home:0';")
for n300 in [906,1042]:
    edit(n300,'...machine218(f),',"...machine218(f),...(f.k==='desk'&&Number.isInteger(f.station300)?{station300:int(f.station300,0,0,999)}:{}),")
edit(1985,'function safeRoom(){', 'function safeRoom(){reconcile300();')
edit(1979,'{room:clone(G.room),cash:', '{mounts300:mounts300(),room:clone(G.room),cash:')
edit(1983,'G.room=s.room;', 'G.room=s.room;undoMounts300(s.mounts300);')
edit(2016,"'Furniture sale');b.sel=-1;", "'Furniture sale');if(f.k==='desk')reconcile300();b.sel=-1;")
edit(2016,'rm.stock.push(fs.splice(b.sel,1)[0]);', "rm.stock.push(fs.splice(b.sel,1)[0]);if(f.k==='desk')reconcile300();")
edit(1978,'if(id===homeId())Object.assign(G.room,room);','if(id===homeId()){Object.assign(G.room,room);reconcile300()}')
edit(1580,"{category:'solo',parts:['Connect adapter'", "{category:'solo',charge300:true,parts:['Connect adapter'")
edit(1475,'const usedSpace=bag=>Object.entries(bag).reduce((sum,[k,n])=>sum+n*liters(k),0);',"const usedSpace=bag=>Object.entries(bag).reduce((sum,[k,n])=>sum+n*liters(k),bag===G?.inv&&G.modern&&p?load300():0);")
edit(1496,'const spill=spillFor(bagLimit(k)),volume=usedSpace(spill);',"if(load300()>bagTypes[k].space)return;\n const spill=spillFor(bagLimit(k)),volume=usedSpace(spill);")
edit(1496,'const bin=G.carry.shelf;\n for(const k of Object.keys(G.inv).sort',"const bin=G.carry.shelf;\n for(const [id,u] of Object.entries(G.modern.desks))if(u.place300===carried300()&&load300()>limit)u.place300='shelf';\n for(const k of Object.keys(G.inv).sort")
edit(1496,"loadMeter(true)+storageBagLink()+collectionLink()+", "loadMeter(true)+storageBagLink()+shelf300()+collectionLink()+")
edit(1496,"function shelfLink(){const n=itemCount(G.carry.shelf);", "function shelfLink(){const n=itemCount(G.carry.shelf)+units300().filter(u=>spot300(u)==='shelf').length;")
edit(1610,'${loadMeter()}${wardrobeLink()}', '${loadMeter()}${carryLinks300()}${wardrobeLink()}')
edit(1579,"function deviceShortcut(){const u=handUnit(true);return tile('desktop','My devices',handUnit().model.n+' · '+u.model.n,()=>show('devices'))}","function deviceShortcut(){const n=Object.keys(G.modern.desks).length;return tile('desktop','My devices',handUnit().model.n+' · '+n+(n===1?' computer':' computers'),()=>show('devices'))}")
edit(1579,"function deskColor(f){return G?.modern&&p?.lot&&residing246(p.lot)?handUnit(true).model.color:'#53a7ba'}", "function deskColor(f){return mounted300(f,false)?.model.color||'#53a7ba'}")
edit(1579,"return f.k==='desk'&&workingDesk(f)?btn('Use '+handUnit(true).model.n,()=>show('computer',{desk:true}),'fill',false,'desktop'):''", "return f.k==='desk'&&deskPlace300(f)?deskButtons300(f):''")
edit(1579,'function canOpenPC(){return workingDesk()||portable269()}', 'function canOpenPC(){return usable300(handUnit(true))}')
edit(1579,'deskSurface43(handUnit(true),o):V.devices({pc:true})', 'deskSurface43(handUnit(true),o):V.devices(Object.assign(o,{pc:o.pc??true}))')
edit(1579,"u.pc?u.model.os==='book'&&!socket269()", "u.pc?u.model.os==='book'&&!socket269(u)")
edit(1579,"function changeMachine(pc,k){const a=G.modern,slot=pc?'pc':'phone';","function changeMachine(pc,k){if(pc)return use300(k);const a=G.modern,slot=pc?'pc':'phone';")
edit(1579,'V.devices=o=>{', 'V.devices=o=>{\n if(o.pc)return machines300(o);')
edit(1579,"${owned?btn(current?'In use':'Switch'", "${owned&&pc?btn('Owned · '+placeName300(handUnit(true,k)),()=>show('devices',{pc:true,unit:k}),'fill'):owned?btn(current?'In use':'Switch'")
edit(1579,"confirmBox('Buy '+a.n+'?',money(price)+' · We’ll set this device up as your main '+(pc?'computer':'phone')+'. Your old one and its apps stay in Devices.',()=>serviceInstall(a.n,price,()=>{inventory[k]=loadMachine(null,pc);G.modern[active]=k;pairDesktop43(k)},'devices',{pc}),'Buy & set up')", "purchase300(k,a,price)")
edit(1579,"desk=workingDesk()?closestFixture(['desk']):null,h=", "desk=workAt300(u),h=")
edit(1580,"o.device==='pc'&&workingDesk()?closestFixture(['desk']):null", "o.device==='pc'?workAt300(handUnit(true)):null")
edit(1580,"minutes/60,0,workingDesk()?closestFixture(['desk']):null,data", "minutes/60,0,workAt300(u),data")
edit(1580,"const portable269=()=>{const u=handUnit(true);return u.model.os==='book'&&!p.ride&&!inFacility()&&!swimming()&&(u.data.cell269>=2||socket269())};", "const portable269=()=>{const u=handUnit(true);return u.model.os==='book'&&usable300(u)};")
edit(1580,'const socket269=()=>!!(plugAtHome()||techAt()||workingDesk());', 'const socket269=(u=handUnit(true))=>power300(u);')
edit(1580,"const net269=u=>socket269()?", "const net269=u=>!present300(u)?'Offline':socket269(u)?")
edit(1580,'if(socket269()){if(inHome70())useMeter114', 'if(socket269(u)){if(inHome70())useMeter114')
section(1580,'function powerClock269(h,lost){','function gamePower269(',part('battery300.js'))
edit(1580,"if(!cost)issue='Choose a component to upgrade.';", "if(!build&&!present300(u))issue='Bring this computer to the workbench or shop first.';\n  else if(!cost)issue='Choose a component to upgrade.';")
edit(1580,"(build?!G.modern.desks.grove:handUnit(true).data===u.data)","(build?!G.modern.desks.grove:handUnit(true).data===u.data&&present300(u))")
edit(1580,"if(build){G.modern.desks[u.id]=u.data;G.modern.pc=u.id;pairDesktop43(u.id)}", "if(build){G.modern.desks[u.id]=u.data;deliver300(u.id,false)}")
edit(1580,'saveTimer=40;const item=handUnit(true);msg(q.doIt?', 'saveTimer=40;const item=handUnit(true,u.id);msg(q.doIt?')
edit(1580,"item.model.n+' · '+money(q.cost));show('devices',{pc:true})", "item.model.n+' · '+money(q.cost));show('devices',{pc:true,unit:u.id})")
edit(1580,"'Your other computers stay in Devices.'", "'Delivered to home storage. Set it up at a desk when ready.'")
edit(1580,"if(o.device==='pc')return canOpenPC()?'':'Use a computer.';", "if(o.device==='pc')return !canOpenPC()?'Use a computer.':net269(handUnit(true))==='Offline'?'Connect this computer to stream.':'';")
edit(1969,"btn('Computer workshop',()=>openRig269(handUnit(true))", "btn('Computer workshop',()=>show('devices',{pc:true,workshop:true})")
edit(1890,'let fs=roomFurniture(),f=fs[index];if(!f)return;', '''let fs=roomFurniture(),f=fs[index];if(!f)return;
let project300='';
if(option==='use'&&deskPlace300(f)){
 const u=deskUnit300(f);
 if(!u){if(!auto)show('devices',{pc:true,desk300:index});return}
 if(net269(u)==='Offline')return auto?undefined:toast('Connect this computer before taking a freelance project.');
 project300=u.id
}''')
edit(1901,'let q={index,k:f.k,option,label,extra,duration,','let q={index,k:f.k,option,label,extra,duration,...(project300?{project300}:{}),')
edit(1928,"if(k==='desk'){skill('logic',.5);pay((48+p.skills.logic*18)*(residing246(p.lot)?computerBoost():1)","""if(k==='desk'){
 if(q.project300){
  const u=handUnit(true,q.project300);
  if(!usable300(u)||net269(u)==='Offline'||!onDesk300(u,f))return toast('Work interrupted. No project submitted.');
  watt269(u,q.duration)
 }
 skill('logic',.5);pay((48+p.skills.logic*18)*(q.project300?computerBoost(q.project300):1)""")
edit(1579,'const computerBoost=()=>{const u=handUnit(true);','const computerBoost=(id=G.modern.pc)=>{const u=handUnit(true,id);')
edit(1969,'btn(actionDescription(f),()=>queueFurn(o.i)',"btn(deskPlace300(f)&&!deskUnit300(f)?'Set up a computer':actionDescription(f),()=>queueFurn(o.i)")
edit(2649,"  for(let j=0;j<3;j++)box(.832,.831+j*.038", "  if(!bookAt300(f))for(let j=0;j<3;j++)box(.832,.831+j*.038")
line(2679,"if(k==='desk')stationMesh300(f);")
before(2649,part('station300.js'))
edit(1551,'Use a working desk or carry a notebook.', 'Each computer has its own drive and location. New desktops go to Home shelves. In Inventory → My devices → Computers, choose a desk for setup. A desktop and a notebook can share one desk. Pack a notebook to use it away from home. A boxed tower needs a desk, even when carried.')
edit(286,'</style>',part('machines300.css')+'\n</style>')
