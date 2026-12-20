# Retain the option keys used by gameplay, keyboard capture and older saves.
# Only the game settings screen uses this navigation (not the device OS).
setlines(1536,1541,part('options180.js'))
after(593,"paths.reset180='M4 4v6h6 M4.6 9.6A8.4 8.4 0 1 1 4.25 15';")
edit(677,"const putSettings=()=>store.set('oop_settings_v7',JSON.stringify(opt));", "const putSettings=()=>{const ok=store.set('oop_settings_v7',JSON.stringify(opt));status180(ok);return ok};")
edit(677,"${opt.muted||!opt.volume?'<p class=\"gold\">Master sound is muted in General.</p>':''}",'')
edit(677,"${range('Voice volume',opt.voiceLevel132,0,1,.05,v=>{opt.voiceLevel132=+v;putSettings();Sound.refresh132()})}","<section>${setting180(['voiceLevel132','Voice volume','Relative to master volume.',0,1,.01,'%'])}</section>")
# Reuse the established bindings editor, including physical key overrides.
section(1542,' const header=`<div class="keys-top">',' const tabsHtml=tabs({Play:'," const header='';")
edit(1542,"v=>{o.group=v;redraw()}","v=>{o.group=v;o.pos180=0;redraw()}")
edit(1441,"if($('desktop83'))bindDesktop83(u,inner83);", "if(u.id==='settings')bind180(u.arg);if($('desktop83'))bindDesktop83(u,inner83);")
edit(286,'</style>',part('options180.css')+'\n</style>')
