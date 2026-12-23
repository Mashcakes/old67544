# One listening position. No synthesis until the existing gesture unlocks
# Sound. Keep the monitor, TV mix, device outputs and speech bus separate.
before(678,part('powertrain439.js'))
edit(674,'steps221:.76,city221:.7,ui221:.65,','steps221:.76,city221:.7,vehicle439:.78,ui221:.65,')
for slot439 in (676,1536):
    edit(slot439,"'steps221','city221','ui221'", "'steps221','city221','vehicle439','ui221'")
edit(1536,"['city221',0,1],['ui221',0,1]", "['city221',0,1],['vehicle439',0,1],['ui221',0,1]")
edit(1536,"['city221','City & rooms'", "['vehicle439','Vehicles & roads','Your engine, tires, cabin and impacts.',0,1,.01,'%'],['city221','City & rooms'")
edit(679,'ctx,master,engine,eg,siren,sg,station','ctx,master,siren,sg,station')
line(686,'')
edit(685,'master=ctx.createGain();master.connect', 'master=ctx.createGain();master.gain.value=opt.muted?0:opt.volume;master.connect')
edit(690,'opt.muted?0:opt.volume','opt.muted||document.hidden?0:opt.volume')
after(690,"document.addEventListener('visibilitychange',volume);")
edit(700,'function brush221(freq,gain,span,pan=0,delay=0,pitch=0,q=.82){', 'function brush221(freq,gain,span,pan=0,delay=0,pitch=0,q=.82,bus=null){')
edit(700,'stereo.connect(out)}else env.connect(out);','stereo.connect(bus||out)}else env.connect(bus||out);')
section(719,'function motor80(c,t,active){','function switchSource(c){',part('motors439.js')+'\n')
edit(716,'motor80(c,T,active);','motor439(c,T,active);')
edit(719,'reset(){reset221();','reset(){release439();reset221();')
edit(2105,' const chassis=chassis44(c,lr,v,fw);',' listenPedal439(c,fw,d);\n const chassis=chassis44(c,lr,v,fw);')
# Visual and acoustic cycles agree on the actual wiper controls.
edit(2105,"cycle=mod(t,w==='slow'?3.6:w==='fast'?.92:1.64)","cycle=blade439(w,t)")