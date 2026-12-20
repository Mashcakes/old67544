before(1889,part('lounge198.js'))
edit(1969,'${btn(actionDescription(f)', '${seatLink198(f)}${btn(actionDescription(f)')
edit(1969,"smart82.includes(f.k)||f.k==='desk'?'fill'", "smart82.includes(f.k)||f.k==='desk'||f.k==='sofa'?'fill'")
edit(1889,"if(['sofa','bed','bed2'].includes(f.k)&&periodToday(p))", "html+=breaks198(f);if(['sofa','bed','bed2'].includes(f.k)&&periodToday(p))")
edit(1889,'function stepLabel(q){', "function stepLabel(q){\n if(q.idle198&&q.elapsed)return q.elapsed<.56?'Taking a seat':'Sitting · '+spanLabel(Math.max(0,now()-q.sat198));")
edit(1889,"case 'sofa':case 'tv':case 'cinema':case 'heatPack':",part('poses198.js')+"\n case 'tv':case 'cinema':case 'heatPack':")
edit(1889,'if(m.kind===\'bench124\')projectProp124(m,f);', "if(m.kind==='rest'&&f.k==='sofa')throw198(m);\n else if(m.kind==='bench124')projectProp124(m,f);")
edit(1889,'function skipStep(){const q=p.q[0];',"function skipStep(){const q=p.q[0];if(q?.idle198)return stand198();")
edit(1889,'if(q.live)liveProgress(q,dt);if(p.q[0]!==q)return true;', '''if(q.idle198){
  q.sat198??=now();q.elapsed=Math.min(q.elapsed,39);q.elapsed=q.elapsed>=39?1:q.elapsed;
  if(p.q.length>1){stand198();return true}
  const h=cheats.clock?0:dt*cityRate63();if(h>0&&!G.heat&&!G.accident){advance(h);recover198(h,'sit',f)}return true
 }
 if(q.live?.lounge198)recover198(q.duration*Math.max(0,q.elapsed/q.total-(q.live.received198||0)),q.live.lounge198,f,q);
 if(q.live)liveProgress(q,dt);if(p.q[0]!==q)return true;''')
edit(1889,"(q.live?.series?'Simulate':'Finish now')", "(q.idle198?'Stand up':q.live?.series?'Simulate':'Finish now')")
edit(1889,".style.width=(q.elapsed/q.total*100)", ".style.width=(q.idle198?0:q.elapsed/q.total*100)")
edit(1889,"q.elapsed<.56?'Taking a seat':'Sitting · '+spanLabel(Math.max(0,now()-q.sat198))", "q.elapsed<.56?'Taking a seat':'Sitting · '+spanLabel(Math.max(0,now()-(q.sat198??now())))")
edit(2993,"if(liveQuestion())return responseActionsLive();", "if(p.q[0]?.idle198)return loungePrompts198();if(liveQuestion())return responseActionsLive();")
edit(1901,'prepareStep(q,f,p);startStep(q,auto)',"prepareStep(q,f,p);if(q.k==='sofa'&&option==='use')q.total=12.8;startStep(q,auto)")
edit(2743,'const pos=m||p,at=focus&&furnPos(q.station),yaw=', '''if(m?.kind==='rest'&&m.f?.k==='sofa'&&m.sit>.85){
  const loc=fixturePoint(m.f,-.69,.157);eyes108({...loc,y:.853},camYaw,cl(camPitch-.71,-1.26,.41),1.43,m);return
 }
 const pos=m||p,at=focus&&furnPos(q.station),yaw=''')
edit(2649,"  for(const s of [-1,1]){\n   tapered(s*w*.207", "  const lying=p.q[0]?.station===f&&p.q[0].kind==='sofa'&&p.q[0].elapsed>.4;\n  for(const s of [-1,1]){\n   tapered(s*w*.207")
edit(2649,'   tapered(s*w*.337,.529,-.097', '   if(!lying)tapered(s*w*.337,.529,-.097')
edit(286,'</style>', '''.seat198{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.seat198 button.btn{padding:11px 7px;text-align:left;justify-content:flex-start;font-size:13px;white-space:normal;min-height:45px}.seat198 svg{flex:none}#panel .seat198 small{color:#b1bfd1;display:block;margin-top:4px;font-size:11px}.seat198>button:only-child{grid-column:1/-1}
</style>''')
