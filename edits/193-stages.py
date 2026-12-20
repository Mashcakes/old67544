# Only the on-demand reels use the longer edit lists. Preserve the studio's
# choice timing, live guide, camera switch and the performance of Second Set.
edit(1580,'function showSet69(m){',part('stages193.js')+'\n'+part('director193.js')+'''\nfunction showSet69(m){
 if(m.vault189!=null)return original193(m);''')
edit(1580,'if(!m.angle&&m.zoom<.005){','if(!m.clock192&&!m.angle&&m.zoom<.005){')
edit(1580,'function filmCamera56(m,c,marks){','''function filmCamera56(m,c,marks){
 if(m.clock192&&!m.angle)return director193(m,c,marks);''')
edit(1580,'const mood=stories69[m.id].mood,act=beat>=m.at69?', 'const mood=m.vault189!=null?moods193[m.vault189]:stories69[m.id].mood,act=beat>=m.at69?')
edit(1580,"return {i,act,index:Math.floor(beat/2),beat,line,emotion:mood[act],bold:act===2||line.endsWith('?')}","return {i,act,index:Math.floor(beat/2),beat,line,emotion:m.clock192?reading193(m,line,mood[act],act):mood[act],bold:act===2||line.endsWith('?')}")
edit(1580,'f.onScreen56={prop111:a.prop111,emotion:c.emotion,', 'f.onScreen56={prop111:a.prop111,emotion:m.clock192&&i!==c.i?(a.reaction||\'listen\'):c.emotion,')
edit(1580,'disc(a.x+.094,.035,z-.046,.42,.232,\'#3c3045\',12);', "disc(a.x+.094,.035,z-.046,.42,.232,m.vault189===1?'#ad7356':m.vault189===2?'#965462':'#29253a',12);")
edit(1580,'humanoid(f,a.x,z,a.turn,m.at*42+i,a.moving,.034,1,\'\',false)','''humanoid(f,a.x,z,a.turn,a.phase193??m.at*42+i,a.moving,.034,1,'',false)''')
edit(1580," else if(k==='radio'){",''' else if(k==='jar193'){
  cylinder(x,Y-.012,z,.063,.165,'#89bdc5',10,.053);cylinder(x,Y-.002,z,.064,.063,'#dfad62',10);cylinder(x,Y+.141,z,.057,.039,'#bd7149',10);
  box(x,Y+.063,z-.055,.072,.05,.016,ivory)
 }else if(k==='post193'){
  box(x,Y+.013,z,.213,.139,.014,'#63bea3');box(x,Y+.026,z,.182,.095,.018,'#97dac4');box(x+.067,Y+.074,z,.044,.046,.021,ivory)
 }else if(k==='linen193'){
  for(let j=0;j<3;j++){box(x,Y+j*.086,z,.359,.088,.258,ivory);box(x,Y+.036+j*.086,z,.363,.015,.261,'#669699')}
 }else if(k==='radio'){''')
# Orbital dawn: the red planet, not a ringed world from the customs set.
edit(1580," if(id!==0&&id!==1&&id!==5)return;",''' if(m.vault189===3)return mars193(m,t,g,w,h);
 if(id!==0&&id!==1&&id!==5)return;''')
