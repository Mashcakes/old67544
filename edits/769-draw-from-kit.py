# Physical access, city permits and witnesses are separate concerns. Use the
# actual carried item, not an extra copy or an extra inventory slot.
before(2423,part('draw769.js'))
unique690('(!moves[k].tier||validTier()>=moves[k].tier||!!foundGun664(k))&&holds664(k)', '(!!parts548[k]||!moves[k].tier||validTier()>=moves[k].tier)&&holds664(k)')
unique690("function stampGear(k){\n if(!gearAvailable(k))return;", "function stampGear(k){\n if(!gearAvailable(k))return;\n if(k==='fists')empty769.add(p);else empty769.delete(p);")
unique690("tag(allowed?'Licensed':'License required',allowed?'good':'gold')", "tag(validTier()>=d.tier?'Licensed':parts548[k]?'Unlicensed':'License required',validTier()>=d.tier?'good':'gold')")
unique690("${btn(current?'Selected':allowed?'Select':'View licenses'", "${parts548[k]?button769(k):btn(current?'Selected':allowed?'Select':'View licenses'")
unique690("btn('Use this one',()=>{locker().choice=q.k;hudTimer=0;say651(o,name664(q)+' selected. '+keyHint('h')+' draws it.')},'small')", "button769(q.k)")
unique690("${d.desc}</p>${rack548(k,false)}", "${d.desc}${parts548[k]?' · '+esc(where769(k)):''}</p>${rack548(k,false)}")
unique690("(gearAvailable(k)?'Available':'License required')", "where769(k)")
unique690("quick('Add to kit',()=>{f.stock[k]=1;item548(k)},'plus')", "quick('Add to kit',()=>{f.stock[k]=1;item548(k);guns664();if(gearAvailable(k))f.choice=k},'plus')")
unique690("quick('Restock',()=>{t.left=d.cap;t.reserve=d.cap*5;t.wear=100},'box')", "quick('Restock',()=>{t.left=d.cap;t.reserve=d.cap*5;t.wear=100},'box'),button769(k)")
unique690("H to equip or holster. Tap or click to act. Reload from your kit or try again when empty.", "Equip draws a carried gun. ${keyHint('h')} draws or holsters it. Click or tap to fire. Palmera permits govern sales and legal possession, not the trigger. People can report a threat or a shot.")
unique690("p.armed?'Holster':'Combat mode'", "p.armed?'Holster':parts548[loadoutKey()]?'Draw '+moves[loadoutKey()].name:'Combat mode'")
unique690('!!G.rideJob||swimming()||!!surf.rescue||G.surrender||!!G.task?.ride||deciding()', 'swimming()||!!surf.rescue||G.surrender||inFacility()')
unique690('if(!steady745())return toast(\'Unable to focus. Holster and recover.\'),false;', "if(!gearAvailable(k)){p.armed=false;toast('That firearm is not on you.');return false}")
unique690('return cl((100-readiness())*.0015+', 'return cl((steady745()?0:.12)+(100-readiness())*.0015+')
unique690("'Rest before using equipment.'", "'Fatigue or impairment makes aiming harder.'")
unique690("'Firearm discharge')", "unlicensed769(k)?'Unlicensed firearm discharge':'Firearm discharge')")
unique690("if(G.rideJob||G.task?.ride||deciding()||inSurf()||surf.rescue){toast('Finish your current activity first.');return}\n p.armed=true;forgetHello();p.q=[];walkTarget=null;drag=null;hudTimer=0;\n if(!car()&&camMode!==2&&!freeLook){camPitch=camMode===1?.236:.204;camZoom=1}\n Sound.play('move')", "const chosen=loadoutKey();\n draw769(chosen!=='fists'||empty769.has(p)?chosen:Object.keys(parts548).find(gearAvailable)||chosen)")
unique690('if(ui.length)closeAll();locker().choice=k;p.armed=true;', 'if((!p.armed||armedWeapon()!==k)&&!draw769(k))return;if(ui.length)closeAll();')
unique690('||!gearAvailable(k)||exchange||inFacility()||G.rideJob||swimming()', '||!gearAvailable(k)||exchange||inFacility()||swimming()')
unique690('if(inSurf()||G.rideJob||G.surrender)p.armed=false;', 'if(inSurf()||G.rideJob&&!parts548[locker().choice]||G.surrender||!gearAvailable(locker().choice))p.armed=false;')
unique690('if(!p?.armed||lookBusy()||G.over||G.surrender||G.rideJob||exchange||inFacility()||swimming()||held339()||p.down||jump>.04)return;', '''if(!p?.armed||G.over||G.surrender||exchange||inFacility()||swimming()||held339()||p.down)return;
 if(!gearAvailable(locker().choice)){p.armed=false;hudTimer=0;return}
 if(!parts548[locker().choice]&&(jump>.04||G.rideJob))return;
 if(dialogue&&parts548[locker().choice])endDialogue();
 if(lookBusy())return;''')
unique690("if(act==='ready'&&f===p?.f&&parts548[armedWeapon()])hold548", "if(act==='ready'&&p&&(f===p.f||faceActors.get(f)===p)&&parts548[armedWeapon()])hold548")
unique690('&&!ridingWheel()&&(!p.armed||closeKit515())){', '&&!ridingWheel()){')
unique690("'hands':closeKit515()||strike515?.guard530?movePose()", "'hands':p.armed||strike515?.guard530?movePose()")
unique690('if(side<0)return;\n const steel=', '''if(bodyEye108){hand[0]+=.065;hand[1]-=.036}
 if(side<0)return;
 const steel=''')
unique690('const x=.086,y=h+(reload?', 'const x=bodyEye108?.151:.086,y=h-(bodyEye108?.038:0)+(reload?')
unique690('if(bodyEye108){hand[0]+=.065;hand[1]-=.036}\n ', '')
unique690("function modeHint(){\n if(touchMode())", "function modeHint(){\n if(parts548[armedWeapon()])return touchMode()?'Swipe to aim · Tap to fire':'Click to fire · Right hold to focus · <kbd>H</kbd> Holster';\n if(touchMode())")
unique690("p.armed?[['h','Holster'],['gesture','Gesture'],['5','Kit']", "p.armed?[['h','Holster'],parts548[armedWeapon()]?['@fire769','Fire']:['gesture','Gesture'],['5','Kit']")
unique690("if(k==='@score677')", "if(k==='@fire769'){if(p?.armed&&parts548[armedWeapon()])arcadeAction(null);return}\nif(k==='@score677')")
unique690('if(playing&&booked555(car())', "if(playing&&!ui.length&&!exchange&&p&&!G.over&&!inFacility()&&!held339()&&!rolling710()&&(k==='5'||k==='h'&&(!p.armed||!G.surrender))){if(k==='5')show('gear',{});else{toggleHolster();syncLook(true)}return}\n if(playing&&booked555(car())")
unique690("if(o.t==='gun'&&!on652(o)&&armedWeapon()===o.k)p.armed=false", "if(o.t==='gun'&&!on652(o)&&locker().choice===o.k&&!holds664(o.k))p.armed=false")
