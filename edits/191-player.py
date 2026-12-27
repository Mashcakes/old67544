# VOD only. An air slot and a Founders performance have different clocks,
# input bindings and billing. Neither ever enters this player.
edit(1580,'function startFilm43(o,f){',part('player191.js')+'\nfunction startFilm43(o,f){')
edit(1580,'pos=w.progress[f.key]||0,start=', 'pos=o.again190?0:w.progress[f.key]||0,start=')
edit(1580," const seat=o.device==='tv'?closestFixture(['sofa'])", " prepare191(take,o);\n const seat=o.device==='tv'?closestFixture(['sofa'])")
edit(1580,'seconds:Math.max(4,(f.lines?f.beats69*5.15:f.series?31:35)*(1-start))', 'seconds:Math.max(.15,take.seconds191*(1-start))')
edit(1580,'changeNeed({fun:(f.series?16:25)*(1-start)});stress(-5*(1-start));', 'changeNeed({fun:(f.series?16:25)*take.view191});stress(-5*take.view191);')
edit(1580,"if(!G.over&&!p.ward&&!G.heat){show('program43',{key:next69(f),device:take.device})}", 'return191(take,next69(f),!take.finish191)')
edit(1580,'if(!m.listed){delete w.progress[m.key];m.listed=true}', '''if(!m.listed){delete w.progress[m.key];if(!m.start)delete w.endings[m.key];m.listed=true}
 m.view191=cl(m.view191+(1-m.start)*Math.max(0,t-m.burn),0,1);''')
edit(1580,"if(m.device==='phone'&&t>m.burn){useCharge(handUnit(),(t-m.burn)*2*(1-m.start));m.burn=t}", "if(m.device==='phone'&&t>m.burn)useCharge(handUnit(),(t-m.burn)*2*(1-m.start));m.burn=t;\n if(interrupt191(m))return;")
edit(1580,"if(m.air100)return remote100(m,k);", "if(m.air100)return remote100(m,k);\n if(!m.filming)return streamKey191(m,k);")
section(1580," if(k==='x'){\n  if(m.filming)leaveSet56(m);",'function cue43(m,', ''' if(k==='x'){leaveSet56(m);return true}
 if(k===' '){if(!p.q[0].elapsed)p.q[0].elapsed=.00001;skipStep();return true}
 if(k==='v'||k==='c')m.angle=!m.angle;
 if(m.waiting&&(k==='e'||k==='r'))direct56(m,k==='r'?1:0);
 hudTimer=0;return true
}''')
edit(1580,'if(m.air100)return airHUD100(el,m);', 'if(m.air100)return airHUD100(el,m);\n if(!m.filming)return player191(el,m);')
edit(1580,'if(!m){el.hidden=true;el.last=', "if(!m){if(el.classList.contains('vod191'))el.replaceChildren();el.hidden=true;el.last=")
edit(1580," body+=hero190(o,f,'Beacon original',null,false,true);", " if(o.up191)body+=upNext191(o,f);\n body+=hero190(o,f,'Beacon original',null,false,true);")
edit(1580,' if(o.atTop){o.atTop=false;', " if(o.up191&&$('up191'))countdown191(u);\n if(o.atTop){o.atTop=false;")
edit(1580,'atTop:true,offsets:null,up190:null','atTop:true,offsets:null,up191:null')
edit(1580,"${toggle190('Movie voices'", "${toggle190('Original score','music',viewer.score189,on=>viewer.score189=on,'Background music for on-demand titles.')}${toggle190('Movie voices'")
edit(1580," return handUnit().data.charge<3?'Charge your phone first.':''", " return handUnit().data.found121>now()?'Recover your phone first.':handUnit().data.charge<3?'Charge your phone first.':''")
edit(1889,'const prev=q.elapsed;q.elapsed=Math.min(q.total,q.elapsed+dt);', 'const prev=q.elapsed;q.elapsed=Math.min(q.total,q.elapsed+dt*(q.live?.beacon?.speed191||1));')
edit(2958,'if(!G||G.over)return;', 'if(!G||G.over||held191())return;')
edit(3162,'&&!document.hidden);','&&!document.hidden&&!held191());')
edit(1542,' const id=physicalInputs.get(k);if(!id)return;', ''' const id=physicalInputs.get(k);if(!id)return;
 if(id===' '&&stream191()){
  e.preventDefault();if(!e.repeat)streamKey191(stream191(),'pause191');return
 }''')
edit(1551,'Each city has its own lineup.', '''Each city has its own lineup. Open Beacon TV from a phone, computer or smart TV. Use Episodes for the full season list. My List, likes and Continue watching follow your selected viewer across devices. Profiles & playback also controls the next-episode countdown. During streaming, tap for the controls, use Space to pause, the left and right arrows to replay or advance a line, or drag the timeline. Finish simulates the remaining city time. Leaving saves your place.''')
edit(286,'</style>',part('player191.css')+'\n</style>')
