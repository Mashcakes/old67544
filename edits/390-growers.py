# Orchard Hill: the co-op plots are on unused ground behind the existing stand.
# Cases travel through the same inventory, vehicles and receiving dock as other goods.
after(593,"paths.seed='M4 21H20M12 21V14Q11 7 20 4Q21 13 12 14M12 17Q3 18 3 8Q12 8 12 17Z';")
after(947,"ITEMS.case390=['Produce case',22,'Deliver to Cannery Freight or unpack at home'];")
edit(1475,'const liters=k=>pantry365','const liters=k=>k===\'case390\'?4:pantry365')
edit(947,'function itemUseButton(k,use){', '''function itemUseButton(k,use){
 if(k==='case390')return btn(atShelf()?'Unpack':dockSite374(L.cannery)?'Freight desk':'Find buyer',()=>useItem(k),'small',false,atShelf()?'box':'pin');''')
edit(1281,'if(!(bag[k]>0))return;', '''if(!(bag[k]>0))return;
if(k==='case390'){
 if(bag!==G.inv)return toast('Put the case in your bag first.');
 if(!atShelf())return dockSite374(L.cannery)?show('dock374',{id:'cannery'}):openMap('cannery');
 return confirmBox('Unpack produce?', 'This case will supply four vegetable portions in your kitchen. You can only sell sealed cases.',()=>{back();if(atShelf()&&take(k)){G.pantry.veg+=4;redraw(true);saveTimer=39}},'Unpack')
}''')
after(1650,part('growers390.js'))
after(1650,part('rows390.js'))
edit(286,'</style>',part('growers390.css')+'\n</style>')
edit(1092,'g.freight374=read374(g,raw.freight374);', 'g.freight374=read374(g,raw.freight374);if(raw.farm390)g.farm390=read390(g,raw.farm390);')
edit(1650,'dawn366();dawn374();','dawn366();dawn374();dawn390();')
edit(1650,"timeFact('Grocery stops left',Object.keys(G.ship366?.due||{}).length):''", "timeFact('Grocery stops left',Object.keys(G.ship366?.due||{}).length)+receive390():''")
edit(1576,"if(t==='orchard')return tile('bag'", "if(t==='orchard')return fieldLink390(l)+tile('bag'")
edit(790,"function serviceSearch(l){return (public381(l)?", "function serviceSearch(l){return (l.id==='orchard'?'growers farm gardening plants seeds irrigation harvest agriculture compost ':l.id==='cannery'?'produce case buyer farm freight ':'')+(public381(l)?")
edit(2179,"function fieldOffer127(){", "function fieldOffer127(){\n const farm=fieldOffer390();if(farm)return farm;")
edit(2969,'bed259=walkTarget.bed259;', 'bed259=walkTarget.bed259,row390=walkTarget.row390;')
edit(2969,'else if(bed259!=null)tend259(bed259);', 'else if(row390)start390(row390);else if(bed259!=null)tend259(bed259);')
edit(2453,'if(i===6&&(j===2||j===7))neighborhoodStop', 'if(i===6&&j===2)layout390();\n if(i===6&&(j===2||j===7))neighborhoodStop')
edit(2179,'function animateGreen87(){', 'function animateGreen87(){\n if(!p.lot&&dist(p,L.orchard)<80)plants390();')
edit(1475," freight:['Logistics'", " growers:['Farm','seed','Orchard Hill & produce','farm harvest irrigation garden orchard crops produce soil compost case',debug390],\n freight:['Logistics'")
edit(1550,'<h2>Finding a restroom</h2>', '<h2>Growing produce</h2><p>Buy a seed packet at Orchard Farm Stand. Choose Growers’ rows, or walk behind the striped awning and press R by a row. Water when the soil dries. Rain helps, heat dries the soil and compost holds moisture. Crops can wilt or pass their harvest window. Make 4 L of space for a case. Take a sealed case to the Freight desk inside Cannery Freight, or unpack it into four portions at home.</p><h2>Finding a restroom</h2>')