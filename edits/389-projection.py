# Driver mode reuses the mounted phone, original pin, vector paths and the
# dashboard. No second navigation authority and no automatic driving input.
after(2105,part('projection389.js'))
edit(286,'</style>',part('projection389.css')+'\n</style>')
edit(516,'<button id="radar-btn"','<button id="maneuver389" data-key="@driveLink" hidden></button><button id="radar-btn"')
edit(516,'</canvas></button>','</canvas><span id="trip389" hidden></span></button>')
edit(1542,"if(s==='focus'||s==='pilot')", "if(s==='link')return linked287(c)&&show('dash287');\n  if(s==='focus'||s==='pilot')")
edit(1580,'quiet287:!!x?.quiet287,tone287:', 'quiet287:!!x?.quiet287,project389:x?.project389!==false,tone287:')
edit(1580,"dialogue?.phone?7:u.id==='moto'?.79:1.15", "dialogue?.phone?7:!watching&&a.project389!==false&&linked287()?4.8:u.id==='moto'?.79:1.15")
edit(2105,"${set('Turn chimes','tone287',true)","${set('Project to minimap','project389',true)+set('Turn chimes','tone287',true)")
edit(2105,'Driving Focus silences Calendar previews when connected.', 'Tap the turn card to reopen this dashboard, or the map to change destinations. Projection follows your car, not the camera. Wireless projection uses more battery. Driving Focus silences Calendar previews when connected.')
edit(2105,"btn('DashPlay cable',()=>show('mobileExtras')", "btn(name287(u)+' cable',()=>show('mobileExtras')")
edit(2105,'<p>Wireless uses the phone battery.', '<p>Pair to project Maps onto the minimap. Wireless uses the phone battery.')
edit(2105,"return panel(title,sub,body,foot,'drive287 '+theme,'car')", """return panel(title,sub,body,foot,'drive287 '+theme+(paired&&!prefs?' connected389':''),'car')""")
edit(2105,'<canvas id="glass287" width="470" height="470">','<canvas id="glass287" width="720" height="470">')
edit(2105,"${a.quiet287?'Focus · ':''}${Math.floor(a.charge)}%", "${a.project389===false?'':ic('map',15)+' Projecting · '}${a.quiet287?'Focus · ':''}${Math.floor(a.charge)}%")
edit(2105,'<small>Est. arrival</small>', '<small>Arrival</small>')
edit(2200,'function mapDraw(canvas,big=false){','''function mapDraw(canvas,big=false){
 if(!big&&G&&canvas&&(canvas.id==='glass287'||canvas.id==='radar')){
  const glass=canvas.id==='glass287',c=car(),state=!!(playing&&!watching&&c&&linked287(c)&&!exchange&&(glass||project389(c)));
  if(!glass&&canvas.project389!==state)mount389(canvas,state);
  if(state)return screen389(canvas,c,glass)
 }''')
edit(1551,'A connected phone does not steer or brake.','A connected phone does not steer or brake. When you resume driving, the minimap switches to the paired phone’s turn display. Select the instruction for the dashboard or the map for directions. Turn off Project to minimap in Driver mode settings to use the round map.')