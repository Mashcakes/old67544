# Atmospheric conditions change on the city clock. All daylight and storm
# weights are continuous, including the evening shot on the title screen.
before(1180,part('front72.js'))
after(1027,"g.front72=readFront72(raw.front72,g);")
edit(1188,"if(G.flags.weather)G.weather=pick(['Clear','Clear','Clear','Rain','Haze','Clouds']);else G.weather='Clear';",'advanceWeather72();')
edit(1267,'G.h+=dt;if(G.studio.calls.length)', 'G.h+=dt;if(G.h<24)advanceWeather72();if(G.studio.calls.length)')
edit(1475,'v=>{G.weather=v;cityReport();redraw(true)}','v=>{setFront72(v);cityReport();redraw(true)}')
edit(1650,'`<div class="stack">${newsHeadline43', '`<div class="stack">${forecastCard72()}${newsHeadline43')
edit(1650,'${G.bulletin.map(e=>',"${G.bulletin.filter(e=>!e.headline.includes(' skies · ')).map(e=>")
edit(1650,"function tempNow(){return Math.round(24+sin((G.h-9)*PI/12)*4.5+sin(G.day*.75)*2+(G.weather==='Rain'?-5:G.weather==='Haze'?3:0))}", 'function tempNow(){return temperature72(now(),G.weather)}')
edit(2261,'dark,nearD;', 'dark,nearD,wet72;')
after(2268,"""if(wet72>0.001 && pos.y<-.07 && pos.y>-.1 && abs(col.x-.255)<.014){
 float glint=pow(1.0-clamp(abs(d.y)/max(1.0,length(d)),0.0,1.0),4.0);
 base=mix(base,base*.62+fogColor*(glint*.23+.058),wet72);
}""")
edit(2276,"'nearD','lampPass'","'nearD','wet72','lampPass'")
after(2356,"gl.uniform1f(loc.wet72,G&&!p?.lot&&farPlane>125?wetSurface72:0);")
setlines(2719,2726,part('light72.js'))
line(2729,'let top=state.top||blend(\'#15132e\',\'#4384ad\',day);')
line(2820,'rainSheet72(g,state);')
section(3147,'function gradeSky(state){','function warmEdges(start){', '''function gradeSky(state){
 farPlane=glReady?Math.min(304,farPlane):109;
 const gold=state.sunset*(1-state.shower),evening=easeBody(portion(18+mod(G.h-18+12,24)-12,18.12,19.47));
 lit=blend(lit,[1.12,.847,.784],gold*.33*(1-evening));
 fog=blend(fog,'#ea7156',gold*.195*(1-evening));
}
''')
section(3147,'function skyBody(state){',' // Wind-blown gulls',part('sky72.js')+'\n')
edit(3147,"g.fillStyle=dusk?(j?'#6f344b5c':'#a4525b74'):cssRGB(blend(fog,top,.3+j*.13),.83);", "g.fillStyle=cssRGB(blend(blend(fog,top,.29+j*.169),j?'#64304d':'#ab5361',sunset*.46*(1-state.shower)),.67);")
edit(3147,'if(!rain&&hr>5.7&&hr<18.85){','g.globalAlpha=cl((1-state.shower)*day*2,0,1);if(hr>5.2&&hr<19.5){')
edit(3147,'if(!rain){\n  const a=-2.58', 'g.globalAlpha=1-state.shower*.91;if(g.globalAlpha>.1){\n  const a=-2.58')
edit(3147,'if(light&&state.sunset>.38&&!state.rain&&G.h<18.72){', 'if(light&&!light.lunar&&state.sunset>.31){g.globalAlpha=light.opacity*easeBody(portion(state.sunset,.31,.67));')
edit(3147,'g.fillStyle=sun;g.fillRect(0,0,W,H)', 'g.fillStyle=sun;g.fillRect(0,0,W,H);g.globalAlpha=1')
edit(1551,'<h2>Home garage</h2>', '<h2>Coastal weather</h2><p>Look in Palmera Daily for a 12-hour forecast. Sea mist, changing cloud cover and showers move in over time. Wet pavement takes a while to dry. Rain affects braking, driving assistants, outdoor activities and what you wear. Weather can be turned off in Simulation settings.</p><h2>Home garage</h2>')
edit(286,'</style>',part('forecast72.css')+'\n</style>')