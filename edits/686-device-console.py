# An item put down by the player isn't at Lost & Found, even after the
# active line moves to a spare. Report the same place in all device lists.
edit(1579,'function location301(u){', '''function location301(u){
 const left=G.slots651?.left?.[u.id];
 if(left&&u.data.found121>=AWAY651)return esc(where651(left.key));
 if(u.id===G.modern.phone&&u.data.found121<=now()&&G.slots651?.who?.[p.id])return esc(slotName651(kit651().phone));''')
swap654("t.pc?t.model.line:t.data.found121>now()?'Lost & Found':location301(t)","t.pc?t.model.line:location301(t)")
swap654("return 'Your phone is at Lost & Found.';", "return awayText686(handUnit())||'Your phone is at Lost & Found.';")
swap654("lost?'Your old phone is at Lost & Found.'", "lost?esc(awayText686(u))||'Your old phone is at Lost & Found.'")
swap654('>No handset with you. Check your devices or visit Lost & Found.</div>', ">${esc(awayText686(active))||'No handset with you. Check your devices or visit Lost & Found.'}</div>")
# The spare list has a single place for a phone. Don't count a put-down
# spare as if it were carried; use switch301 for every change of line.
edit(1475,"'Phones, computers & apps','battery computer", "'Phones, computers & power','cable snapPack adapter charger charge charging battery low USB projection wireless pairing arc drive driving focus accessories spare phones laptop computer")
edit(1475,'function sync371(obj,key){',"function sync371(obj,key){\n if(key==='charge'&&obj.cell397)powerEdit686(obj);")
section(1475,'function device371(o,','function sports371(o,',part('devices686.js'))
