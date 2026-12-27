# Same live objects as the creator, body simulation, speech and traffic.
# No gender-dependent reset of a resident's existing choices.
before(1475,part('life543.js'))
edit(1475," values:['Characters'", " identity543:['Identity & voice','user','Character profile, body & personal choices','gender pronouns personality voice speaking singing family pregnancy capacity cycle rhythm health height appearance body build identity attraction preference disposition',identity543],\n values:['Characters'")
edit(1475," spawn465:['Spawners'", " riders543:['Rider traffic','cycle','Road users & right-of-way','bike bicycle cyclist cycling lane traffic e-bike scooter board skateboard motorcycle rider cars pass drift gearbox handling test',riders543],\n spawn465:['Spawners'")
edit(1475,"html+=`<div class=\"actions\">${quick('Restore health'", "html+=`<div class=\"actions\">${btn('Identity & voice',()=>{o.tab='identity543';o.search371='';delete o.undo371;redraw()},'small',false,'user')}${quick('Restore health'")
edit(1475," if(lock)return h;\n c.mods??=", " if(mine)h+=sensors543(c);\n if(lock)return h;\n c.mods??=")
edit(286,'</style>',part('life543.css')+'\n</style>')
