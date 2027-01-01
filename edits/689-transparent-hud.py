# A single opt-in class at the end of the HUD cascade. Turn it off in
# Play & HUD for the unmodified previous surface. The choice belongs to
# browser settings / settings profiles, never a save or a handset theme.
swap654('tips:true,compact443:false,mini463:true,','tips:true,glass689:true,compact443:false,mini463:true,')
edit(677,"const putSettings=()=>{const ok=store.set('oop_settings_v7'", """function skin689(){document.documentElement.classList.toggle('clear689',opt.glass689!==false)}
skin689();
const putSettings=()=>{skin689();const ok=store.set('oop_settings_v7'""")
edit(1536,"['On-screen information',['mini463'", "['On-screen information',['glass689','Translucent HUD','See the city through the controls. Turn off to restore the original solid panels.'],['mini463'")
edit(1475," world:['World'", " hud689:['HUD & alerts','eye','Screen style & live readouts','heads up transparent translucent glass solid classic original purple controls visibility display score free life notices notifications minimap clock alerts phone battery',hud689],\n world:['World'")
before(1475,part('hud689.js'))
# The canvas name tags share the same switch. Preserve the original ink,
# bounds and accent when disabled, and never restyle the title cameras.
swap654("g.fillStyle='#1f1927ee';g.beginPath();if(g.roundRect)", "const clear689=!!(opt.glass689&&playing&&!watching);g.fillStyle=clear689?(fn?'#0a15246b':'#08121e40'):'#1f1927ee';g.beginPath();if(g.roundRect)")
swap654("g.fillStyle='#fff4e1';g.fillText(label,x,y+12);", "g.fillStyle='#fff4e1';if(clear689)edge689(g,label,x,y+12);g.fillText(label,x,y+12);")
swap654("g.font='650 11px City,Arial,sans-serif';g.fillText(sub,x,y+27)","g.font='650 11px City,Arial,sans-serif';if(clear689)edge689(g,sub,x,y+27);g.fillText(sub,x,y+27)")
edit(286,'</style>',part('hud689.css')+'\n</style>')
