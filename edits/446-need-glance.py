# Explain the icons, especially the two opposite-direction scales. These
# are descriptions of current values, never a second set of motives.
before(3011,part('glance446.js'))
edit(516,'<span id="fold443"', '<span id="glance446" aria-hidden="true" hidden><strong></strong><span></span></span><span id="fold443"')
edit(3011,' return {el,k,name,number:el.querySelector', ' const gauge={el,k,name,number:el.querySelector')
edit(3011,"fill:el.querySelector('i')}\n}","fill:el.querySelector('i')};watch446(gauge);return gauge\n}")
edit(3011," label147('sense443',caption)"," label147('sense443',caption);\n if(changed||glance446?.el.hidden)clear446();else if(glance446)explain446(glance446)")
edit(3011,"g.el.title=g.name+' · '+n+'%'+state+hint;",'')
edit(3011," opt.compact443=!opt.compact443;", " clear446();opt.compact443=!opt.compact443;")
edit(1536,'Tap Needs on the HUD to switch while playing.', 'Tap Needs to switch while playing. Hover over or tap a meter to see how you feel.')
edit(1677,"jump=jumpV=0;closeAll();banner(p.f.name", "jump=jumpV=0;closeAll();readGauges443();banner(p.f.name")
edit(1491,'function goTitle(restored181=false){','function goTitle(restored181=false){\nclear446();if(gauges443)gauges443.person=null;')
edit(286,'</style>',part('glance446.css')+'\n</style>')