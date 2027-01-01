# Queue an explicit, saveable part specification rather than a callback
# over a menu, player, damaged panel or a build object from a previous life.
before(2423,part('orders702.js'))
span695('function job479(c,o,label,price,commit,note=', 'function receipt479(o)', '')
for old,new,n in [
 ("()=>{c.mods[k]++;skill('mechanic',.4)}", "['mod',k]",2),
 ("()=>{c.tune++;skill('mechanic',.35)}", "['tune']",2),
 ("()=>{c.mods.spoiler=true}", "['spoiler']",2),
 ("()=>{c.col=o.col}","['paint',o.col]",2),
 ("()=>{c.service=100;c.hp=cl(c.hp+8,0,100);skill('mechanic',.25)}", "['service']",2),
 ("()=>{repair290(c,100,cost,'Tessa Respray');skill('mechanic',.3)}", "['repair']",1),
 ("()=>{repair290(c,100,cost,names658[id][0]);skill('mechanic',.3)}", "['repair']",1),
 ('const apply=()=>changeBox562(c);',"const apply=['box'];",1),
 ('fitPart(c,n,cost,()=>data[k]=lv+1)',"fitPart(c,n,cost,['part',k])",2),
 ("fitPart(c,'Wheels',cost,()=>{data.wheel=o.rim})", "fitPart(c,'Wheels',cost,['wheel',o.rim])",1),
 ("fitPart(c,'Custom finish',price,()=>{c.col=finish;data.wheel=rim;data.decal=o.decal??data.decal})","fitPart(c,'Custom finish',price,['finish',finish,rim,o.decal??data.decal])",1),
 ("fitPart(c,'Service & repair',fee,()=>{repair290(c,100,Math.min(fee,Math.round((100-c.hp)*.75)),'Service bay');c.service=100})", "fitPart(c,'Service & repair',fee,['overhaul'])",1),
 ("part(n,t,v,()=>{a.compound=k;delete c.rubber295}","part(n,t,v,['compound',k]",1),
 ("138,()=>a.sportRack=!a.sportRack)","138,['rack','sportRack'])",1),
 ("96,()=>a.rack=!a.rack)","96,['rack','rack'])",1),
 ("pair,()=>{c.rubber295[i]=fresh295();c.rubber295[i+1]=fresh295()}","pair,['pair',i]",1),
 ("'Rotate tires',12,()=>{c.rubber295=[w[2],w[3],w[0],w[1]]}","'Rotate tires',12,['rotate']",1),
 ('function fitPart(c,label,price,commit){', 'function fitPart(c,label,price,op){',1),
 ("return job479(c,{},label,price,()=>{commit();skill('mechanic',.24)});", "return job479(c,{},label,price,op);",1),
 ("!spend(price,label))return;commit();skill('mechanic',.24);", "!spend(price,label))return;fit702(c,op,price,'Service bay');skill('mechanic',.24);",1),
 ("const {label,price,duration,align,n}=work,me=p;", "const {label,price,duration,align,n}=work,me=p;\n if(shop647(c))return job479(c,{},label,price,['panel',i]);",1),
 ("'Fitting takes 20 minutes per item. Stand near your parked car.'", "shop647(c)?'Choose the work to review labor and pickup time.':'Fitting takes 20 minutes per item. Stand near your parked car.'",1),
 ("'Each service takes 20 city minutes.'", "shop647(c)?'Review pickup time before approving.':'Each service takes 20 city minutes.'",1)
]:swap654(old,new,n)
# Use one clock for play, sleep, travel, working and express waiting.
unique690('if(raw.parts646)g.parts646=read646(raw.parts646);','if(raw.parts646)g.parts646=read646(raw.parts646);if(raw.orders702)restore702(g,raw.orders702);')
unique690("'radio640','parts646','waste373'", "'radio640','parts646','orders702','waste373'")
unique690('tickGrid114(dt);G.h+=dt;', 'tickGrid114(dt);G.h+=dt;if(G.orders702?.length)clock702();')
unique690('const inOtherUse=c=>!!(c.booking||', 'const inOtherUse=c=>!!(c.order702||c.booking||')
unique690('let active=G.cars.filter(c=>c.mercy557||', 'let active=G.cars.filter(c=>c.order702||c.mercy557||')
unique690('function enterCar(c){', "function enterCar(c){\n if(c?.order702)return openOrder702(c);")
unique690('function sitIn(c){', "function sitIn(c){\n if(c?.order702)return openOrder702(c);")
unique690('const c=car(),near=lane701(c||p);', '''if(!p.ride&&G.orders702?.length){
  const c=nearOrder702();if(c){
   for(let i=list.length-1;i>=0;i--)if(list[i][0]==='e'||list[i][0]==='f')list.splice(i,1);
   const j=c.order702;
   list.unshift(['e',stage702(j)+' · '+left702(j),()=>openOrder702(c)]);return
  }
 }
 const c=car(),near=lane701(c||p);''')
unique690("${link385()}${garageTile158()}${deskLink163()}", "${orderList702()}${link385()}${garageTile158()}${deskLink163()}")
unique690("let row=c=>{c.mods=", "let row=c=>{if(c.order702)return `<div class=\"box\"><strong>${esc(CAR[c.type].n)} · Bay ${c.order702.lane}</strong><p>${esc(c.order702.label)} · ${esc(when702(c.order702.end))}</p></div>`;c.mods=")
unique690(' h+=debug700(c,quick)+debug701(c,quick);', ' h+=debug700(c,quick)+debug701(c,quick)+debug702(c,quick);if(c.order702)return h+sheet501(c);')
unique690('return panel(n[0],hoursLabel(l),body,', 'return panel(n[0],hoursLabel(l),orderList702(o.id)+body,')
# Use the game's working pose and tools, and the same four corner frames as the car.
unique690('lift126(c.x,c.z))-(support535(c)?.rise||0);', 'lift126(c.x,c.z))-(support535(c)?.rise||0)-(c.order702?height702(c):0);')
unique690("if(!c.bench437)flat(0,.024,0,w+.2,l+.09", "if(!c.bench437)flat(0,.024-height702(c),0,w+.2,l+.09")
unique690("if(e.wheel284)return kind==='board'?sitIn(c):stepOut284(c,target);", "if(e.wheel284){if(kind==='board')return sitIn(c);stepOut284(c,target);if(e.drop702)accept702(c,e.drop702);return}")
unique690("g.clearRect(0,0,W,H);markers=[];", "g.clearRect(0,0,W,H);markers=[];if(current()?.id==='bay658'||current()?.id==='watch702')return;")
unique690("renderDelay=current()?.id==='glass207'?.025:current()?.id==='bay658'?.012:", "renderDelay=current()?.id==='glass207'?.025:current()?.id==='bay658'||current()?.id==='watch702'?.012:")
unique690('if(!ui.length&&!document.hidden){const game=liveMatch();', "if(current()?.id==='watch702'&&!document.hidden)observe702(current().arg,dt);\nif(!ui.length&&!document.hidden){const game=liveMatch();")
unique690('drawStationPrices();drawSignalLights();draw701();', 'drawStationPrices();drawSignalLights();draw701();if(!watching&&G.orders702?.length)workers702();')
unique690("const inspection701=current()?.id==='bay658'&&!p.lot&&bay658?.c;", "const inspection701=['bay658','watch702'].includes(current()?.id)&&!p.lot&&bay658?.c;")
unique690('if(view)target.y=d.h*.46-gap/focal*cl(218/H,.22,.46);', 'if(view)target.y=d.h*.46+height702(q)-gap/focal*cl((view.work?154:218)/H,.18,.46);')
unique690("if(u.id==='bay658')bind658();", "if(u.id==='bay658'||u.id==='watch702')bind658();")
unique690('if(v===inspection701){const o=bay658.o||{};', 'if(v===inspection701&&!v.order702){const o=bay658.o||{};')
unique690('const q=active&&playing&&rate&&p?.q?.[0];\n if(!q||!q.elapsed||!q.live||q.kind!==\'garageWork\'', '''const q=active&&playing&&rate&&p?.q?.[0];
 if(active&&playing&&rate&&G.orders702?.length&&!opt.muted&&opt.volume&&opt.vehicle439&&!document.hidden){
  const c=nearOrder702(16);if(c&&working702(c.order702)){
   const j=c.order702,paint=['paint','finish'].includes(j.op[0]);
   if(shop440?.q!==j||shop440.next<t){
    const v=.102*(1-dist(p,c)/18),pan=cl(sin(angle(p,c)-camYaw)*.7,-1,1),kit=target440(true);
    shop440={q:j,next:t+(paint?2.35:1.65+.63*sin(worldTime*1.4))};
    if(paint)brush221(1208,v,.55,pan,0,0,.81,kit);
    else for(let i=0;i<4;i++)brush221(1550-172*i,v*.72,.06,pan,i*.089,0,1.81,kit)
   }return
  }
 }
 if(!q||!q.elapsed||!q.live||q.kind!=='garageWork' ''')
edit(286,'</style>',part('orders702.css')+'\n</style>')
