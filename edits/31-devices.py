# The simulation owns devices. Keep them out of the UI stack, just like cars and inventory.
after(593,"""Object.assign(paths,{fruit:'M12 7C10 7 8 5 5 7C-1 11 6 23 9 21Q12 20 15 21C19 22 24 9 18 7C15 6 14 7 12 7ZM12 5Q12 1 17 2Q16 5 12 5Z',clone:'M4 10H20A8 8 0 0 0 4 10ZM5 13V18H19V13M7 4L5 1M17 4L19 1M9 18V22M15 18V22M2 13V17M22 13V17',desktop:'M2 3H22V17H2ZM8 21H16M12 17V21M5 14H19',getapp:'M12 2V15M7 10L12 15L17 10M3 15V20H21V15',cycle:'M11 17A4.5 4.5 0 1 1 2 17A4.5 4.5 0 0 1 11 17ZM23 17A4.5 4.5 0 1 1 14 17A4.5 4.5 0 0 1 23 17ZM6.5 17L10 8H15M18.5 17L14 4H11M8 8H11',cards:'M4 3H18V21H4ZM11 7L14 12L11 17L8 12ZM20 5L22 20H20'});""")
edit(1014,'g.town=readTown(g);','g.modern=readModern();g.town=readTown(g);')
edit(1092,'g.town=readTown(g,raw.town);','g.modern=readModern(raw.modern);g.town=readTown(g,raw.town);')
edit(1433,"if(id==='campus'", "if(playing&&G?.modern&&!inFacility()){const need=remoteProgram(id,arg);if(need){arg={store:true,want:need};id='phone'}}\nif(id==='campus'")
edit(1576,'V.phone=o=>{','function pocketCatalog(){')
line(1578,'return entries}')
line(1579,"V.phone=o=>phonePanel(setupHandset(pocketCatalog()),o);")
after(1579,part('devices.js'))
replace_section(1580,'const homeApps=','function phonePanel(entries,o){',"""const coreHome=['Inventory','Life','Health','Safety','Calendar','Parole','Settings'];
const dockApps=['Contacts','Messages','Map','Calendar'];
const homeApps=['Fruit Store','Clone Market','Devices','Inventory','Life','Health','Safety','Parole','Settings'];
""")
edit(1580,'const sub=`<div class="between device-top"><span>${days[(G.day-1)%7]} · Day ${G.day}</span>', '''const u=handUnit(),cloneMode=u.model.os==='droid';
 const sub=`<div class="between device-top"><span>${u.model.n}<small>${u.model.line} · ${days[(G.day-1)%7]}</small></span>''')
edit(1580,"o.library?'Home':'All apps'", "o.store||o.library?'Home':cloneMode?'App drawer':'All apps'")
edit(1580,"o.library=!o.library;o.find='';redraw()", "o.library=!o.store&&!o.library;o.store=false;o.want='';o.find='';redraw()")
edit(1580,"+(o.library?' library':'');", "+(o.library?' library':'')+(cloneMode?' clone-os':' fruit-os')+(o.store?' catalog-os':'')+' paper-'+u.data.paper;\n if(o.store)return status+sub+catalogHome(o,u,pocketCatalog());")
edit(1580,"const list=entries.concat(routes);", "const list=entries.concat(routes),u=handUnit(),custom=u.data.apps,android=u.model.os==='droid';Object.assign(tags,{Devices:'smartphone store mobile computer upgrade tech laptop models hardware','Fruit Store':'install downloads app store','Clone Market':'install downloads app store'});")
edit(1580,"const tone={Bank:","const tone={'Fruit Store':'fruit','Clone Market':'green',Devices:'sky',Bank:")
edit(1580,"100+order.indexOf(n)","custom.includes(n)?2.1+custom.indexOf(n)*.02:100+order.indexOf(n)")
edit(1580,"homeApps.includes(name)?'':' secondary-app'", "homeApps.includes(name)||custom.includes(name)?'':' secondary-app'")
edit(1580,"return `${directoryBar(o,'Search apps')}", "return `${android?cloneWidget(o):''}${directoryBar(o,'Search apps')}")
edit(1580,"${btn(money(G.cash)+' cash',()=>show('bank'),'small',false,'money')}","${btn(money(G.cash)+' cash',()=>launchDownload('Bank'),'small',false,'money')}")
edit(1580,"${action(()=>show('news'))}","${action(()=>launchDownload('City news'))}")
edit(1580,"badge?show('orders',{tab:'track'}):show('calendar',{day})", "badge?launchDownload('Orders'):show('calendar',{day})")
edit(1610,'${wardrobeLink()}',"${wardrobeLink()}${deviceShortcut()}")
edit(1969,'${routineOptions(f)}','${deviceDesk(f)}${routineOptions(f)}')
edit(1928,"pay(48+p.skills.logic*18,'Freelance project')", "pay((48+p.skills.logic*18)*(atShelf()?computerBoost():1),'Freelance project')")
edit(2679,"'#53a7ba',.42", "deskColor(f),.42")
# Append a ring, keep all previously numbered parcels and landmarks in place.
edit(736,'const EDGE=-7','const EDGE=-8')
edit(790,"j===EDGE?'North Quay':i===EDGE?'Monarch Hills'", "j===EDGE?'Liberty Heights':i===EDGE?'Motor Mile':j===-7?'North Quay':i===-7?'Monarch Hills'")
edit(790,'j===EDGE?northDistrict(i):i===EDGE?hillDistrict(j)', 'j===EDGE?libertyBlock(i):i===EDGE?motorBlock(j):j===-7?northDistrict(i):i===-7?hillDistrict(j)')
edit(790,"['laurelBays','Laurel Park South',3,-4,-28,32,5,1]", """['laurelBays','Laurel Park South',3,-4,-28,32,5,1],
 ['libertyLot','Liberty Central',-2,-8,0,0,10,2],['mileLot','Motor Mile Plaza',-8,1,0,0,9,1],['leagueLot','Ballpark',3,-8,0,0,7,0],['rowLot','Foundry Exchange',-8,-4,0,0,8,0]""")
edit(790,"['kitePark','South Break Kites'", """['diamonds','Liberty Ballpark',4,-8,0,13,'B','#e99762','Play pickup baseball','Sports','exercise','body',0,1,7,22],
 ['flagField','Westside Gridiron',-8,3,0,0,'F','#9ad67b','Join a flag football scrimmage','Sports','exercise','body',0,1,7,21],
 ['jubilee','Juniper Bandstand',-8,-6,0,8,'♫','#ffa7bb','Catch a summer jazz set','Music','listenMusic','art',7,.75,12,23],
 ['kitePark','South Break Kites'""")
modernDistrict,table=part('modernDistrict.js').split('V.houseTable=',1)
after(790,modernDistrict)
after(1579,'V.houseTable='+table)
edit(2179,'const sightStory={',"""const sightStory={
 diamonds:['Tie game, bottom of the ninth. The captain waves you over.','Run the bases','Take the field','You beat the relay home.','A clean catch keeps the score level.'],
 flagField:['The other team is lining up. What’s your role?','Run a route','Cover a receiver','The pass finds you in stride.','You pull the flag before the line.'],
 jubilee:['The brass section takes a break. Stay for the encore?','Dance up front','Listen with friends','You catch the rhythm of the second line.','The band ends with a slow blues number.'],""")
edit(2179,'Six postcards!', 'Every postcard collected!')
edit(2179,'!l.sight&&!l.parking&&l!==mapPick', '!l.sight&&!l.parking&&!l.storefront&&!l.wash&&l!==mapPick')
edit(2179,"['sights','parking','government']", "['sights','parking','government','tech','motors','recreation']")
edit(2179,"if(l.agency)return '';", "if(l.storefront)return storeActions(l);if(l.agency)return '';")
edit(790,"if(k==='sights')return", "if(k==='tech')return !!l.storefront?.tech;if(k==='motors')return !!(l.wash||l.storefront?.stock||['paint','dealer','service'].includes(l.id));if(k==='recreation')return !!(l.sight||l.storefront?.games||['gym','club','arcade','studio','theater'].includes(l.template));if(k==='sights')return")
edit(790,"if(k==='services')return !!l.agency", "if(k==='services')return !!l.storefront||!!l.wash||!!l.agency")
edit(790,"function serviceSearch(l){return [", "function serviceSearch(l){return [l.storefront?.tech?'tech store phone fruitphone clonephone laptop pc electronics computers upgrade':l.storefront?.stock?'dealership showroom cars vehicles motorcycle cycle skateboards scooters':'',")
edit(790,"[['government','Government']", "[['tech','Tech'],['motors','Vehicles'],['recreation','Leisure'],['government','Government']")
edit(790,'function serviceApp(l){if(l.parking)',"function serviceApp(l){if(l.storefront?.tech)return btn('View devices',()=>show('techShop',{id:l.id}),'small');if(l.parking)")
edit(789,"if(l.agency)return 'Public services';", "if(l.storefront)return l.storefront.tech?'Tech store':l.storefront.games?'Casino floor':'Showroom';if(l.agency)return 'Public services';")
edit(789,'if(l.agency)return show(\'municipal\'', "if(l.storefront)return storeUse(l);if(l.agency)return show('municipal'")
edit(1576,'const cityStyles={',"""const cityStyles={
 'Liberty Heights':['Ballpark, casino & device shops','#ccbafe','#4e456e',2,-8],
 'Motor Mile':['Auto row and the westside gridiron','#7fcecd','#35646c',-8,2],""")
edit(2179,"['MONARCH','WESTHAVEN'", "['MOTOR','MONARCH','WESTHAVEN'")
edit(2179,"'OCEAN'][i+7]", "'OCEAN'][i+8]")
edit(2493,"function publicSquare(x,z,i,j){", "function publicSquare(x,z,i,j){\n if(drawNewBlock(x,z,i,j))return;")
edit(2453,"title=l.forecourt?'MART':siteType[l.id]", "title=l.forecourt?'MART':l.storefront?.sign||siteType[l.id]")
edit(2453,"function localFinish(l){", "function localFinish(l){\n if(l.storefront)return [l.storefront.games?'#674356':l.storefront.tech?'#afbdc8':'#97acbc',l.storefront.games?6:4];")
edit(2453,"name=l.agency?.[0]||", "name=l.storefront?.sign||l.agency?.[0]||")
edit(1845,'const fixtureTypes={', "const fixtureTypes={\n handset:['table','Phone display','Try the phones'],terminal:['desk','Computer display','Compare computers'],cards:['table','Blackjack table','Sit at the table'],")
edit(1845,"function fixturePanel(f,i){", "function fixturePanel(f,i){if(['handset','terminal','cards'].includes(f.prop))return f.prop==='cards'?V.houseTable({}):V.techShop({id:p.lot,tab:f.prop==='terminal'?'pc':'phone'});")
edit(1845,"if(l.desk==='chemist')return", "if(l.storefront)return storeUse(l);if(l.desk==='chemist')return")
edit(1891,"if(f.k==='counter'){", "if(f.k==='counter'){if(L[p.lot]?.storefront)return storeUse(L[p.lot]);")
edit(2649,"function furniture3(f){", "function furniture3(f){\n if(drawNewFixture(f))return;")
after(939,"""Object.assign(careers,{
 orchardTech:['Mobile retail','social',9,21,154,['Product guide','Sales associate','Shift lead','Store manager','Area director']],
 circuit:['Computer services','logic',9,21,176,['Bench assistant','IT technician','Lab lead','Systems manager','Technical director']],
 mesaCasino:['Guest services','social',10,21,168,['Lobby host','Guest coordinator','Floor supervisor','Venue manager','Operations director']]});""")
edit(1654,'const deskQuestions={',"""const deskQuestions={
 orchardTech:['A customer wants an affordable phone to stay in touch.','Compare storage','Demo a call','They choose the smaller plan.','They make their first video call.'],
 circuit:['This workstation slows down during video editing.','Check memory use','Review graphics options','The background tasks were using most of the memory.','They order a graphics upgrade.'],
 mesaCasino:['A guest says they’ve spent more than they wanted.','Offer a break','Share support resources','They head outside for air.','The host connects them with support.'],""")
# Free life edits are applied after the seeded roll, not on import or preview.
before(1496,part('startKit.js'))
edit(1496,'o.roll={key:rollKey(f),', "o.roll={id:j?.id||'college',level:j?.level||0,school:g.uni?.dept||'',lid:l.id,wear:g.carry.wear,type:c.type,col:c.col,key:rollKey(f),")
edit(1496,'const r=o.roll;\n return `<div class="reveal">', 'const r=rollSummary(o);\n return `<div class="reveal">')
edit(1496,"${btn('Edit background',", "${customRoll(o,f)}${btn('Edit background',")
edit(1530,"${draftMode==='free'?rollReveal(o,f):''}","${draftMode==='free'?rollReveal(o,f):startingKit(o,f)}")
edit(1531,'startWorld(newState(profile(base),draftMode,draftFlags,false,seed))','startWorld(applyStartKit(newState(profile(base),draftMode,draftFlags,false,seed),o))')
edit(1532,"${tag(wardrobe[f.look][1])}</div>","${tag(wardrobe[f.look][1])}</div>${tab==='identity'?quickKit(o,f):''}")
edit(1551,'<h2>Explore</h2>', '<h2>Devices</h2><p>Press P. Use the Fruit Store on FruitPhone, or Clone Market on ClonePhone, to get apps. Downloads are free. Each phone has its own library; removing an app keeps your account. Some services also have physical counters and keyboard shortcuts. Devices lists your computers and phones. Find shops under Map → Services → Tech. Use your desktop at a computer desk at home; laptops also work from Inventory.</p><h2>Explore</h2>')
edit(1551,'at the six landmarks','at landmarks')
edit(1551,'from North Quay and Monarch Hills','from Liberty Heights and Motor Mile')
edit(286,'</style>',part('personalTech.css')+'\n</style>')