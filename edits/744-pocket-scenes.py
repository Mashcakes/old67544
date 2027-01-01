# The street interaction and the bag are views of the same citizen's goods.
# Looking in pockets must not drain the purse or conjure replacement objects.
before(2423,part('pockets744.js'))
edit(286,'</style>',part('pockets744.css')+'\n</style>')
unique690("return !!citizen(a)&&cashOn(k)>0&&!(recordOf(a).grace>now())", "return !!citizen(a)&&!(recordOf(a).grace>now())&&!busy662(a)")
unique690("const busy=G.cool['pick52_'+p.id]>now();", "const busy=G.cool['pick52_'+p.id]>now();if(o.pockets744)return pocketView744(a,o,busy);")
unique690("()=>nearAction52(o.key,false),busy)", "()=>{o.pockets744=true;redraw()},busy)")
unique690('function nearAction52(key,share){', "function nearAction52(key,share,pick744='wallet',score744=0){")
unique690("a.pause=worldTime+4.13;a.motion=0;p.a=angle(p,a);", "const chance744=estimate744(a,pick744,score744);a.pause=worldTime+4.13;a.motion=0;p.a=angle(p,a);")
unique690('const success=Math.random()<lift662(a).v,took662=success?wallet662(a):null,value=took662?Math.max(1,took662.cash):0;', '''if(pick744!=='wallet'||score744)return finish744(a,key,pick744,chance744,score744);
  const success=Math.random()<lift662(a).v,took662=success?wallet662(a):null,value=took662?Math.max(1,took662.cash):0;''')
unique690("'aidDay','well','lastWork'", "'aidDay','well','lastWork','bare662','lost744','searched744'")
unique690('a=>a!==p&&a.down&&!a.unit&&!a.gone&&!a.inCare', 'a=>a!==p&&a.down&&!minor662(a)&&!a.unit&&!a.gone&&!a.inCare')
span695('function body662(a){','function robbed662(m){', '''function body662(a){return viewBody744(a)}
''')
unique690("if(!a||a.searched662)return;a.searched662=true;", "if(!a||a.searched662||recordOf(a)?.searched744>now())return;a.searched662=true;citizen(a).searched744=now()+.5;")
unique690("if(a.box&&m?.private)robbed662(m);q.at=me652(t==='bag'?'bag':dest)", "if(a.box&&m?.private){if(q.view744&&!takeView744(q,m))return no('No longer in reach.');robbed662(m)}q.at=me652(t==='bag'?'bag':dest)")
unique690('const sub652=o=>o.t===\'car\'?', "const sub652=o=>o.view744&&o.t==='wallet'?'Contents unknown · taking this is theft':o.t==='car'?")
unique690('function due663(){for(const v of after663.splice(0))', 'function due663(){expireViews744();for(const v of after663.splice(0))')
# A different visual vocabulary for a mechanical game vs. a memory circuit.
unique690('signal.title730=name;', "signal.title730=name;signal.arc744=level>=0&&level<2&&kind!=='echo';")
unique690("control=btn('Tap on the beat',()=>pulse700(o),'primary grow',false,'bolt')", "if(o.signal?.arc744)body=arc744(o,target,width);\n  control=btn(o.signal?.arc744?'Match the arc':'Tap on the beat',()=>pulse700(o),'primary grow',false,'bolt')")
unique690("mark.style.left=100*position700(o)+'%';requestAnimationFrame(loop)", "if(o.signal?.arc744)mark.style.transform='rotate('+(position700(o)*270-135)+'deg)';else mark.style.left=100*position700(o)+'%';requestAnimationFrame(loop)")
unique690("o.note||'Match the pattern'", "o.note||(o.signal?.arc744?'Watch the pointer':'Match the pattern')")
unique690("return group371('Entry challenges',l.n+", "return debug744(quick)+group371('Entry challenges',l.n+")
