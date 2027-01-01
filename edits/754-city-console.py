# Controls operate on existing civic, crew and economy records. Defaults
# preserve the normal street clock, shift multiplier and market cycle.
before(2423,part('cityConsole754.js'))
unique690(" identity543:['Identity & voice'", """ crime754:['Crime life','shield','Street activity, residents & cases','crime life event police report wanted risk street npc incident scene theft arrest robbery law criminal witnesses mugging',crime754],
 gang754:['Gang life','flag','Crews, territory & supplies','gang life crime crew syndicates factions turf reputation rank membership offers stock redline night bloom breakwater supplies black market',gang754],
 economy754:['Economy','money','Prices, pay, interest & household funds','economy market inflation banking salary income wage pay savings investment bills household stock loan price jobs money',economy754],
 identity543:['Identity & voice'""")
unique690('g.local=localState(raw.local,g);','g.local=localState(raw.local,g);g.local.balance754=read754(raw.local?.balance754);')
unique690('s.streetDue+=rnd(.79,1.95)','s.streetDue+=rnd(.79,1.95)/(s.balance754?.street||1)')
unique690('let weight=areaWeight(area)*(interior?partyAt', 'let weight=(G.local.balance754?.street||1)*areaWeight(area)*(interior?partyAt')
unique690('function shiftMultiplier(k,a=p){return 1+skillTier(a,k)*.045}', 'function shiftMultiplier(k,a=p){return (1+skillTier(a,k)*.045)*(G?.local?.balance754?.wages||1)}')
unique690('const savings91=()=>G.bank*.0001+(G.saveCents91||0);','const savings91=()=>G.bank*.0001*(G.local.balance754?.savings??1)+(G.saveCents91||0);')
unique690('advanceWeather72();G.market=marketDay91();','advanceWeather72();if(!G.local.balance754?.hold)G.market=marketDay91();')
unique690("quick('Clear wanted',()=>{clearHeat();G.local.bolos=[];refreshBulletins();for(const e of G.local.log)if(e.player===p.id)e.pending=false},'shield',inFacility())", "quick('Clear wanted',clear754,'shield',inFacility())")
unique690('function liveIncident(indoor=false){','function liveIncident(indoor=false,request754=null){')
unique690('const options=incidentCandidates(actor,pool,area,indoor);if(!options.length)continue;', '''const options=incidentCandidates(actor,pool,area,indoor).filter(([s])=>!request754||request754(s));if(!options.length)continue;''')
unique690('if(!selected||Math.random()>Math.min(.94,.13+choices.reduce(', 'if(!selected||!request754&&Math.random()>Math.min(.94,.13+choices.reduce(')
