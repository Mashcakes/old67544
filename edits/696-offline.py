# Unavailable is a statement about access, not a remote locator. Mask the
# handset tracks only, never the needs it shares a grid with.
span695('function powerState673(){','function portRow673(u){', '''function powerState673(){return phone361()?'':'Not available'}
function radarPower673(canvas){
 const reason=powerState673();
 if((canvas.power673||'')!==reason){
  canvas.power673=reason;$('radar-wrap').classList.toggle('asleep673',!!reason);
  if(reason)canvas.getContext('2d').clearRect(0,0,canvas.width,canvas.height);
  else radar139.next=0
 }
 return !!reason
}
''')
span695(" const b=$('pocket675'),radar=$('radar'),mode=radar.power673;",'  const u=handUnit(),a=u.data,power=Math.floor(a.charge)', ''' const b=$('pocket675'),radar=$('radar');let body,title;
 if(radar.power673){if(b.title){b.title='';b.removeAttribute('aria-label');paint147('pocket675','')}return}
 {
''')
unique690("return saved&&u.data.found121>=AWAY651?'Phone left behind · '+where651(saved.key)+'.':''", "return saved&&u.data.found121>=AWAY651?'Not available':''")
unique690("group371('Left behind',esc(where651(left.key))", "group371('Stored phone',esc(where651(left.key))")
unique690("Phone left behind. ${esc(where651(lost.key))}.", "Phone · Not available")
unique690("return panel('Phone','Not with you',`<div class=\"note\">You left your phone behind. ${esc(where651(l.key))}. Calls and messages wait on it until you pick it up.</div>","return panel('Phone','Not available',`<div class=\"quiet696\">${ic('phone',34)}</div>")
unique690("return panel('Loan handset','Lost & found',`<div class=\"note\">Your original phone is due back by ${dayStamp(a.found121)}. Your camera roll and installed apps will return with it.</div>","return panel('Phone','Not available',`<div class=\"quiet696\">${ic('phone',34)}</div>")
unique690("!d||d.found121>now()?'Phone unavailable':source397(handUnit())?'Charging · Phone off':'Phone off · Charging options'", "'Not available'")
unique690('No handset with you. Check your devices or visit Lost & Found.','Not available')
unique690("return handUnit().data.found121>now()?'Recover your phone first.':handUnit().data.charge<3?'Charge your phone first.':''", "return !phone361()?'Not available':handUnit().data.charge<3?'Charge your phone first.':''")
unique690("return awayText686(handUnit())||'Your phone is at Lost & Found.';","return 'Not available';")
edit(286,'</style>', '''#hud #radar-wrap.asleep673 :is(#radar-btn,#pocket675,#maneuver389){visibility:hidden!important;pointer-events:none!important}
.quiet696{display:grid;place-items:center;padding:28px;color:#d9e6ee;opacity:.8}
</style>''')
