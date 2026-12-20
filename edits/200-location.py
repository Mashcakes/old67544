# Location passes reuse the city's static meshes and copies of the public
# furniture plans. They don't move the viewer, run NPCs or add colliders.
edit(1580,'function filmCamera56(m,c,marks){',part('location200.js')+'''\nfunction filmCamera56(m,c,marks){
 if(!m.filming&&!m.angle&&m.vault189!==3&&(!m.lines&&m.id!==4||m.lines))return coverage200(m,c,marks,cut200(m,c));''')
edit(1580,'if(q.live.beacon.news100)return renderDesk100(q.live.beacon);', '''if(q.live.beacon.news100)return renderDesk100(q.live.beacon);
 if(!q.live.beacon.filming&&location200(q.live.beacon))return;''')
edit(1580,'disc(a.x+.094,.035,z-.046,.42,.232,', 'disc(a.x+.094,.035+(a.y200||0),z-.046,.42,.232,')
edit(1580,"a.moving,.034,1,'',false)","a.moving,.034+(a.y200||0),1,a.sit200?'seat':'',false)")
edit(1580,'else studio193(m,act,t)', 'else{studio193(m,act,t);booth200(m,t)}')
edit(2649,'function furniture3(f){','function furniture3(f,location200=null){')
edit(2652,'if(interiorProp(f,w,z,c))', 'if(interiorProp(f,w,z,c,location200))')
edit(2652,'if(!f.prop&&(p.lot===homeId()||residential186()))','if(!location200&&!f.prop&&(p.lot===homeId()||residential186()))')
edit(2689,'function interiorProp(f,w,d,c){','function interiorProp(f,w,d,c,location200){')
edit(2689,'inkC=\'#222b40\',accent=L[p.lot].col;', "inkC='#222b40',accent=(location200||L[p.lot]).col;")
# Wire film staging through the same screen for over-the-air and streaming.
# The user-controlled camera and studio prompts retain their timing.
