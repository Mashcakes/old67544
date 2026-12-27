# An ambulance request reserves the caller for treatment, not the floor.
# Keep the actual lot, chair, stance and health until clinical handoff.
before(2423,part('mobile556.js'))
edit(2423,'bay:point(x.bay),dock:point(x.dock),',"bay:point(x.bay),dock:point(x.dock),mobile556:x.mobile556===true,seat556:text(x.seat556,'',88),yard556:readYard556(x.yard556),exit556:!!x.exit556,")
edit(2423,' const c=Object.assign(makeCar(nextCarId(),11,0,0,0,\'#f1eee6\')', ''' const mobile=here&&(resume?q.mobile556:!a.down&&!a.dead&&!a.ride&&a.hp>0&&!held339()&&!rising512(p));
 const staying=mobile&&!q.phase,seat=staying&&seat244(),bench=staying&&player552();
 if(!resume&&mobile){q.mobile556=true;q.yard556=coords(q);q.seat556=bench?.seat.key||''}
 const c=Object.assign(makeCar(nextCarId(),11,0,0,0,'#f1eee6')''')
edit(2423,"if(!resume){closeActivity();clearHeat();G.civic.excused=G.day;banner('Mercy EMS'", "if(!resume){closeActivity(staying);clearHeat();G.civic.excused=G.day;banner('Mercy EMS'")
edit(2423,"  pauseCitizen(a,'care');Object.assign(a,{...coords(q),down:true,lot:'',where:'clinic',ward:knownActor(a),flavor:'Waiting for paramedics',hp:Math.max(1,a.hp||1)});", """  pauseCitizen(a,'care');Object.assign(a,{...staying?{}:coords(q),down:!mobile,lot:staying?a.lot:'',where:staying?a.where:'clinic',ward:knownActor(a),flavor:'Waiting for paramedics',hp:Math.max(1,a.hp||1)});
  if(staying){
   if(seat)p.q.push(seat);
   else if(!p.lot){Object.assign(q,coords(p));const s=anchors552.get(q.seat556);if(s&&dist(s.front,p)<1.74&&(!s.claim||s.claim===p))rest556(s,1);else q.seat556=''}
  }""")
edit(1889,'p.ride||p.q.length||inFacility()||G.heat||G.accident||!chairs198.includes(v.k)','p.ride||p.q.length||inFacility()&&!waiting556()||G.heat||G.accident||!chairs198.includes(v.k)')
edit(1475,'if(p.q.length!==1||p.lot||p.ride||G.heat||G.accident||p.ward||p.armed', 'if(p.q.length!==1||p.lot||p.ride||G.heat||G.accident||p.ward&&!waiting556()||p.armed')
edit(2423,'a.flavor=stages201[q.phase];const where=patient201(v);', 'a.flavor=stages201[q.phase];if(!q.phase&&q.mobile556&&a===p)return;const where=patient201(v);')
edit(2423,' const {q,c,r,a,key}=v;transition316(v);', ''' const {q,c,r,a,key}=v;
 if(!q.phase&&a===p&&q.mobile556){
  if(p.lot&&!a.dead){q.exit556=true;return}
  rise556(v);Object.assign(q,coords(p));runAnim=0;resetKeys()
 }
 transition316(v);''')
edit(2423,'if(wardClock202(dt)||insideAction(dt))return;if(!tripsToStation', 'if(wardClock202(dt)||insideAction(dt))return;if(waiting556())move556(myCall201(),dt);else if(!tripsToStation')
edit(2744,'if(!watching&&myCall201())return rescueCamera201(myCall201());','if(!watching&&myCall201()&&!waiting556())return rescueCamera201(myCall201());')
edit(2795,'(!p.ward||walking202())&&!riderMesh555()', '(!p.ward||walking202()||waiting556())&&!riderMesh555()')
edit(2423,'  cot316(f,b,h+.401*slide,raised,t,slide>.2,q.phase<1);', '''  if(!q.phase&&q.mobile556&&a===p)continue;
  if(q.mobile556&&q.phase===1&&raised<.998)transfer556(f,b,h,t,raised);
  else cot316(f,b,h+.401*slide,raised,t,slide>.2,q.phase<1);''')
edit(2423,'function prompt201(v){return [[', 'function prompt201(v){return [...actions556(v),[')
edit(2993,'if(p.q[0]?.idle198)return loungePrompts198();', 'if(waiting556())return prompt201(myCall201());if(p.q[0]?.idle198)return loungePrompts198();')
edit(2423,'+crewCard316(v)+patient319(v)', '+crewCard316(v)+options556(v)+patient319(v)')
edit(2423,"return stages201[q.phase]+' · '+subtitle", "return !q.phase&&q.mobile556&&q.exit556&&p.lot?'Meet the crew · Walking to the exit':stages201[q.phase]+' · '+subtitle")
edit(3033,"['r',myCall201()?'View':'Action']", "['r',myCall201()?'View':'Action'],...(waiting556()?actions556(myCall201()).map(a=>[a[0],a[1]]):[])")
