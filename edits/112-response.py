# An open judicial review is not a chase. Use only the game's completed
# reports, and carry the abstract case per character, not per outfit or save.
edit(1293,'function recordIdentification(b){',part('docket112.js')+'\nfunction recordIdentification(b){')
edit(1293,'b.linked=true;G.dayCrime=true;', 'b.linked=true;refer112(b);G.dayCrime=true;')
edit(1293,'let state={seq:int(v.seq,0),log:[]','let state={review112:g?readReview112(v.review112,g):[],seq:int(v.seq,0),log:[]')
edit(1293,'if(before>0&&!l.bolos.length)', 'if(before>0&&!l.bolos.length&&!priority112())')
edit(1293,"join(', '),since:G.day}\n}","join(', '),since:G.day};if(priority112())warrant112()\n}")
edit(1293,'function resolveCustody(c){let l=G.local;', 'function resolveCustody(c){closeReview112();let l=G.local;')
edit(1293,'G.search=17+G.heat*7;', 'if(priority112())G.heat=6;G.search=17+G.heat*7;')
edit(1293,'if(dt&&inspection)inspectionTick(dt)','if(dt&&inspection)inspectionTick(dt);reviewTime112(dt)')
edit(2930,'if(G.search<=0){G.score+=G.heat*75;', '''if(G.search<=0&&priority112()){
  G.search=64;G.heat=6;G.local.trail=null;
  hudTimer=0;return
 }
 if(G.search<=0){G.score+=G.heat*75;''')
edit(2930,'if(caught>=1.55)', 'if(caught>=(G.surrender?1.16:2.43))')
edit(2930,"o.order+=dt;if(o.order>1.56", "o.order+=dt;if(o.order>(G.surrender?1.56:3.75)")
edit(2930,"o.motion=0;o.a=angle(o,p);o.order=1;if(G.local.trail", "o.motion=0;o.a=angle(o,p);if(!o.order&&!G.officerOrdered){G.officerOrdered=true;toast(G.surrender?'Officer: “Stay there. We’ll hear you out.”':'Officer: “Please stop. You’re being detained.”')}o.order=1;if(G.local.trail")
edit(3015,"length:5},(_,i)=>ic('star'", "length:G.heat>5?6:5},(_,i)=>ic('star'")
edit(3016,"G.heat?(policeNear<38?", "G.heat===6?'MOST WANTED':G.heat?(policeNear<38?")
edit(3031,"if(G.heat)help='Wanted · '+G.heat+' stars'+(policeNear<38?' · Pursuit active':' · Search '+Math.ceil(G.search)+'s');", "if(G.heat)help=agency112()+(G.heat===6?' · Warrant active':policeNear<38?' · Responding':' · Search '+Math.ceil(G.search)+'s');")
edit(1581,"if(tab==='alerts')body+=`", "if(tab==='alerts')body+=docketCard112()+`")
edit(1581,"if(tab==='justice')body+=publicBoard(o);", "if(tab==='justice')body+=docketCard112()+publicBoard(o);")
# A real-time choice panel is part of the street HUD. Do not park time in
# a separate page. The same keyboard and touch response paths run.
section(1576,'function vehicleThreat(s){','function resolveThreat(s,reply){','')
section(1576,'function renderDecision(){','function respondTarget(reply){',part('live112.js')+'\n')
edit(1654,"function bystanderChoice(s,r){\n if(s.driverCar)return '';", "function bystander112(s,r){\n if(s.driverCar)return null;")
edit(1654,"if(!a)return '';\n return choice('Ask '+esc(shortName(a))+' to stay','Leave together · get support',()=>{", "if(!a)return null;\n return ['y','Ask '+shortName(a)+' to stay',()=>{")
edit(1654,"toast('You’re not alone. You can still give a statement.');saveTimer=38\n })", "toast('You’re not alone. You can still give a statement.');saveTimer=38\n }]")
edit(2993,"if(deciding())return [['v','Respond',()=>show('streetDecision',{})],['9','Call for help',()=>respondTarget('report')],['8','Walk away',()=>respondTarget('leave')]];", "if(deciding())return choices112(scene);")
edit(1576,'if(d>3.9||s.age>=13){respondTarget', 'if(talkTime112(s))return;\n  if(d>3.9||s.age>=13){respondTarget')
edit(2432,"if(abs(c.s)>1.23||dist(c,a)>4.2||s.age>12.9)", "if(abs(c.s)<1.23&&talkTime112(s))return;\n  if(abs(c.s)>1.23||dist(c,a)>4.2||s.age>12.9)")
edit(1576,"if(current()?.id==='streetDecision')closeAll();", "if(reply==='talk'&&scene.style!=='surrenderRide')scene.actor.reactUntil=worldTime+1.4;")
edit(1576,"const safe=reply==='talk'&&!loss||Math.random()<.13+.48*steady+(r.friend?.16:0);", "const safe=reply==='talk'&&!loss||Math.random()<.13+.48*steady+(r.friend?.16:0)+(reply==='report'?.133:0);")
edit(1576,"a.react=loss?'reach':'talk';", "a.shout=s.resolvedCalm?'Okay. I’m going.':reply==='talk'&&!loss?'Fine. Forget it.':reply==='report'?'I’m leaving!':'';a.react=loss?'reach':'talk';")
# Store encounters play out on the actual shop floor instead of a timing bar.
line(2173,'')
line(2174,src[2173].split(';if(ROB')[0].replace('let ROB','const ROB')+''';
 if((ROB||STORES[id])&&p.lot===id){const k=STORES[id]?id:'rob_'+id;
  add('flag','Rob the register','Live encounter · staff and customers can react',()=>counterScene112(l,k,STORES[id]||ROB[0]),G.cool[k]===G.day||!!G.task||!!G.heat||!!p.q.length||!!scene||inFacility())
 }''')
edit(1654,"if(!v.chaptersLive&&v.choice&&v.answer==null&&progress>=.41", "if(v.counter112&&v.ask&&v.idle>8)replyInScene(0);\n if(!v.chaptersLive&&v.choice&&v.answer==null&&progress>=.41")
edit(1654,"v.answer=n;v.ask=false;v.reacted=q.elapsed;", "v.answer=n;v.ask=false;v.reacted=q.elapsed;if(v.counter112)counterAnswer112(q,n);")
edit(1889,'if(q.live?.series)return finishSeries(q);', "if(q.live?.counter112&&q.live.answer==null){q.elapsed=q.total*.42;queueTick(0);return}if(q.live?.series)return finishSeries(q);")
edit(1889,"+(active?'<button data-finish", "+(active&&!(q.live?.counter112&&q.live.ask)?'<button data-finish")
edit(286,'</style>',part('decision112.css')+'\n</style>')