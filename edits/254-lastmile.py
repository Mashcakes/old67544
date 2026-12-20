# Time the journey, not the renderer. A newly loaded city resets worldTime
# for input and animation; its intersection signals need not go back to red.
edit(1095,'let raw={...G,emotion242:', 'let raw={...G,link134:G.link134&&{...G.link134,phase254:mod(worldTime+(G.link134.phase254||0),14)},emotion242:')
edit(2423,'const book={accounts,late,time:', 'const book={accounts,late,phase254:num(x?.phase254,0,0,14),time:')
edit(2423,'time=worldTime)=>time+mod(1.24*i-1.6*j,14)', 'time=worldTime)=>time+(G?.link134?.phase254||0)+mod(1.24*i-1.6*j,14)')
edit(2423,'function readHops134(x,time){','function readHops134(x,time,late={}){')
edit(2423,'abs(h.dep-time)>12000','abs(h.dep+(late[token134(h)]||0)-time)>12000')
edit(2421,'readHops134(x.hops,book.time)','readHops134(x.hops,book.time,book.late)')
edit(2423,' book.out175={};', ''' book.load254={};
 for(const [id,v] of Object.entries(x?.load254||{}))if(/^B[1-4]:[0-6]$/.test(id)&&Array.isArray(v)&&Number.isSafeInteger(v[0]))book.load254[id]=[v[0],int(v[1],2,0,5)];
 book.out175={};''')
# A staffed counter has a short version of the same reply; keep the actual
# service and goodbye choices instead of putting a worker in social mode.
edit(1654,"if(d.busy)answers=[['Thank them','kind'],['See you','bye']]", """if(d.busy){
   answers=[['Thank them','kind'],['See you','bye']];
   const ride=a.local250?.r.last253;
   if(ride&&now()-ride.at>=0&&now()-ride.at<2&&!d.played.has('local250:bus')){
    line=ride.cut254?'We’re open. Getting here was a bit of an adventure today.':ride.late254>=12?'It’s been a rush since I got off the bus. What can I get you?':'I’ve just come in on the '+ride.key+'. What can I help you with?';
    answers.unshift(['How’s the bus?','local250:bus'])
   }
  }""")
edit(1654,"if(m==='bus')return finish(rideLine253(v,r),[offer,listen,topics],'Getting around');", "if(m==='bus')return finish(rideLine253(v,r),a.role==='Staff'?[[\"Services\",'services'],['Thank them','kind'],end]:[offer,listen,topics],'Getting around');")
edit(1654,"if(d.round>=10||a.bio?.battery<8||d.busy&&d.round>=2)", """if(key==='local250:bus'&&a.role==='Staff'&&d.busy&&d.round===2){
  answers=[['Services','services'],['Thanks','bye']];tone='boundary'
 }else if(d.round>=10||a.bio?.battery<8||d.busy&&d.round>=2)""")
# Allow the trip's next stop / the starting station to survive the overnight
# boundary, including in 24-hour mode. Use the actual coach in the itinerary.
edit(2423,'return usClock44(now()+cityMinutes105(Math.max(0,t-sec134()))/60)',"const at=now()+cityMinutes105(Math.max(0,t-sec134()))/60;return (forDay(at)>G.day?'+1d · ':'')+deviceTime237(at,handUnit())")
edit(2421,"'Street level'} · ${label}","'Bus '+unit252(h)} · ${label}")
edit(2421,"' · Transfer until '+usClock44(v.transfer)","' · Transfer until '+deviceTime237(v.transfer,handUnit())")
section(2421,'${fleet252(r).map(b=>{\n  const l=leg134(b),station=',"</div>`\n}\nfunction operator253", "${fleet252(r).map(coachCard254).join('')||'<div class=\"serviceHint254\">No buses in service on this line.</div>'}")
after(2421,part('unit254.js'))
edit(2421,' near136.push(b)\n}', ' background254(b,true);near136.push(b)\n}')
edit(286,'</style>',part('unit254.css')+'\n</style>')
edit(2421,"const count=b.picture223?2:Math.min(spots.length,(day?3:2)+Number(busyHour())*2+(b.unit%2));", "const count=b.picture223?2:rail||b.coach175?Math.min(spots.length,(day?3:2)+Number(busyHour())*2+(b.unit%2)):background254(b);")
edit(1550,'numbered buses, boarding, traffic holds and seat availability.', 'numbered buses, boarding, traffic holds and seat availability. Choose a bus number to see its next stops, times and connections. Delays can change these estimates.')
