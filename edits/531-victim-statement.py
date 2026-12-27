# The responder is still at the scene, not a second officer or a stop of
# the reporting party. A short optional interview never changes the charge.
before(2432,part('statement531.js'))
edit(1293,'defended530:!!e.defended530,apart530:', 'defended530:!!e.defended530,statement531:!!e.statement531,apart530:')
edit(2432," if(caught&&e?.witnessed){toast(e.status,", " if(caught&&e?.physical530)offer531(e);\n if(caught&&e?.witnessed&&!interview531){toast(e.status,")
edit(2432,"s.runTo=freeFoot(localPoint({...a,a:phi},0,23));", "s.runTo=freeFoot(localPoint({...a,a:phi},0,s.event?.defended530?3.1:23));")
edit(2432," if(dist(a,o)<1.67&&footSegment(o,a,'',.2)){", " if(dist(a,o)<1.67&&footSegment(o,a,'',.2)&&clear530(o,a)){")
edit(2432," if(s.stage==='settled'){if(s.age>s.stopTime+2.88)finishScene(true);return}", """ if(s.stage==='settled'){
  if(dist(a,o)>2.15||!footSegment(o,a,'',.2)||!clear530(o,a)){s.stage='run';o.order=0;return}
  if(s.age>s.stopTime+2.88)finishScene(!e.physical530||e.statements.some(w=>filed510(w)&&(w.person||w.unit||w.outfit)));
  return
 }""")
edit(2432," scene=null;localUnit=responseWalker=null;streetClock=0;", " scene=interview531=null;localUnit=responseWalker=null;streetClock=0;")
edit(2423,"  if(t.approach384&&embark384(t,a,dt))continue;", "  if(interview531?.t===t&&wait531(t))continue;\n  if(t.approach384&&embark384(t,a,dt))continue;")
edit(2412,"o.down?'down':o.board384?'reach':''", "o.down?'down':o===interview531?.o?'talk':o.board384?'reach':''")
edit(1654," if(deciding()){renderDecision();return}", " if(deciding()){renderDecision();return}\n if(interview531&&present531())return;")
edit(2993,"if(deciding())return choices112(scene);if(witnessPrompt())", "if(deciding())return choices112(scene);if(interview531&&canHear531(interview531))return answers531(interview531);if(witnessPrompt())")
edit(1576," if(!e||e.resolved||e.target!==p.id||e.playerReport||now()>e.at+24||e.player)return;", " if(later531(e))return file531(e,false);\n if(!e||e.resolved||e.target!==p.id||e.playerReport||now()>e.at+24||e.player)return;")
edit(1576,"<br>${esc(e.status)}</p>${!e.playerReport&&!e.resolved&&!e.returned&&now()<=e.at+24?btn(", "<br>${esc(e.status)}${e.physical530?'<br>Victim'+(e.defended530?' · Defended yourself':'')+(e.statement531?' · Statement filed':''):''}</p>${later531(e)||!e.playerReport&&!e.resolved&&!e.returned&&now()<=e.at+24?btn(")
edit(2432," G.rep=cl(G.rep+2,-100,100);moodlet('confident','I gave a witness statement.'", " if(e.physical530){recordCase('Personal incident',e.kind,'Called for help');toast('Dispatch received your call.');hudTimer=0;return}\n G.rep=cl(G.rep+2,-100,100);moodlet('confident','I gave a witness statement.'")
edit(2432,"s.stage==='settled'?'Stopped':witnessPrompt()?'9 · Report':'Reported'", "s.stage==='settled'?'Stopped':witnessPrompt()?'9 · Report':s.event.playerReport?'Reported':''")
# Don't start taking someone into custody through another person.
edit(2930," if(d>1.27||!footSegment(o,p,o.lot,.22)){", " if(d>1.27||!footSegment(o,p,o.lot,.22)||!clear530(o,p)){")
