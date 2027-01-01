# A dispatch set is not a passenger perk. Distinguish observations on the
# HUD, private correspondence, and a live transmission actually received.
edit(286,'</style>',part('glass739.css')+'\n</style>')
unique690("const cruiser640=()=>car()?.type===8;", """const cruiser640=()=>car()?.type===8;
let tuned739=null;
const dispatch739=()=>!!tuned739&&tuned739.who===p&&car()===tuned739.unit&&cruiser640();
function select739(){
 if(!cruiser640())return;
 tuned739=dispatch739()?null:{who:p,unit:car()};heard640.at=-9;tick640();hudTimer=0;redraw(true)
}
function channel739(){
 return cruiser640()?`<div class="box"><div class="between"><b>Patrol dispatch</b>${tag(dispatch739()?'Tuned in':'Standby',dispatch739()?'good':'')}</div><p>The in-car receiver can hear vehicle descriptions. Leaving the driver’s seat disconnects it.</p>${btn(dispatch739()?'Disconnect dispatch':'Listen to dispatch',select739,'small',false,'radio')}</div>`:''
}""")
unique690("inFacility()?'':cruiser640()?'cruiser':radio640().on&&handUnit()", "inFacility()?'':dispatch739()?'cruiser':radio640().on&&phone361()&&handUnit()")
unique690('function tick640(){', '''function tick640(){
 if(tuned739&&!dispatch739())tuned739=null;
 if(!listening640()&&lines637.length)lines637=lines637.filter(t=>!t.s.startsWith('Radio: '));''')
unique690("if(how==='cruiser'){const b=G.local.bolos.find", "if(how==='cruiser'&&dispatch739()){const b=G.local.bolos.find")
unique690('if(b)m.read=m.read.filter(x=>x.id!==b.id).concat({id:b.id,kind:b.kind,until:b.until,by:', 'if(b){tuned739.report={id:b.id,at:now()};m.read=m.read.filter(x=>x.id!==b.id).concat({id:b.id,kind:b.kind,until:b.until,car:b.carId||0,by:')
unique690("'car':'clothes'}).slice(-12)}", "'car':'clothes'}).slice(-12)}}")
unique690("<h3>Live radio</h3><div class=\"box\"><div class=\"between\"><b>Palmera public safety</b>${tag(cruiser640()?'Patrol car radio':r.on?'Listening':'Off',r.on||cruiser640()?'good':'')}","<h3>Live radio</h3>${channel739()}<div class=\"box\"><div class=\"between\"><b>Public scanner</b>${tag(r.on?(dispatch739()?'Paused':'Listening'):'Off',r.on?'good':'')}")
unique690("if(b)out.push(['paper',s+' · '+b.kind", "if(b&&(all||dispatch739()&&tuned739.report?.id===b.id&&t-tuned739.report.at<.5))out.push(['paper',all?s+' · '+b.kind:'Dispatch · '+(k==='car'?'Vehicle description matches':k==='name'?'Your name came up':'Clothing description matches')")
unique690('if(m.letter&&t-m.letter.at<72&&(all||car()&&plate62(car())===m.letter.plate))out.push', 'if(all&&m.letter&&t-m.letter.at<72)out.push')
unique690("if(m.radio&&t-m.radio.at<6)out.push", "if(m.radio&&t-m.radio.at<6&&(all||listening640()&&heard640.owner===p.id&&heard640.city===G&&t-m.radio.at<.25))out.push")
unique690('if(m.news&&t-m.news.at<24)out.push', 'if(all&&m.news&&t-m.news.at<24)out.push')
unique690("prompt658(list);prompt662(list);", "prompt658(list);prompt662(list);if(cruiser640()&&!playerStop()&&!p.q.length&&!list.some(v=>v[0]==='z'))list.push(['z','Patrol dispatch',()=>show('support',{tab:'radio'})]);")
unique690("return group371('Play & HUD','This setting", "return group371('Police readout',dispatch739()?'Patrol receiver':listening640()?'Public scanner':'Sight and sound only',timeFact('Shown',facts637()[0]?.[1]||'No current information')+action371(btn('Live radio',()=>show('support',{tab:'radio'}),'small',false,'radio')))+group371('Play & HUD','This setting")
