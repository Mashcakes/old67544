# Keep the two system rows mounted and the needs renderer untouched. There
# is one place for a street: the projection, or the handset beside the map.
edit(516,'</span></button><div id="state443"', '</span></button><button id="pocket675" type="button" class="glass" data-key="p" aria-label="Phone"></button><div id="state443"')
after(2423,part('pocket675.js'))
line(3013,'standing675(r);')
edit(3034,"cue286();mapDraw($('radar'));hudTimer=.08", "cue286();mapDraw($('radar'));pocket675(c,l);hudTimer=.08")
section(2423,'// The line under the fuel gauge:', 'function line671(c,mode){', '// Only car information belongs beneath the fuel gauge.\n')
section(2423,' const html=roadBadge(c),note=html&&html!==lightAhead(c)?', '\n}\n// 670 ·', ''' const damage=c.hp<80;
 if(name&&(!damage||performance.now()%6000<3000))return `<span class="${easy&&!word?'easy645':''}"${easy?' title="Easy drive is on"':''}>${esc(name)}</span>`;
 return damage?`<span class="hurt671${c.hp<30?' low645':''}">Damage ${Math.round(100-c.hp)}%</span>`:'' ''')
# Preserve the projected footprint through a low-power interruption without
# keeping the canvas, title or turn information alive under the low battery UI.
edit(2200,'if(!glass&&canvas.project389!==state)mount389(canvas,state);', '''if(!glass){
   if(canvas.project389&&!state&&!phone361()&&c)canvas.lost675=c;
   if(state||phone361()||!c||c!==canvas.lost675)canvas.lost675=null;
   if(canvas.project389!==state)mount389(canvas,state);
   $('hud').classList.toggle('linked389',!!(state||canvas.lost675))
  }''')
edit(2105,"if(!on){$('radar-btn').setAttribute('aria-label','City map');", "if(!on){$('maneuver389').title='';paint147('maneuver389','');paint147('trip389','');$('radar-btn').setAttribute('aria-label','City map');")
edit(2105,"`<b>${arc?'Arc':'Maps'}</b><span>${cord672(u.data,c)?ic('bolt',12):ic('signal',12)} ${power}%</span>`", "`<b>${arc?'Arc':'Maps'}</b><span>${cord672(u.data,c)?'USB':'Wireless'}</span>`")
edit(2105,'py=h*(opt.mapNorthUp?.5:.676)', 'py=h*(opt.mapNorthUp?.5:glass?.676:.591)')
edit(2105,'b.translate(w-(glass?54:76),glass?65:85)', 'b.translate(w-(glass?54:76),glass?65:148)')
edit(286,'</style>',part('pocket675.css')+'\n</style>')
