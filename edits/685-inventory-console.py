# Carry the live slot model into the console. The old quantities, nearby
# transfer screen and single-object editors remain separately accessible.
before(1475,part('inventory685.js'))
edit(1475," storage550:['Storage'", " slots685:['Inventory','bag','Hands, pockets, wallet & keys','inventory slots stacks wallet cards phone documents cash bags backpack hands pockets keys watch accessories belongings equipment weight load',inventory685],\n storage550:['Storage'")
# The first substring match for “pair” used to be “repairs” under Household.
edit(1475,"||visible.find(b=>b.textContent!=='Session cheats')", "||match685(value,visible)||visible.find(b=>b.textContent!=='Session cheats')")
edit(1475,"  html=group371('Add cash'", "  html=quickLinks685(o)+group371('Add cash'")
edit(1475,'html=`<div class="between"><h3>Bag quantities', 'html=action371(jump685(o,\'slots685\',\'Inventory slots\'))+`<div class="between"><h3>Bag quantities')
# Keep all the normal movement restrictions. Only the current Inventory
# editor may delegate a move, not an arbitrary page holding an old ref.
edit(2423,"const can651=o=>current()?.id==='bag'&&current().arg===o", "const can651=o=>(current()?.id==='bag'||current()?.id==='debug'&&o.tab==='slots685')&&current().arg===o")
# On the re-pack path both hands were re-allocated even when carrying
# furniture, although the retention path correctly rejected those slots.
edit(2423,"for(const s of ['hand:l','hand:r'])if(n&&!keep.some", "for(const s of ['hand:l','hand:r'])if(n&&live651(s)&&!keep.some")
edit(286,'</style>',part('console685.css')+'\n</style>')
