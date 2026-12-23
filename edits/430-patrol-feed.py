# The ordinary menu stays clear. The optional spectator shows the followed
# unit's current radio status, filtered through the speech-bubbles setting.
before(3147,part('feed430.js'))
edit(286,'#return-city,#grain,#fixture63,#guide196)', '#return-city,#grain,#fixture63,#guide196,#radio430)')
edit(286,'</style>',part('feed430.css')+'\n</style>')
edit(508,'<div id="fixture63" hidden></div>', '''<div id="fixture63" hidden></div>
<div id="radio430" role="status" aria-atomic="true" hidden>
 <svg aria-hidden="true" viewBox="0 0 26 28" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M13 2C10 5 7 5 3 5v9c0 6 5 9 10 12 5-3 10-6 10-12V5C19 5 16 5 13 2Z"/><path d="M8 13.5v1m3.3-4v7m3.4-9v10m3.3-6.5v3"/></svg>
 <div><div><b id="unit430"></b><span id="area430"></span></div><strong id="note430"></strong></div>
</div>''')
edit(3147,'  drawWorld();const fade=sport196(reel.shot)', '  drawWorld();radio430();const fade=sport196(reel.shot)')
edit(3147,'resetOrbit();reel.free=active;reel.time=0;', 'resetOrbit();reel.free=active;reel.since430=worldTime;reel.time=0;')
edit(3147,' reel.follow=v;reel.trail=coords(v);', ' reel.focus430=null;reel.since430=worldTime;reel.follow=v;reel.trail=coords(v);')
edit(3147,"stop=v&&(v.detail416||v.booking||streetStops.find", "stop=v&&(v.detail416||v.booking||returning384.get(v)?.road428||streetStops.find")
edit(3147,'if(!v||v.removed||!reel.trail||!stop&&!onBeat(v))return followPatrol();', '''if(!v||v.removed||!reel.trail||!stop&&(!onBeat(v)||activeUnit416())||v.booking&&disabled425(v)&&activeUnit416()!==v)return followPatrol();''')
edit(3147,'ad(reel.bearing,stop?.driver?.a??v.a??0)', 'ad(reel.bearing,v.detail416?v.a:stop?.driver?.a??v.a??0)')
edit(3147,' for(const t of tripsToStation.values())if(!t.c.removed&&t.c.booking===t.d.id)return t.c', ''' for(const s of G.responses416.values())if(s.guard426&&!s.guard426.c.removed)return s.guard426.c;
 for(const t of tripsToStation.values())if(!t.c.removed&&t.c.booking===t.d.id)return t.c;
 for(const [c,o] of returning384)if(o.road428&&!c.removed&&!c.stolen)return c''')
section(3147,'  const v=watchPatrol(),stop=streetStops.find', ' }else if(id===2)couple(', '''  const v=watchPatrol(),stop=streetStops.find(s=>s.unit===v||s.driver===v);
  const focus=focus430(v,stop);
  look(focus,reel.bearing+(stop?-1.01:-.38),1.19,stop?.31:.39,(stop?10.7:13.6-(reel.free?focus.close:0)*2.1)*(mobile?1.37:1),1.84,mobile?.5:.674)''')
edit(3147,"if(officer)say(officer,2.35,s.check>0?e.status:'Please give us room.',", "if(officer&&!officer.in428)say(officer,2.35,line430(s),")
edit(3147,'if(x<8||x+w>W-8||y<56||y>H-75||used.some', 'if(x<8||x+w>W-8||y<(reel.free?W<866&&!(H<=470&&W>=684)?(W<=375?158:142):100:innerHeight>=innerWidth?108:78)||y>H-75||used.some')
edit(3147,"if(!seen||!e.actorKey)return clear416(s,'Statements taken · evidence insufficient');", "if(!seen||!e.actorKey){o.receipt423='No citation at this time.';o.until423=worldTime+3;return clear416(s,'Statements taken · evidence insufficient')}")