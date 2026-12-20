# Keep furniture, garage assignments and the confirmations on the same side
# of the change of address. Forecast on copies; never unplug on Cancel.
before(1496,part('relocate226.js'))
edit(1496,"if(G.party||G.access?.forced||G.rideJob||G.heat||G.task?.time||inFacility()){toast('Finish your current activity before moving.');return}","if(G.party||G.access?.forced||G.rideJob||G.heat||G.task?.time||inFacility()||p.q.length||p.ride){toast('Finish your current activity before moving.');return}")
edit(1496,"confirmBox('Move household?',l.n+' becomes your home. Your furnishings, pantry, shelves and garage move with you. '+(homeLot().parcel?'You keep the previous home.':'Your apartment lease ends.'),()=>{", "const move=packing226(l);\n confirmBox('Move household?',move.notice,()=>{")
edit(1496,"const previous=homeId();G.property.home=l.id;applyTitles();redirect214();", "const previous=homeId();if(previous===l.id||previous!==move.from||p.q.length||p.ride)return back();\n  unpack226(move);G.property.home=l.id;applyTitles();bays212();redirect214();")
edit(1496,"a.lot===previous||a.lot===l.id||L[a.lot]?.parent67===previous", "a.lot===previous||a.lot===l.id||a.lot===roomId212||L[a.lot]?.parent67===previous")
# Both shared and detached addresses can have matching garage names.
edit(1654,'const title=CAR[c.type].n,pass=fits216(c),enabled=', 'const address226=homeId(),title=CAR[c.type].n,pass=fits216(c),enabled=')
edit(1654,'unit216().name===a.name&&remote216(c)', 'homeId()===address226&&remote216(c)')
