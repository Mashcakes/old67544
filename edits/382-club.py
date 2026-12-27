# One floor classification for manual collision, flood, camera and errands.
edit(1475,"const floorPass=f=>['rug','door'].includes(f.k);", "const floorPass=f=>['rug','door','disco','yoga'].includes(f.k);")
edit(1856,"if(['rug','door'].includes(f.k))continue;",'if(floorPass(f))continue;')
edit(1580,"!['rug','door'].includes(f.k)","!floorPass(f)")
edit(1889," if(q.live?.deal124&&!other)"," if(q.station?.k==='disco'&&!q.annex&&a.lot&&['dance','disco'].includes(q.kind))return toFloor314(a,fixturePoint(q.station,other?.49:-.49,0));\n if(q.live?.deal124&&!other)")
edit(1845,"case 'cabinet':return arcadeGame();", "case 'stage':return dance382(f);case 'cabinet':return arcadeGame();")
edit(1845,"function fixturePanel(f,i){", "function fixturePanel(f,i){if(f.prop==='stage')return floor382(f);")
edit(789,"const n=l.private?1:1+Math.floor(rr(0,t==='club'?5:t==='cafe'||t==='diner'?3:2));", "const n=l.private?1:t==='club'?(G.h>=19||G.h<3?4:2)+Math.floor(rr(0,3)):1+Math.floor(rr(0,t==='cafe'||t==='diner'?3:2));")
edit(789,'  if(a.local250&&a.atRest&&guest250(a,dt))continue;', '''  if(takeFloor382(a,l,dt))continue;
  if(a.local250&&a.atRest&&guest250(a,dt))continue;''')
edit(1826," if(p.q[0]?.live?.onStage&&p.q[0].elapsed&&p.lot===a.lot)"," if(L[p.lot]?.template==='club')return !!dancers382.get(a)?.arrived&&!isWorker382(a);\n if(p.q[0]?.live?.onStage&&p.q[0].elapsed&&p.lot===a.lot)")
edit(1169,'  if(idle323(a,d))continue;', "  if(a.lot&&L[a.lot]?.template==='club'&&takeFloor382(a,L[a.lot],dt))continue;\n  if(idle323(a,d))continue;")
after(1826,part('dancers382.js'))
# An uninterrupted LED floor; no lane stripes underneath it or against the door.
edit(2689,"if(t==='outfit'||t==='club'||t==='dealer'||t==='bank')", "if(t==='outfit'||t==='dealer'||t==='bank')")
edit(2689,"else for(let i=0;i<4;i++)for(let j=0;j<4;j++)flat((i-1.5)*.599,.062,(j-1.5)*.599,.565,.568,['#cf4387','#5c6bc9','#56c1aa','#e09648'][mod(i+j+Math.floor(worldTime*1.17),4)],.741);",'else panel382(f,location200);')
edit(1845,'stage@4,3 stage@6,3 sofa@0,4 sofa@9,4 disco@1,6 piano@8,7','stage@3,3 stage@5,3 sofa@0,4 sofa@9,4 disco@1,6 piano@8,7')
edit(1550,'<h2>Finding a restroom</h2>', '<h2>Club nights</h2><p>The lit floor is walkable. Choose Dance floor in Objects to join a song or stay for a set. Visitors take turns, step off to rest and leave room for you. Watch your thirst and energy.</p><h2>Finding a restroom</h2>')