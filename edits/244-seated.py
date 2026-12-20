# A seat is a posture, not another clock. While watching, lend the actual
# station to the one running action. No second task or fake destination.
before(1889,part('seated244.js'))
edit(1889," if(p.q[0]?.idle198&&p.q[0].station===f)stand198();\n if(inFacility()||p.q.length||G.heat||p.ride)", """ const keep=seat244()?.station===place&&action!=='clean';
 if(p.q[0]?.idle198&&p.q[0].station===f&&!keep)stand198();
 if(keep&&action==='sit')return closeAll();
 if(inFacility()||p.q.length&&!keep||G.heat||p.ride)""")
edit(1889,"0,place,{seconds,parts,sleep,lounge198:action", "0,place,{seat244:keep,seconds,parts,sleep,lounge198:action")
edit(1889," if(q.kind==='tv')f=closestFixture", " if(q.seat244)f=q.seat244.station;else if(q.kind==='tv')f=closestFixture")
edit(1654,"function livedStep(kind,label,h,fee,f,data,finish){\n if(p.q.length||p.ride", """function livedStep(kind,label,h,fee,f,data,finish){
 const keep=(data.seat244||data.beacon&&!data.beacon.filming&&data.beacon.device!=='pc')&&seat244();
 if(p.q.length&&!keep||p.ride""")
edit(1654,' prepareStep(q,f,p);q.total=data.seconds', ''' if(keep){q.seat244=keep;if(data.beacon)q.kind='lounge198'}
 prepareStep(q,f,p);
 if(keep){p.q.shift();q.path=[];q.elapsed=1e-8}
 q.total=data.seconds''')
edit(1889,'edge=Math.min(q.elapsed,q.total-q.elapsed),ease=',"edge=q.seat244&&q.live?.lounge198!=='nap'?1:Math.min(q.elapsed,q.total-q.elapsed),ease=")
edit(891,"q.kind==='tv'&&(b?.air100?roomFurniture()[b.air100.index]===f:q.station===f||", "(q.kind==='tv'||b?.device==='tv')&&(b?.air100?roomFurniture()[b.air100.index]===f:b?.set244?b.set244===f:q.station===f||")
edit(1889,'if(q.done)q.done();else finishFurn(q,f)', 'if(q.done)q.done();else finishFurn(q,f);returnSeat244(q)')
edit(1648,' p.q.splice(i,1);return true',' const [stopped]=p.q.splice(i,1);if(!i)returnSeat244(stopped);return true')
edit(1580," if(!canTravel()||p.ride||p.q.length||G.heat||G.accident||p.ward||inFacility())return 'Finish your current activity and find a safe place on foot.';", """ if(!canTravel()||p.ride||p.q.length&&(!seat244()||where190(o)==='pc')||G.heat||G.accident||p.ward||inFacility())return 'Finish your current activity and find a safe place on foot.';
 if(o.device==='tv'&&seat244()&&!readySet244(o))return 'This screen is out of view. Pick a closer seat.';""")
edit(1580,' prepare191(take,o);', " if(o.device==='tv')take.set244=selectedTV244(o);\n prepare191(take,o);")
edit(1580,"!setWorks100(closestFixture(smart82))?", "!setWorks100(m.set244||closestFixture(smart82))?")
edit(1580,'if(!setWorks100(f)||ch!==o.channel||p.q.length)return;', 'if(!setWorks100(f)||ch!==o.channel||p.q.length&&(!seat244()||!visibleSet244(f)))return;')
edit(1580,'function stopScreen56(){\n settleTime56(p.q.shift());', '''function stopScreen56(){
 const stopped=p.q.shift();settleTime56(stopped);returnSeat244(stopped);''')
edit(1580,'function return191(m,k,auto=false){\n if(G.over||p.ward||G.heat||G.accident||p.q.length||ui.length)', 'function return191(m,k,auto=false){\n if(G.over||p.ward||G.heat||G.accident||p.q.length&&!seat244()||ui.length)')
# The VOD clock batches viewed time. Apply seat recovery once on real elapsed
# time only, never on scrubs or while paused. OTA already gives comfort.
edit(1654,'v.passed=target;advance(part,v.sleep?p:null);hudTimer=0','v.passed=target;advance(part,v.sleep?p:null);seatTime244(q,part);hudTimer=0')
edit(1580,'if(part>1e-7){q.live.passed=elapsed;advance(part)}','if(part>1e-7){q.live.passed=elapsed;advance(part);seatTime244(q,part)}')
# Both tapping a projected screen and using the HUD remote select that set.
edit(3119,'if(car()||!CAM)return;', 'if(car()||!CAM)return;if(seat244()&&hitTV244(x,y))return;')
edit(3122,"if(id>=0){show('object',{i:id});return}","if(id>=0){if(seat244()&&visibleSet244(fs[id]))openTV82(fs[id]);else show('object',{i:id});return}")
edit(3123,'walkTarget=target','{if(seat244())stand198();walkTarget=target}')
edit(1889," return [['e','Stand up',stand198]", " return [['y','TV remote',remote244],['u','Seat options',()=>show('seated244')],['e','Stand up',stand198]")
edit(1889,".join('')+(active&&!(q.live?.counter112", ".join('')+seatButtons244(q)+(active&&!(q.live?.counter112")
edit(1580,'<div class="content">${body}</div>`\n};\n// The same controls work with a keyboard remote', '<div class="content">${seatNote244(f)}${body}</div>`\n};\n// The same controls work with a keyboard remote')
# Serialize only the occupied seat, not closures, renderer state or a movie
# instance. Continue Watching already stores exact playback progress.
edit(1095,'savedAt:Date.now(),profile:main().f', 'savedAt:Date.now(),seat244:saveSeat244(),profile:main().f')
edit(1092,'if(raw.duty159)g.duty159=raw.duty159;return g;', 'if(raw.duty159)g.duty159=raw.duty159;if(raw.seat244)g.seat244=raw.seat244;return g;')
edit(1503,'restoreDuty159();updateHUD();', 'restoreDuty159();if(loaded&&G.seat244)restoreSeat244();updateHUD();')
edit(286,'</style>',part('seated244.css')+'\n</style>')