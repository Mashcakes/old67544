# Localize the existing impact energy. Body repairs restore lamps and panels;
# pre-290 vehicles with wear alone never acquire arbitrary collision marks.
after(2105,part('damage290.js'))
after(1072,'if(c.hp<100&&Array.isArray(v.panels290)&&v.panels290.length===4)c.panels290=v.panels290.map(n=>num(n,0,0,100));')
edit(1095,'if(c.coach175)v.coach175=c.coach175;', 'if(c.coach175)v.coach175=c.coach175;\n if(c.hp<100&&c.panels290)v.panels290=c.panels290;')
edit(2863,'function impact(c,v){','function impact(c,v,hit=null,other=false){')
edit(2863,'impact(c,speed);if(b)impact(b,speed*CAR[c.type].w/CAR[b.type].w*.87)', 'impact(c,speed,hit);if(b)impact(b,speed*CAR[c.type].w/CAR[b.type].w*.87,hit,true)')
edit(2863,' c.hp=cl(c.hp-damage,0,100);', ' const prior=c.hp;c.hp=cl(c.hp-damage,0,100);dent290(c,prior,v,hit,other);')
edit(2863,"if(!c.hp){c.s=0;toast('Vehicle disabled.", "if(!c.hp){c.s=0;if(unsafe289(c))return;toast('Vehicle disabled.")
edit(2863,'force*=controls.torque*chassis.thrust;', 'force*=controls.torque*chassis.thrust*(1-((c.hp<100&&c.panels290?.[0])||0)*.0028);')
edit(2638,"box(0,.32,-l*.497,w*.92,.13,.11,'#252d39');box(0,.31,l*.497,w*.92,.12,.11,'#252d39');", "if(c.hp<100&&c.panels290)bodyDamage290(c,w,l,simple);else{box(0,.32,-l*.497,w*.92,.13,.11,'#252d39');box(0,.31,l*.497,w*.92,.12,.11,'#252d39')}")
edit(2105,'   const c0=rear?tail:', '''   if(brokenLight290(c,rear,s)){
    box(x*.35,y,z+end*.015,w*.241,h,.028,'#292733');if(!simple)box(x*.31,y+.022,z+end*.035,w*.055,.021,.014,'#997276');continue
   }
   const c0=rear?tail:''')
edit(2101,"${fleetBody(c)}${bar('Condition',c.hp)}", "${fleetBody(c)}${bar('Condition',c.hp)}${condition290(c)}")
edit(2105,'${!isOpenRide(c)?link287(c)', '${condition290(c)}${!isOpenRide(c)?link287(c)')
edit(2091,"${bar('Condition',c.hp)}", "${bar('Condition',c.hp)}${condition290(c)}")
edit(2091,"if(spend(cost,'Vehicle repair')){c.hp=100;", "if(!unsafe289(c)&&spend(cost,'Vehicle repair')){repair290(c,100);")
edit(2091,"'grow',c.hp>=99)","'grow',c.hp>=99||unsafe289(c))")
edit(2105,'c.hp=c.service=100}),tag(money(fee))', 'repair290(c,100);c.service=100}),tag(money(fee))')
edit(2105,'function atWorkshop(c){return !!c?.own', 'function atWorkshop(c){return !unsafe289(c)&&!!c?.own')
edit(1285,"if(k==='kit'){if(inSalt(c))", "if(unsafe289(c))return toast('Wait for the all-clear before servicing this vehicle.');if(k==='kit'){if(inSalt(c))")
edit(1285,'c.hp=cl(c.hp+65,0,100);','repair290(c,65);')
edit(1576,'c.hp=Math.min(100,c.hp+32+p.skills.mechanic);','repair290(c,32+p.skills.mechanic);')
edit(1576,'abs(c.s)<.5&&c.hp<99)', 'abs(c.s)<.5&&!unsafe289(c)&&c.hp<99)')
edit(2686,"if(f.condition<=0)box(0,2.07,0,.17,.26,.17,'#ff6e62',1);", "if(f.condition<=0){if(hazards289.includes(f.k)&&!f.prop)scorch290(w,z);box(0,2.07,0,.17,.26,.17,'#ff6e62',1)}")
