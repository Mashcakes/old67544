# Vylo lives in the existing handset and calls the passenger guide. Physical
# hails and asking a friend keep their own conversations and fare sheets.
for n in (1475,1576,1577,1579,1580,1817,2188):edit(n,'Rideshare','Vylo')
edit(2238,'Express rideshare','Vylo Express')
edit(1576,"Vylo:'taxi car destinations travel'", "Vylo:'rideshare rides driver taxi cab car destinations travel pickup fare' , 'My ride':'vylo rideshare taxi track driver'")
edit(1577,"['car',G.rideJob?'My ride':'Vylo'", "['vylo',G.rideJob?'My ride':'Vylo'")
edit(1579,"Vylo:'Book a car to any address'", "Vylo:'Rideshare, taxis & trip receipts'")
edit(1580,"Vylo:'yellow'", "Vylo:'vyloApp106','My ride':'vyloApp106'")
edit(1579,'${libraryTones[k.charCodeAt(0)%6]}',"${k==='Vylo'?'#152523':libraryTones[k.charCodeAt(0)%6]}")
edit(593,'function ic(k,s=20){', '''function ic(k,s=20){
 if(k==='vylo')return `<svg width="${s}" height="${s}" aria-hidden="true" viewBox="0 0 32 30"><path fill="#c1fe78" d="M0 4H9L15 18L23 4H32L17 29H12Z"/><path fill="#63d6b0" d="M11 4h9l-5 8z"/></svg>`;''')
# A user who removed the installed app stays opted out. Preserve installed
# apps, cloud backups and pins from phones that still used the generic title.
before(1579,"const name106=k=>k==='Rideshare'?'Vylo':k;")
edit(1579,'new Set(arr(x?.apps).filter', 'new Set(arr(x?.apps).map(name106).filter')
edit(1580,"pin:text(x?.pin,'',38)","pin:name106(text(x?.pin,'',38))")
edit(1580,'backup:arr(x?.backup).filter', 'backup:[...new Set(arr(x?.backup).map(name106))].filter')
edit(1014,'g.modern=readModern();',"g.modern=readModern();g.modern.phones.leaf.apps.push('Vylo');")
edit(1496,"'plans','rides','reports'", "'plans','rides','trip','wallet106','activity106','receipt106','reports'")
edit(1444,"if(u.id==='rides'&&!u.arg.l)setupDestinations(u.arg);", "if(u.id==='rides'&&!u.arg.l)setupDestinations(u.arg);if(el.classList.contains('vylo106'))bindVylo106(u);")
edit(1454,"if(u.id==='rides'&&u.arg.l&&u.arg.browsed)","if(u.id==='rides'&&u.arg.search106){stopSearch106(u.arg);return}\nif(u.id==='rides'&&u.arg.l&&u.arg.browsed)")
edit(1475,'function changeDestination(o){', 'function changeDestination(o){o.failed106=o.wide105=false;o.search106=null;')
edit(1475,'o.l=l;o.browsed=true;', 'o.failed106=o.wide105=false;o.search106=null;o.l=l;o.browsed=true;')
# Reuse keyboard search, subscriptions to resize, saved/recent places, drag,
# zoom and pin picking. Use the same cartography as the moving car tracker.
edit(1475,"return panel('Where to?',rideTitle(o)+' · '+money(G.cash)+' available',`<div class=\"trip-columns\"><div class=\"trip-side\">", "const app=app106(o),content=`<div class=\"trip-columns\"><div class=\"trip-side\">${app?'<h1>Where to?</h1>':''}")
edit(1475,"</div></div>`,btn('Back',back)+`<small class=\"trip-tips\">", """</div></div>`;
 if(app)return picker106(o,content);
 return panel('Where to?',rideTitle(o)+' · '+money(G.cash)+' available',content,btn('Back',back)+`<small class=\"trip-tips\">""")
edit(1475,"<b>${esc(pickupName())}</b>","<b>${esc(app?address106():pickupName())}</b>")
edit(1475,"base=outside(),shell=$('panel')", "app=app106(o),base=app?point105():outside(),shell=$('panel')")
edit(1475,"ctx.fillStyle='#163849';ctx.fillRect(0,0,880,880);", "if(app)baseMap106(ctx,cx,cz,s,880,880);else{ctx.fillStyle='#163849';ctx.fillRect(0,0,880,880);")
edit(1475,"const circle=(x,y,r,col,edge='#182335',w=3)", "}\n  const circle=(x,y,r,col,edge=app?'#fff':'#182335',w=3)")
edit(1475,"pins.push({r,x,y});circle(x,y,b.saved.includes(v.id)?12:v.extra?6:9,stopColor(v));", """if(app&&l!==v&&!b.saved.includes(v.id)&&!o.query&&(pins.length>32*zoom||pins.some(t=>abs(x-t.x)<68&&abs(y-t.y)<68)))continue;
   pins.push({r,x,y});circle(x,y,b.saved.includes(v.id)?13:v.extra?6:9,app?b.saved.includes(v.id)?'#ed963c':'#59837d':stopColor(v));""")
edit(1475,"if(l){let [ex,ey]=at(l.x,l.z);", "if(app){driverDots106(ctx,quickMarket105().cars,at);if(l)path106(ctx,[base,...roadRoute(base,l),l],at,1.93);else pin106(ctx,x,y,1.9,false);return}\n  if(l){let [ex,ey]=at(l.x,l.z);")
edit(1475,"for(const name of ['Laurel Park'", "if(!app)for(const name of ['Laurel Park'")
edit(1475,"'Within 360 m'", "'Within '+usDistance44(360)")
edit(1475,"const fmtRoad=n=>n<1000?Math.round(n)+' m':(n/1000).toFixed(1)+' km';", "const fmtRoad=n=>usDistance44(Math.round(n));")
edit(1475,"label=fast?'Express rideshare'", "label=fast?'Vylo Express'")
edit(1475,"type==='share'?'Request rideshare'", "type==='share'?'Request Vylo'")
edit(2188,'V.rides=o=>o.l?fareView(o):destinationView(o);', '''V.rides=o=>!o.l?destinationView(o):app106(o)?fare106(o):fareView(o);''')
after(2188,part('cityMap106.js')+'\n'+part('vylo106.js')+'\n'+part('follow106.js')+'\n'+part('ledger106.js'))
edit(2188,'from:pickupName(),l,g,pickup', 'from:address106(),l,g,pickup')
edit(2425,"return panel(rideNames[j.type],esc(j.dest.n)","if(tracked106(j))return tracker106(current().arg,j,c);\n return panel(rideNames[j.type],esc(j.dest.n)")
edit(2425,"if(j.state==='dispatch')return[['e','Track driver'", "if(tracked106(j)&&!j.early){const watch=['e',j.state==='riding'?'Vylo':'Track ride',()=>show('trip')];if(j.state==='dispatch')return [watch,['x','Cancel ride',cancelRide]];if(j.state==='waiting')return [['f','Get in '+CAR[c.type].n,()=>startExchange(c,'board')],watch,['x','Cancel ride',cancelRide]]}\n if(j.state==='dispatch')return[['e','Track driver'")
edit(2425,"['f','Stop here',stopTrip]);return list", "['f','Stop here',stopTrip]);if(tracked106(j))list.push(['e','Vylo',()=>show('trip')]);return list")
edit(2425,"function rideHelp(){const j=G.rideJob;return", "function rideHelp(){const j=G.rideJob;if(tracked106(j)&&j.state==='dispatch')return esc(rideLine61(j));return")
edit(2425,"'Driver assigned',driver.name+' · '+CAR[c.type].n", "'Vylo · driver assigned',driver.name+' · '+CAR[c.type].n")
edit(2425,"let amount=j.fare;closeTrip();", "let amount=j.fare;closeTrip();saveTimer=38;")
edit(2425,"j.fare+=fee;toast('Priority pace", "j.fare+=fee;saveTimer=38;toast('Priority pace")
# Other menus still pause the game. Only the live trip view opts in. It
# returns to the world for the existing walk, door and alighting animation.
edit(3151,'syncLook(false);followLook(dt);', "syncLook(false);followLook(dt);\nif(current()?.id==='trip'&&!document.hidden)tickTracker106(dt);else")
edit(1549,'Open your phone with <kbd>P</kbd> and choose Rideshare or Order taxi. Select a destination, compare fares and confirm your pickup. A taxi costs less and takes a little longer.', 'Open <b>Vylo</b> on your phone with <kbd>P</kbd>. If missing, install it under City in Fruit Store or Clone Market. Pick a place or a map pin and choose Go, Comfort, City taxi or Express. Select cash or Palmera Trust in Wallet. There is no charge for an unanswered request. Limited supply, time of day, weather and neighborhood conditions affect acceptance. Try a wider search or a taxi. A live map follows your driver once matched. Minimize it to move around, or open it again with E or My ride.')
edit(1549,'Express rideshare includes', 'Vylo Express includes')
edit(1549,'The countdown is an estimate at normal speed, including traffic delays.', 'The clock slows for dispatch and the ride so a short trip doesn’t cost you hours. Pickup windows, store hours and arrival times use city minutes. The countdown uses playback seconds at your selected game speed. Both update with traffic. You can pause live tracking. Other menus pause the world as usual.')
edit(1549,'Only Express skips pickup. Cancel before boarding for a refund.', 'The skip fee drops as the car covers the route. Express includes the whole skip and advances the clock through pickup and travel. Cancel before boarding for a refund to the payment method used. Find receipts, ratings, tips and repeat trips in Vylo → Activity.')
edit(286,'</style>',part('vylo106.css')+'\n</style>')