# A door state belongs to the parked car, not the person standing next to it.
# A spare is a single physical item in the existing inventory, not a title.
before(2423,part('parked736.js'))
unique690('stock727(things652());portfolio733()', 'stock727(things652());portfolio733();seed736()')
unique690('restore652(raw,s,g);s.kit727=', 'restore652(raw,s,g);s.park736=raw.park736===true;s.kit727=')
unique690('if(g.house.includes(m.by)&&m.until>t)', 'if(m.open736===true&&cab736(c))s.open736=true;\n if(g.house.includes(m.by)&&m.until>t)')
unique690('delete c.sec730.by;delete c.sec730.until', 'delete c.sec730.open736;delete c.sec730.by;delete c.sec730.until')
unique690('const unlatched730=c=>c.sec730?.by===p.id&&c.sec730.until>now();', 'const unlatched730=c=>c.sec730?.open736===true||c.sec730?.by===p.id&&c.sec730.until>now();')
unique690('if(doorOpen&&unlatched730(c)&&!car())', 'if(doorOpen&&!c.sec730?.open736&&unlatched730(c)&&!car())')
# Get into a car left unlocked without treating this as permission to start it.
# Keep the usual board animation, owner and witness checks. A stationary
# driver can open the glove box, press the accelerator, or use Drive controls.
unique690("put it down first.');if(keyless652(c))return;", "put it down first.');if(!c.sec730?.open736&&keyless652(c))return;")
unique690('if(engine652(c)&&keyless652(c))return;', 'if(!c.sec730?.open736&&engine652(c)&&keyless652(c))return;')
unique690('hudTimer=0;rig(c)}', 'if(c.sec730?.open736&&!access700(c))driving.off=true;hudTimer=0;rig(c)}')
unique690("Sound.cue440('start',c);toast(!lessonFor(c)", "if(!driving.off)Sound.cue440('start',c);toast(driving.off?'Unlocked · Engine off · Check the glove box or Drive controls':!lessonFor(c)")
unique690('if(c.own&&engine652(c)&&c===car()&&!access700(c)){', '''if(c.sec730?.open736&&c===car()&&driving?.off&&abs(c.s)<.15&&abs(fw)>.1&&!ui.length){toggleMotor(c);return}
 if((c.own&&engine652(c)||c.sec730?.open736)&&c===car()&&!access700(c)){''')
unique690('closeAll();if(car()===c){controlsFor(c).off=false;', 'closeAll();if(car()===c){if(c.sec730?.open736&&controlsFor(c).off)return toggleMotor(c);controlsFor(c).off=false;')
# Previously a few classics said 'ajar' but still required a locked storage check.
unique690("const level=tier===0&&!alarm&&(id===39||mod(seed,5)===1)?-1:cargo?Math.max(tier-1,0):tier;", "const level=cargo?Math.max(tier-1,0):tier;")
unique690("cargo?'Storage':level<0?'Door ajar':'Door'", "cargo?'Storage':'Door'")
unique690("s?.level===-1?'Open door':s?'Try '+s.name.toLowerCase():'Resume drive'", "s?'Try '+s.name.toLowerCase():car()===c?'Resume drive':'Get in'")
unique690("if(mine652.includes(o.t)||own(worn652,o.t)){if(!own(g.people,o.own))continue;", """if(o.t==='car'&&o.found===true){
   const c=g.cars.find(v=>v.id===o.ref);
   if(!cab736(c)||c.own||s.objs.some(k=>k.t==='car'&&k.ref===c.id))continue;
   q.ref=c.id;q.found=true
  }else if(mine652.includes(o.t)||own(worn652,o.t)){if(!own(g.people,o.own))continue;""")
unique690('objs.find(o=>o.t===t&&o.own===p.id&&(ref==null||o.ref===ref))', "objs.find(o=>o.t===t&&(o.own===p.id||t==='car'&&o.found&&on652(o))&&(ref==null||o.ref===ref))")
unique690('const sub652=o=>o.t===\'layer727\'?', "const sub652=o=>o.t==='car'?keyNote736(o):o.t==='layer727'?")
unique690('if(!engine652(c))return false;\n const k=G.slots651', 'const k=!engine652(c)?spare736(c):G.slots651')
unique690(" const note=own&&k?'Your keys are '+whereIs652(k)+'.':'You don’t have the keys to this vehicle.';", """ const front=near&&cab736(c)&&local713(c)&&unlocked713(c),found=near&&has652('car',c.id),open=front&&unlatched730(c);
 const note=own&&k?'Your keys are '+whereIs652(k)+'.':found?'These keys fit. The car still belongs to someone else.':open?'The door is unlocked. You don’t have the keys.':'You don’t have the keys to this vehicle.';""")
unique690("return panel('Keys required',esc(CAR[c.type].n)", "return panel(found?'Keys in hand':open&&!own?'Door unlocked':'Keys required',esc(CAR[c.type].n)")
unique690('${o.shop729&&here710(c)?', '${!found&&o.shop729&&here710(c)?')
unique690("(own?tile('bag','Check inventory','Pockets, bags and nearby storage',()=>show('bag')):'')+", """(own?tile('bag','Check inventory','Pockets, bags and nearby storage',()=>show('bag')):'')+
 (front&&!found?tile('box','Check glove box','Look inside the cabin',()=>openStorage(c,'glove')):'')+""")
unique690("(near&&own?tile('key','Replacement keys'", "(near&&own&&!found?tile('key','Replacement keys'")
unique690("(near&&here710(c)&&access700(c)?tile('car','Drive out'", "(found&&!here710(c)?tile('car',car()===c?'Start engine':'Get in','Use the matching key',()=>resume700(c),own?'':tag('Illegal','bad')):near&&here710(c)&&access700(c)?tile('car','Drive out'")
unique690('function robbed662(m){', 'function robbed662(m){\n if(m?.car713)return witness736(m.car713);')
unique690("r.status='listed';c.own=true;c.stolen=false;delete c.theft594;pass700.delete(c);ensure652();", "r.status='listed';c.own=true;c.stolen=false;delete c.theft594;issue736(c);")
unique690('personal732(c);delete parkingBook().parked[c.id];relock730(c);', 'if(q.local)recall736(c);personal732(c);delete parkingBook().parked[c.id];relock730(c);')
