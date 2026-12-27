# Preserve recipe numbers. Use the room queue, city clock and utility meter;
# do not create a second kitchen inventory or a real-time cooking timer.
after(949,""",['Cinnamon lassi',['fruit','dairy','spice'],59,'calm'],['Dockside rice',['fish','grain','veg'],87,'focused'],['Breakfast melt',['protein','grain','dairy'],78,'happy']""")
edit(1014,'recipes:[],pets:', 'recipes:[],chilled239:[],pets:')
edit(1038,'g.recipes=arr(raw.recipes).filter(i=>Number.isInteger(i)&&recipes[i]);', 'g.recipes=[...new Set(arr(raw.recipes).filter(i=>Number.isInteger(i)&&recipes[i]))];g.chilled239=readMeals239(raw.chilled239,g);')
edit(947,'const lost=g.mode===1&&G.flags.rent?Math.max(0,Math.min(to,g.end)-Math.max(now(),g.start)):0;', 'const lost=g.mode===1&&G.flags.rent?Math.max(0,Math.min(to,g.end)-Math.max(now(),g.start)):0;\n if(G.chilled239?.length)cool239(dt,lost);')
edit(1889,'const actionDescription=f=>screenKeys82',"const actionDescription=f=>f.k==='stove'?'Cook a meal':screenKeys82")
edit(1895,"show('cook',{ingredients:[]})", "show('cook',{ingredients:[],stove239:f})")
edit(1896,'if(p.q.length>=6)',"if(option==='recipe')return show('cook',{ingredients:extra?.ingredients||[],stove239:f});\nif(p.q.length>=6)")
edit(1898,"option==='recipe'?'Cook a recipe':",'')
edit(1899,"option==='recipe'?1:",'')
setlines(1915,1925,'let mult=q.rested?0:1+f.upgrade*.22;changeNeed(Object.fromEntries(Object.entries(d[6]).map(([a,b])=>[a,b>0?b*mult:b])));')
# Meter the heat actually used, including a stopped session. Portioned food
# is committed once, at completion; interrupted actions never make a dish.
edit(1889,'if(q.live)liveProgress(q,dt);if(p.q[0]!==q)return true;', '''if(q.live?.cook239){const problem=stoveCheck239(q);if(problem)return abort(problem)}
 if(q.live)liveProgress(q,dt);if(p.q[0]!==q)return true;
 if(q.live?.cook239){const problem=meterCook239(q);if(problem)return abort(problem)}''')
edit(1889,'&&!q.live?.tray156&&!q.live?.laundry184','&&!q.live?.cook239&&!q.live?.tray156&&!q.live?.laundry184')
edit(1969,'${deviceDesk(f)}',"${kitchenLink239(f)}${deviceDesk(f)}")
edit(1969,'${Object.entries(d[6]).map',"${Object.entries(f.k==='stove'?{}:d[6]).map")
edit(1963,'extra+=agendaSheet233(f,open);',"if(kitchen)extra+=kitchenLink239(f);extra+=agendaSheet233(f,open);")
edit(1837,'Combine ingredients from your pantry','Recipes, meal prep & leftovers')
setlines(1971,1974,part('meals239.js'))
before(2649,part('dishes239.js')+'\n'+part('stock239.js'))
edit(1889,'function fixtureMotion(m){', '''function fixtureMotion(m){
 if(m.f&&p.q[0]?.station===m.f&&p.q[0].live?.dish239!=null)return;''')
after(2680,"""if(!location200&&k==='counter'&&!f.prop&&p.lot!==homeId()&&p.q[0]?.live?.dish239==null){
 const l=L[p.lot],item=l&&branch214(l)[0];
 if(l&&own(branches214,l.id)&&item>=0){
  const a=f.r*PI/2;tr(pos.x-.45*cos(a),pos.z-.45*sin(a),a,.844,.26);stock239(item);tr(pos.x,pos.z,a)
 }
}""")
before(2686,"if(!location200&&p?.q?.[0]?.station===f&&p.q[0].elapsed&&p.q[0].live?.dish239!=null)hob239(f,pos,p.q[0]);")
edit(1889,"if(!manual&&m.f&&(q.changing||q.kind.startsWith('groom')))", """if(!manual&&m.f&&(q.live?.dish239!=null||q.live?.bench240)){
  const a=m.f.r*PI/2,at=localPoint({...furnPos(m.f),a},.103,-.629);
  const seat=m.f.k==='table',target={x:mix(x,at.x,mixIn),z:mix(z,at.z,mixIn),y:mix(.42,1.06,mixIn)};
  camera(target,camYaw+ad(camYaw,a-(seat?.45:.88))*mixIn,mix(.79,.6,mixIn),mix(d,W<H?4.21:2.98,mixIn)*camZoom,1.93);return true
 }
 if(!manual&&m.f&&(q.changing||q.kind.startsWith('groom')))""")
edit(1550,'<h2>Money and shopping</h2>', '<h2>Cooking at home</h2><p>Use a stove or fridge and pick three portions. Check Recipes for combinations. Dorm kitchens use your bag instead of the pantry. Choose a technique during prep. Your skill, timing and appliance condition affect the result. Make two servings to eat one and chill the other, or save both. The fridge holds six portions. Watch the use-by dates, especially after an outage.</p><h2>Money and shopping</h2>')
# One contact sheet: old shop cells stay at their original indices, with
# isolated pantry ingredients and recipe / workbench plates appended.
edit(1580,'${Math.floor(n/4)*100/3}%','${Math.floor(n/4)*100/8}%')
edit(286,"url('/quickcart.webp') var(--tile214) / 400% 400%", "url('/quickcart.webp') var(--tile214) / 400% 900%")
edit(1580,'return ({meal:branches214',"if(k.startsWith('ing_')&&own(foodDefs,k.slice(4)))return tileFood239(k.slice(4));\n return ({parts:35,kit:34,fish:21,meal:branches214")
edit(286,'</style>',part('food239.css')+'\n</style>')
