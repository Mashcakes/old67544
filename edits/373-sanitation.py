# Households use their actual address, shared meter, clock, bank and calendar.
# Gate access never implies a device. Sorting is a task, not a web transaction.
after(1650,part('sanitation373.js'))
edit(286,'</style>',part('sanitation373.css')+'\n</style>')
edit(1092,'g.works372=read372(g,raw.works372);','g.works372=read372(g,raw.works372);g.waste373=read373(g,raw.waste373);')
edit(1267,'if(G.works372?.next<=now())clock372();','if(G.works372?.next<=now())clock372();if(G.waste373?.next<=now())route373();')
edit(1208,'G.room.clean=cl(', 'morning373();G.room.clean=cl(')
edit(1291,'if(bag===G.inv)take(k);', 'if(inHome70())wrapping373(k);if(bag===G.inv)take(k);')
edit(1496,'G.property.home=l.id;applyTitles();','G.property.home=l.id;move373();applyTitles();')
edit(947,'return {base,water,power,credit,total:Math.max(0,base+water+power-credit)}', 'const waste=fee373();return {base,water,power,waste,credit,total:Math.max(0,base+water+power+waste-credit)}')
edit(947,'cost.water+cost.power:0','cost.water+cost.power+cost.waste:0')
edit(1650,"${timeFact('Water & sewer',money(v.water))}","${timeFact('Water & sewer',money(v.water))}${timeFact('Waste collection',money(v.waste))}")
edit(947,"${timeFact('Hot water',supply331())}","${timeFact('Waste collection',G.flags.rent?money(v.waste)+' tonight':'Bills off')}${timeFact('Hot water',supply331())}")
edit(947,"['repairs','Service'],['garden','Garden']", "['repairs','Service'],['waste','Waste'],['garden','Garden']")
edit(947,"if(route!=='network')return nav+servicePage114(route);", "if(route==='waste')return nav+wasteWeb373();\n if(route!=='network')return nav+servicePage114(route);")
edit(1580,"flow:['network','repairs','garden']", "flow:['network','repairs','garden','waste']")
edit(1580,'Water, power, outages & garden services','Water, power, trash & garden services')
edit(1654,"+tile('water','Palm Current','Utilities · Open customer portal'", "+tile('box','Palmera Sanitation','Recycling & collection schedule',()=>open372('waste'))+tile('water','Palm Current','Utilities · Open customer portal'")
edit(790,"function serviceSearch(l){", "function serviceSearch(l){if(l.id==='publicWorks')return 'sanitation pickup recycling garbage trash waste compost municipal public works';")
edit(1837,'${garageTile158()}${climateLink182()}', '${garageTile158()}${wasteLink373()}${climateLink182()}')
edit(1964,'${floorLink67()}${garageTile158()}', '${floorLink67()}${garageTile158()}${wasteLink373()}')
edit(2179,"if(l.id==='clinic'&&inside&&open&&!G.access?.forced)body+=desk367();", "if(l===homeLot()&&(inside||atDoor214()))body+=wasteLink373();if(l.id==='publicWorks'&&inside&&open&&!G.access?.forced)body+=wasteLink373(true);\n if(l.id==='clinic'&&inside&&open&&!G.access?.forced)body+=desk367();")
edit(1576,'diary367(day,add);','diary367(day,add);diary373(day,add);')
edit(947,'yards372(crew372);','yards372(crew372);carts373(crew372);')
edit(2842,'function footCar(x,z,r=.31,except=null){', '''function footCar(x,z,r=.31,except=null){
 const pad=G?.property&&pad373.get(homeLot());
 if(pad&&abs(x-pad.x)<r+1.05&&abs(z-pad.z)<r+.32)return true;''')
edit(2842,'if(x<-1480||z<-1480){const edge=yardEdge67', '''const pad=G?.property&&pad373.get(homeLot());
  if(pad&&abs(x-pad.x)<ex+1.05&&abs(z-pad.z)<ez+.32){const hit=overlap(q,{...pad,cs:1,sn:0,w:1.05,l:.32});if(hit)return {...hit,environment:'scenery'}}
  if(x<-1480||z<-1480){const edge=yardEdge67''')
edit(3002,'else if(garagePrompt(c))','else if(!c&&!p.q.length&&!G.heat&&atCarts373())a.push([\'e\',\'Trash & recycling\',()=>show(\'carts373\')]);else if(garagePrompt(c))')
edit(1475," works:['Utilities'", " refuse:['Sanitation','box','Carts & collections','garbage trash waste recycling food scraps compost collection disposal sanitation',debug373],\n works:['Utilities'")
