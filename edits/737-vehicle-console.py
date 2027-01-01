# Existing spawner and garage, plus one shared vehicle record editor.
before(2423,part('vehicle737.js'))
edit(286,'</style>',part('vehicle737.css')+'\n</style>')
unique690('function addCar465(o,owned){','function addCar465(o,owned,unlocked=false){')
unique690(' G.cars.push(c);if(owned)G.municipal.fleet[c.id]=G.day+27;else made465.add(c.id);',""" if(unlocked){
  if(owned||!cab736(c))return toast('Choose a car with a glove box.');
  if(!placeKey736(c,glove736(c)))return toast('No room for another key.');
  c.sec730={open736:true}
 }
 G.cars.push(c);if(owned)G.municipal.fleet[c.id]=G.day+27;else made465.add(c.id);
 o.last737=c.id;o.title737=c.id;delete o.note737;delete o.removed737;
 if(o.tab==='spawn465'&&cab736(c))return;""")
edit(1497,'cheats={};tools108=false;', 'cheats={};tools108=false;made465.clear();')
unique690('if(made465.has(c.id)&&!c.own&&!c.removed&&c.id!==p.ride&&abs(c.s)<.05){c.removed=true;n++}', """if(made465.has(c.id)&&!c.own&&!c.removed&&!c.bay710&&!c.order702&&!inOtherUse(c)&&c.id!==p.ride&&abs(c.s)<.05){
  recall736(c);relock730(c);delete c.theft594;c.removed=true;made465.delete(c.id);n++
 }""")
unique690(' made465.clear();toast(n?', " if(current()?.id==='debug'&&current().arg.tab==='spawn465')return current().arg.removed737=n;\n toast(n?")
span695("  action371(quick('Park one here'", " h+=group371('Residents','Brings a known resident", "  spawnButtons737(o,type,quick,off,placed));\n")
unique690("'spawn spawner place create add park summon bring vehicle car truck bike resident", "'spawn spawner spawn unlocked glove box place create add park summon bring vehicle car truck bike resident")
unique690(" mods688:['Car mods','tool'", """ title737:['Plates & keys','key','Vehicle ownership, plates and access','vehicle car title registration register ownership owner name number plate license tag key glove box glovebox unlock lock doors spare',titles737],
 mods688:['Car mods','tool'""")
unique690(" if(c.own&&!isOpenRide(c))h+=action371(jump685(o,'mods688','Modify this car',()=>o.vehicle=c.id));", " if(!lock&&cab736(c))h+=action371(recordButton737(o,c),c.own?jump685(o,'mods688','Modify this car',()=>o.vehicle=c.id):'');")
unique690("if(!isOpenRide(c))html+=action371(jump685(o,'mods688','Modify this car',()=>o.vehicle=c.id));", "if(!isOpenRide(c))html+=action371(jump685(o,'mods688','Modify this car',()=>o.vehicle=c.id),recordButton737(o,c));")
unique690('h+=debug718(c,quick)+links717(c,true)', 'h+=action371(recordButton737(o,c))+debug718(c,quick)+links717(c,true)')
unique690("if(c.stolen&&own(g.people,old.by)){", "if(c.own&&g.house.includes(old.holder))r.holder=old.holder;\n if(c.stolen&&own(g.people,old.by)){")
unique690("['official','disputed','flagged','listed','rejected'],'official'", "['official','disputed','flagged','listed','rejected','plate'],'official'")
unique690("record=({official:'Current',flagged:", "record=({official:'Current',plate:'Plate only',flagged:")
unique690("const owner=official?p.f.name:'Other owner',action=official?", "const owner=official?owner737(c):'Other owner',action=official?")
span695("   let i=hash652(plate62(c)+'@'+G.day+'@'+G.seed)%100000;", "  }else Object.assign(c.record722,{due:now()+4", """   writePlate737(c,nextPlate737(c),{status:c.own?'official':'flagged',by:p.id,holder:c.record722?.holder})
""")
unique690("const seek=$('seek371');if(!seek)return;", """const seek=$('seek371');if(!seek)return;
 if($('number737'))$('number737').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('apply737').click()}};""")
