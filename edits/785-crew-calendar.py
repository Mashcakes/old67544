# The shop ID is the judging discipline, not the place. Keep parts stock,
# crew members, theft and the street tent on one calendar and one location.
unique690('function night716(){return shops646[mod(G.day-1,shops646.length)]}', part('calendar785.js')+'\nfunction night716(){return shops646[mod(G.day-1,shops646.length)]}')
region711('const open747=()=>{const l=L[night716()];','const valid747=', '''const open747=()=>{const {start,end}=event785();return G.h>=start&&G.h<end};
const meetZone747=q=>!!(q&&open747()&&dist(q,event785().l)<39);
const near747=()=>open747()&&!p.lot&&dist(p,counter747())<4.4;
const field747=()=>({...event785().l,face:-1,stripe:event785().color});
function counter747(){const {l}=event785();return {x:l.x,z:l.z+10.68}}
''')
unique690("return {aim:'club747',place:night716(),off,late}", "return {aim:'club747',place:event785().l.id,off,late}")
unique690(" const l=L[night716()],here=near747();", " const {l,start}=event785(),here=near747();")
unique690("!open747()?'Opens at 4 PM · '+l.n:here?'Meet prices · limited stock':'By reception at '+l.n", "!open747()?usClock44(start)+' · '+lotName(l):here?'Meet prices · limited stock':'Striped tent at '+lotName(l)")
unique690(' const l=L[night716()],at=near747(),open=open747(),rows=', ' const {l,start,end}=event785(),at=near747(),open=open747(),rows=')
unique690("'Parts swap',nights716[l.id][0]", "'Parts swap',nights716[night716()][0]")
unique690("4 PM – ${usClock44(Math.min(l.hours[1],20))} · ${at?'Meet table & reception':'Collect at the striped tent or inside reception'}", "${usClock44(start)} – ${usClock44(end)} · ${at?'At the swap table':'Collect under the striped tent at the south edge'}")
unique690('const list=walkers.filter(a=>a.local250?.stand747&&!a.gone),l=L[night716()];','const list=walkers.filter(a=>a.local250?.stand747&&!a.gone),l=event785().l;')
unique690("return t?.past===5&&mod(a.local250.roll+G.day,9)===3", "return mod(a.local250.roll+G.day,t?.past===5?4:61)===3")
unique690("q.z+b.face*(1.72+v.roll%3*.83)","q.z-b.face*(.96+v.roll%3*.74)")
unique690("streetClock=1;pit747();districtClock();", "streetClock=1;attendees785();pit747();districtClock();")
unique690("if(v.theft594&&c.stolen){", "if(v.show785&&v.show785.day>0&&L[v.show785.lot]?.parking&&!c.own)c.show785={day:int(v.show785.day),slot:int(v.show785.slot,0,0,4),lot:v.show785.lot};\nif(v.theft594&&c.stolen){")
unique690('if(c.apron729)v.apron729=c.apron729;', 'if(c.show785)v.show785=c.show785;if(c.apron729)v.apron729=c.apron729;')
unique690("const bylines417={desk:", "const bylines417={meet785:'Motor Club',desk:")
unique690("function digest417(){\n if(!ready417())return;", "function digest417(){\n if(!ready417())return;\n post785();")
region711(" const id=night716(),c=nearLift710(),l=L[id],meet=nights716[id],used=", " const order=shops646.slice();if(o.id&&order.includes(o.id))", " const main=club785(o);\n")
region711(" return panel('Car culture','Palmera Motor Club',main+booth747()", "<div class=\"stack\">'+order.map(k=>tile('tool',names658[k][0]", " return panel('Car culture','Palmera Motor Club',main+booth747()+'<h3>Specialist shops</h3>")
unique690("tag(k===id?'Today':'In '+mod(shops646.indexOf(k)-shops646.indexOf(id),shops646.length)+' d',k===id?'good':'')", "tag(serviceOpen(L[k])?'Open':'Closed',serviceOpen(L[k])?'good':'')")
unique690(" if(id===night716()&&open747())html+=booth747();", " if(open747())html+=tile('flag',event785().crew+' · meet',event785().l.n,()=>show('clubs716',{id}));")
edit(286,'</style>',part('calendar785.css')+'\n</style>')
