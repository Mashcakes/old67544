# The numbered county subdivisions already have civic numbers in their names.
# Keep the deed ID, names of estates, map and original address sequence intact.
after(1965,part('landings257.js'))
edit(1965,'const street246=l=>(l.seq+101)', 'const street246=l=>streetNo257(l)')
edit(2200,"a.house?(l.seq+101)+' '","a.house?streetNo257(l)+' '")
for n in [2200,2453,2493]:edit(n,'String(101+l.seq)','String(streetNo257(l))')
edit(2195,'function pinLocation(l){G.pin=', 'function pinLocation(l){if(l?.level246)l=house246(l);G.pin=')
edit(2198,"function openMap(id=''){mapGroup=", "function openMap(id=''){if(L[id]?.level246)id=L[id].parent67;mapGroup=")
edit(3012,'l=p.lot?L[p.lot].n:district(p.x,p.z)','l=p.lot?floorLabel257(L[p.lot]):district(p.x,p.z)')
# Two older upper suites predate the indoor plumbing simulation. Keep the
# existing pieces, moving just the potted plant out of the new shower stall.
edit(1411,'toilet@9,7,2 plant@0,7\',\n \'stereo@2,0 sofa@1,3,2 tv@0,0 rug@1,1 plant@4,0', 'toilet@9,7,2 plant@0,7 sink@8,7,2 wall@7,7,1 door@7,6,1 wall@7,5,1 wall@8,5 wall@9,5 wall@10,5\',\n \'stereo@2,0 sofa@1,3,2 tv@0,0 rug@1,1 plant@3,4')
edit(1411,"desk@0,6 easel@3,7 vanity@9,7,2',", "desk@0,6 easel@3,7 vanity@9,7,2 shower@4,0 sink@5,0 toilet@5,2,1 wall@3,0,1 wall@3,1,1 wall@3,2,1 wall@3,3,1 door@4,3 wall@5,3 wall@6,3 wall@6,0,1',")
edit(1411,'  out[id]=items\n }return out\n}\nconst fixtureId246', '''  if(l.layout67===floorPlans67[2]){
   const flip=l.flip246??(l.extra&&l.seq%2),old=(flip?6:4)+':plant',key=(flip?51:47)+':plant';
   if(items[old]){items[key]??=items[old];delete items[old]}
  }
  out[id]=items
 }return out
}
const fixtureId246''')
# No annex at a housing address. Follow the same stairs used by the player
# before asking the regular fixture, utility and handwashing queue to run.
edit(1889," const wc=closestFixture(['toilet'])||p.lot!==homeId()&&hasAccess(L[p.lot])&&!roomFurniture().some(f=>f.k==='toilet'),groom=", " const target257=L[p.lot].floors246?bath257():null,wc=target257||!L[p.lot].floors246&&(closestFixture(['toilet'])||p.lot!==homeId()&&hasAccess(L[p.lot])&&!roomFurniture().some(f=>f.k==='toilet')),groom=")
edit(1889,"${wc?btn('Restroom',()=>restroom(L[p.lot])", "${wc?btn(target257&&target257.id!==p.lot?'Restroom · '+(target257.level246+1)+'F':'Restroom',()=>restroom(L[p.lot])")
edit(1889," if(p.lot===homeId()||p.lot&&roomFurniture().some(v=>v.k==='toilet'", " if(L[p.lot]?.floors246)return otherBath257();\n if(p.lot===homeId()||p.lot&&roomFurniture().some(v=>v.k==='toilet'")
section(1964,'<div class="cols">${fs.map((f,i)=>tile(FURN[f.k][7]',"`,(L[p.lot].parent67?",'${objectList257(fs)}')
# Structure is still selectable by tile, touch or E. Avoid a bubble on every
# wall segment when viewed from a stairwell.
edit(2824,'for(let {f,i,q} of list)if(','''let partition257=false;
for(let {f,i,q} of list){
 if((L[p.lot].floors246||p.lot===homeId())&&structure257(f)){
  if(partition257||dist(q,p)>1.7)continue;
  partition257=true
 }
 if(''')
after(2824,'}')
edit(1551,'Each tab shows the furniture on that level.', 'Each tab shows the furniture on that level. Select a fixture to inspect it. Inside the house, visit its floor to use it. The Restroom shortcut can take you to a working bathroom on a different floor. Walls and doors are grouped under All objects.')
edit(286,'</style>',part('landings257.css')+'\n</style>')
