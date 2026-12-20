# The counter uses existing possessions, not an extra collectible currency.
# Leave previous paid Click & Collect orders and licensed sales redeemable.
edit(756,'Equipment · supplies · trading','Secondhand electronics · tools · jewelry · collateral loans')
edit(2019,"pawn:['kit','parts','med','gift','canvas','fuel','pass']", "pawn:['kit','parts']")
edit(1580,'function orderCatalog(l){',"function orderCatalog(l){\n if(l.id==='pawn')return [];")
edit(2130,"if(shopList(id).length)add('bag','Shop & trade'", "if(id==='pawn')add('bag','Pawn counter','Buy used · sell outright · get a loan',()=>show('shop',{id:'pawn'}));else if(shopList(id).length)add('bag','Shop & trade'")
before(2022,part('broker249.js')+'\n'+part('counter249.js'))
after(2023,"if(l.id==='pawn')return counter249(o);")
edit(2025,"(o.id==='pawn'?.5:.35)",'.35')
edit(1092,'g.modern=readModern(raw.modern);', 'g.modern=readModern(raw.modern);if(raw.pawn249)g.pawn249=readPawn249(g,raw.pawn249);')
edit(1267,'G.h+=dt;if(G.diary227', 'G.h+=dt;if(G.pawn249?.loans.length)due249();if(G.diary227')
edit(1650,'function dailyCity(){', 'function dailyCity(){\n if(G.pawn249)roll249(G.pawn249);')
edit(1580,'function stockedDevice(l,k,pc=false){', "function stockedDevice(l,k,pc=false){\n if(!pc&&G?.pawn249?.loans?.some(v=>v.kind==='phone'&&v.k===k))return false;")
edit(1535,"if(k==='look'&&!matchesCut(sec,wardrobe[i][1]))return [];", "if(k==='look'&&!matchesCut(sec,wardrobe[i][1]))return [];if(!creation&&G.pawn249?.loans.some(v=>v.owner===p.id&&v.kind===k&&v.k===i))return [];")
# Keep a way to check a slip without visiting the counter.
edit(1610,'${deviceShortcut()}', '${slips249()}${deviceShortcut()}')
edit(1550,'<h2>Money and shopping</h2>', '<h2>Secondhand goods</h2><p>At Pawn Kings, bring unused jewelry, tools or a spare phone, or arrange pickup from furniture storage. Compare a sale with a seven-day loan. Check your claim slips in Inventory and return before closing on the date shown. Unclaimed goods go on sale instead of leaving a debt.</p><h2>Money and shopping</h2>')
edit(1549,'Your starting look and a basic spare are yours.', 'Choose a department to see just that cut. Use the rack arrows to try different looks, or select an outfit by name. At the fitting room you can buy without changing. Your starting look and a basic spare are yours.')
edit(286,'</style>',part('counter249.css')+'\n</style>')