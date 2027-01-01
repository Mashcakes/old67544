# The game glass owns these seams. Don't mute the whole HUD or change the
# native palettes of a phone, the map, a TV, or the contrast of a road sign.
for a,b in [
 ('#eff8ff54,inset 0 1px 0 #fffbec21','#aecbdc27,inset 0 1px 0 #ffe9c80e'),
 ('#fff9e829,inset 0 0 0 1px #d6eef638','#fff0cd12,inset 0 0 0 1px #a6c5d722'),
 ('--seam615:#f6faff3b;--edge615:inset 0 0 0 1px #e6f7ff3b','--seam615:#acc6dc21;--edge615:inset 0 0 0 1px #acc6dc20'),
 ('#effaff6b','#b5cddf35'),('#effaff45','#adc9da24'),('#fff5d963','#d4c19948'),('#fff3dc36','#9ebbc514'),
 ('#f0faff4a','#b7cdda24'),('#fffcf010','#ffecd30a'),('#fff5d8a1','#e3c7a448'),
 ('#e3f0ff30','#abc9dd1c'),('#ddecfa29','#abc6d619'),('#eef6ff24','#aac9d81c'),('#d3e0e738','#bfd7e21f'),
 ('#deefff87','#cfebff52'),('#fed49b85','#edc28c58'),('#d8e9f632','#b5ccda1f'),('#d8edfb26','#b6cfde19'),
 ('#e6f4ff2e','#c1d4db22'),('#ffe6c378','#ddbd8550'),('#f1fcff67','#ccdfed35'),('#fffffe75','#d0e4ea35'),
 ('#f0f7ff3d','#acc9db25'),('#fff4ddbe','#f6daa476'),('#eaf7ff3d','#afcdd425'),('#edf8ff4d','#adcdd827'),
 ('#d7f3ff34','#acc8db22'),('#e1f4fd26','#b1cddb20'),('#f6fbff33','#b1cddb18')
]:
 # Some of these colors also occur in the unthemed device styles.
 for i,v in enumerate(src):
  if a not in v:continue
  src[i]='\n'.join(s.replace(a,b) if s.lstrip().startswith(('.clear689','&','--rim689','@media(hover:hover){.clear689')) else s for s in v.split('\n'))
unique690('top:8px;height:1px;background:linear-gradient(90deg,#eafaff42,#f8ffffaf,#eafaff42)', 'top:0;height:1px;background:linear-gradient(90deg,#a7bacc3b,#c3d6e870,#a7bacc3b)')
unique690('.cash518>:is(svg,#money){transform:translateY(3px)}','.cash518:is(::before,::after){top:-2px}')
# Pseudo elements can't participate in :is(). Give the two lamps a common
# baseline at the old top edge of the cash block, not an offset below it.
unique690('.clear689 #hud #tr:is([data-lights631=police],[data-lights631=medical]) .cash518:is(::before,::after){top:-2px}', '''.clear689 #hud #tr .cash518:before,.clear689 #hud #tr .cash518:after{height:3px;top:-2px;border-radius:2px 2px 0 0;z-index:1}''')
unique690('#hud #tr:is([data-lights631=police],[data-lights631=medical]) .cash518:is(:before,:after){opacity:.95}', '#hud #tr:is([data-lights631=police],[data-lights631=medical]) .cash518:before,#hud #tr:is([data-lights631=police],[data-lights631=medical]) .cash518:after{opacity:.95}')
unique690('if(!G||!playing)return;checkLead672();','if(!G||!playing)return;sun703();checkLead672();')
unique690('function hud689(o){', '''// Use the sky simulation, including its seasonal sunrise/sunset. Only
// write CSS when a step of twilight actually changes. No lighting timers.
function tint703(){return cheats.day703?0:cheats.night703?1:easeBody((.092-solar85().height)/.193)}
function sun703(){
 if(!opt.glass689)return;
 const v=String(Math.round(tint703()*50)*.02),hud=$('hud');
 if(hud.style.getPropertyValue('--night703')!==v){hud.style.setProperty('--night703',v);$('touch').style.setProperty('--night703',v)}
}
function hud689(o){''')
unique690("style+action371(btn('View in game',peek", """style+select('HUD lighting · session',cheats.day703?'day':cheats.night703?'night':'auto',{auto:'Automatic · city sun',day:'Preview matte daylight',night:'Preview neon night'},v=>{delete cheats.day703;delete cheats.night703;if(v!=='auto')cheats[v+'703']=true;sun703();hudTimer=0;redraw(true)})+timeFact('Night intensity',Math.round(tint703()*100)+'%')+action371(btn('View in game',peek""")
unique690('heads up transparent translucent glass solid classic original purple controls','heads up transparent translucent lighting night neon day sun matte border glass solid classic original purple controls')
unique690('See the city through the menus and controls. Turn off to restore solid panels.', 'Soft glass in daylight, neon accents at night. Turn off for solid panels.')
edit(286,'</style>',part('twilight703.css')+'\n</style>')
