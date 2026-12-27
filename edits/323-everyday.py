# Physical routines are interruptible. Don't bill, eat, charge a phone or
# grant the effect of rest until the resident reaches the object.
before(1889,part('daily323.js'))
edit(1169,'if(a.need[n]<36&&G.flags.autonomy&&!localNeed(a,n,dt)){settleNeed(a,n)}', 'if(a.need[n]<36&&G.flags.autonomy&&!a.inCare&&!need323(a,n,dt,asleep)&&!localNeed(a,n,dt)){settleNeed(a,n)}')
edit(1169,'if(peerTalking65(a)){a.motion=0;continue}', 'if(peerTalking65(a)){a.motion=0;continue}\n  if(idle323(a,d))continue;')
edit(1889,'if(a===p||!a.lot||a.lot!==p.lot||a.lot!==q.where||now()-q.created>.65', '''if(a===p||!a.lot&&!q.every323||a.lot!==p.lot||a.lot!==q.where||now()-q.created>.65||q.every323&&(q.spot323!==a.where||a.inCare||journeys65.has(a)||speakingWith(a)||a.flee>worldTime||q.station&&(q.station.condition<=0||stamp315(q.station)!==q.mark323||p.q.some(s=>s.station===q.station)))''')
edit(1889,"    if(q.need==='food'&&!G.house.includes(a.id))settleNeed", "    if(q.every323){complete323(a,q);continue}\n    if(q.need==='food'&&!G.house.includes(a.id))settleNeed")
edit(1889,"if(q.live?.plant259&&!other)yaw=", "if(q.every323&&!other)({kind,tilt,sipTime}=pose323(a,q,u,kind,tilt,sipTime,aim,chair));\n if(q.live?.plant259&&!other)yaw=")
edit(1889,"if(!m.other&&p.q[0]?.lap315", "if(!m.other&&p.q[0]?.lap315")
edit(1169,'v.visits=(v.visits||0)+1;v.focus=spot;', 'v.visits=(v.visits||0)+1;v.focus=spot;v.atObject323=f;v.act323=false;')
edit(1169,'else{a.moving=a.motion=0;if(v.focus)a.a+=ad(a.a,angle(a,v.focus))*Math.min(1,dt*5)}', 'else{a.moving=a.motion=0;if(v.focus)a.a+=ad(a.a,angle(a,v.focus))*Math.min(1,dt*5);service323(a,v)}')
edit(1169,"const act=G.weather==='Rain'?'texting':v.aim==='breakfast'?'sip':v.aim==='lunch'?'bite':v.r.fatigue>62?'stretch':a.f.personality[1]>6?'call':'texting';", "const act=G.weather==='Rain'?'texting':v.aim==='breakfast'?'sip':v.aim==='lunch'&&v.r.bite250===G.day?'bite':v.r.fatigue>62?'stretch':a.f.personality[1]>6?'call':'texting';")
