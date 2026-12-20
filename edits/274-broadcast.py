# A listener is still on camera. Compute both marks from the playhead and
# keep their face transforms independent of the current voice envelope.
edit(1580,'function renderDesk100(m){',part('desk274.js')+'\nfunction renderDesk100(m){')
edit(1580,'weather=c.beat===4||c.beat===5','weather=c.beat===4')
edit(1580,'const focus=cl(m.at*8-c.beat,0,1),lean=.032*sin(time*.6),target=close*(c.i?1:-1)*easeBody(focus/.18)*easeBody((1-focus)/.18);', '''const focus=cl(beat192(m)-c.beat,0,1),marks=deskMarks274(m,c,focus,time);
 const target=close*(c.i?1:-1)*easeBody(focus/.18)*easeBody((1-focus)/.18);''')
edit(1580,'camera({x:.27*target+.2*slide,y:1.32+.04*close,z:-.1},-.092+.083*slide+.049*sin(time*.31),.057,Math.max(3.95-close*.69,3.82*H/W),1.98);', '''const shift=calm95.matches?0:.111*target+.053*slide;
 camera({x:shift,y:1.375+.054*close+(H<480?.078:0),z:-.1},-.037+.044*slide+.021*sin(time*.31),.057,Math.max(3.97-close*.58,2.74*H/W),1.98);''')
edit(1580,'if(weather){const wet=G.weather===\'Rain\';oval(0,2.46,-2.43,.225,.225,.041,wet?\'#bbcbdc\':\'#ffcb59\',14,.96);if(G.weather!==\'Clear\')for(let i=-1;i<2;i++)oval(i*.17-.089+lean,2.34-.043*abs(i),-2.36,.2,.133,.047,\'#dae5ec\',9,.71)}', 'if(weather)weather274(m,time);')
edit(1580,"weather?String(G.modern.miles===false?tempNow():Math.round(tempNow()*1.8+32)):c.datum.toUpperCase()", "weather?c.datum.replace('°',''):c.datum.toUpperCase()")
section(1580,' }else if(c.beat>0&&c.beat<4){graphic111(c,time)}', ' performCast56(m,c,marks);tr();', ''' }else if(c.beat===5)fieldCard274(c,time);
 else if(c.beat>0&&c.beat<4){graphic111(c,time)}
 else{facadeType(0,2.58,-2.454,'PALM',1.834,.44,'#fbfaff',1);facadeType(0,2.05,-2.451,'NEWS',2.32,.382,'#c8f6ff',1);box(0,1.54,-2.443,2.29,.069,.03,'#ff604c',.94)}''')
edit(1580,'const sky=solar85(),day=G.h<sky.set;\n  rows[beat]=beat===6?', '''const sky=solar85(),day=G.h>=sky.rise&&G.h<sky.set;
  if(beat===4)m.weather274={wet:G.weather==='Rain',cloud:G.weather!=='Clear',day};
  rows[beat]=beat===6?''')
edit(1580,"usClock44(day?sky.set:solar85(now()+24).rise)","usClock44(day?sky.set:G.h<sky.rise?sky.rise:solar85(now()+24).rise)")
edit(1580,'const mouth=i===c.i&&m.clock192?', 'const mouth=i!==c.i?0:m.news100?cl(power*(.5+.29*sin(m.at*918)+.2*cos(m.at*1420)),0,1):m.clock192?')
edit(1580,"emotion:m.clock192&&i!==c.i?", "emotion:(m.news100||m.clock192)&&i!==c.i?")
edit(1580,'<div class="crawl171"><b>${esc(m.actors[c.i].name)}</b>', '<div class="crawl171">${m.actors.map((actor,i)=>`<b class="${c.i===i?\'mic274\':\'partner274\'}">${esc(actor.name)}</b>`).join(\'\')}')
edit(286,'</style>', '''.crawl171 .partner274{background:#193d66;color:#cfe2f7}.crawl171 .mic274{background:#2466a9}.crawl171 .mic274:before{content:'';display:inline-block;width:6px;height:6px;vertical-align:1px;background:#ff8369;border-radius:50%;margin-right:6px}.crawl171 span:before{display:none}@media(max-width:440px){.crawl171 b{font-size:9px;letter-spacing:.02em;padding-inline:6px}}@media(max-height:480px){.desk100 .crawl171{display:flex;font-size:9px}.desk100 .crawl171 b{padding-block:3px}}
</style>''')
