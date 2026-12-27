# Show the real pieces when an outfit has more than one copy. A department
# filters designs; a second purchase never replaces the garment being worn.
before(1535,part('copies255.js'))
edit(1535,"  return `<div class=\"versions96\"><span>", "  if(k==='look'&&have.length>1)return variants255(o,f,have,current,refresh);\n  return `<div class=\"versions96\"><span>")
edit(1535,"if(!create)selectItem96(f,'look');refresh()", "if(!create)choose255(f,o);refresh()")
edit(1535,"if(!creation&&colorSlots96[k])selectItem96(f,k);refresh()", "if(!creation&&colorSlots96[k]){if(k==='look')choose255(f,o);else selectItem96(f,k)}refresh()")
edit(1535,"if(!creation)selectItem96(f,'look')}refresh()", "if(!creation)choose255(f,o)}refresh()")
edit(1535,'delete o.previousFace;syncRack96(f);refresh()', 'delete o.previousFace;syncRack96(f,true);refresh()')
edit(1535,"delete o.previousFace;redraw(true)}\nfunction changeLook", "delete o.previousFace;remember255(o,match96(editModel,'look'));redraw(true)}\nfunction changeLook")
edit(1535,"(i+1)+' · '+wardrobe[f.look][0],()=>editSavedLook", "(i+1)+' · '+esc(savedTag255(f)),()=>editSavedLook")
# Show a clear reason before attempting to wear an unavailable piece. Dye,
# sewing, inspection and buying a dry spare remain available in this view.
edit(1535,'const where=styleVenue(quote);const confirm=', "const selected255=match96(editModel,'look'),why255=selected255&&selected255.id!==worn96(p)?blocked245(selected255):'';\n const where=styleVenue(quote);const confirm=")
edit(1535,"where?styleRouteLabel(where):((purchase?", "where?styleRouteLabel(where):why255||((purchase?")
edit(1535,"!where&&(short||!!p.q.length),where?'pin':'check'", "!where&&(!!why255||short||!!p.q.length),where?'pin':'check'")
edit(286,'</style>',part('copies255.css')+'\n</style>')
