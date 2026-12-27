# Keep one transport and one handset. The status bar, home screen, player,
# device settings and shade all read those same two objects.
section(1580,'V.controlCenter=()=>{','function buyAddon(k,u){',part('shade225.js'))
edit(1580,'function mobileStatus(){', 'function mobileStatus(dismiss=false){')
edit(1580,"${android?'Quick settings':'Control Center'}\" ${action(()=>show('controlCenter'))}","${dismiss?'Dismiss controls':android?'Quick settings':'Control Center'}\" ${action(dismiss?back:openShade225)}")
edit(1441,"if(u.id==='orders')bind214(u.arg);", "if(u.id==='orders')bind214(u.arg);if(u.id==='controlCenter'||el.querySelector('.phone-status'))bindShade225(u);")
edit(1463,'.app214,.beacon190,.handset,.native151,.prefs170','.app214,.beacon190,.handset,.native151,.prefs170,.shade225')
edit(1580,"'Edit home widget',()=>show('controlCenter')", "'Edit home widget',()=>settings170('Home screen')")
edit(1580,"${change(v=>set('light170',+v))}","${change((v,el)=>brightness225(v,el))}")
edit(678,'volume:int(x?.volume,72,0,100),liked:', 'volume:int(x?.volume,72,0,100),level225:int(x?.level225,72,1,100),liked:')
edit(1580,'const w=music49();if(vol)o.previous211=vol;w.volume=vol?0:o.previous211||70;saveTimer=38;redraw(true)', 'mute225()')
edit(1580,"range('Volume',vol,0,100,1,v=>{music49().volume=v;saveTimer=38})", "range('Volume',vol,0,100,1,volume225)")
edit(1580,"if(!music49().volume)music49().volume=65;", "if(!music49().volume)volume225(music49().level225);")
edit(719,"'musicCut49','screen82'].includes(view)", "'musicCut49','screen82','controlCenter'].includes(view)")
edit(719,"if(label)label.textContent=info.title", "if(label)label.textContent=info.title;if(view==='controlCenter'&&$('by225'))$('by225').textContent=info.by||info.label")
# A phone in the attached garage is still on the home circuit. Store a
# charge ceiling separately for each phone; a battery isn't drained to it.
edit(1580,'const plugAtHome=()=>p.lot&&!fault114(\'desk\')&&(p.lot===homeId()||holdsKey(p.lot));', 'const plugAtHome=()=>!!p.lot&&(inHome70()?outage114()!==1:holdsKey(p.lot));')
edit(1580,'wifi170:x?.wifi170!==false,badges170:', 'limit225:!!x?.limit225,wifi170:x?.wifi170!==false,badges170:')
edit(1267,'tickAir182(dt);tickGrid114(dt);','const lost225=phoneLoss225(dt);tickAir182(dt);tickGrid114(dt);')
edit(1267,'pocketTime(dt);','pocketTime(dt,lost225);')
edit(1580,'function pocketTime(h){','function pocketTime(h,lost=0){')
section(1580,' const c=chargingHere(u);if(c)a.charge=cl(a.charge+h*', ' const n=net36();if(n.processed', ''' const home=inHome70(),off=home?Math.min(lost,h):chargingHere(u)?0:h;
 if(off){const before=a.charge;useCharge(u,off*(dialogue?.phone?7:u.id==='moto'?.79:1.15));if(before>12&&a.charge<=12&&!a.focus)toast('Low battery · charge at home or use a pocket battery.')}
 if(h>off)chargePhone225(u,h-off,home);''')
edit(1580,"${chargingHere(u)?'Connected · Charging':a.save?'Conserving power':'Using battery'}",'${batteryLine225(u)}')
edit(1580,"'Low Power Mode','bolt',orange)+detail('SnapPack'", "'Low Power Mode','bolt',orange)+toggle('limit225','Limit charging to 80%','bolt',green)+detail('SnapPack'")
edit(1580,"a.charge=Math.min(100,a.charge+55);redraw(true)", "a.charge=Math.min(100,a.charge+55);saveTimer=38;redraw(true)")
edit(1580,'a.save?\'#ffbb36\':chargingHere(u)?', "a.save?'#ffbb36':chargingHere(u)&&a.charge<limit225(u)?")
edit(1551,'<h2>Character voices</h2>', '<h2>Phone controls</h2><p>Tap the status bar or swipe down from it for Control Center or Quick settings. Brightness, Wi-Fi, charging limit and accessories belong to this handset. The media slider follows Soundwave, including the car. Muting keeps your place moving. Pause to hold it. Lift the bottom handle to return.</p><h2>Character voices</h2>')
edit(286,'</style>',part('shade225.css')+'\n</style>')
