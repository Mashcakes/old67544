# The brake light was acting like a skid detector. Use slip and measured
# deceleration; a steady approach to a light is not a locked wheel.
edit(674,'vehicle439:.78,ui221:', 'vehicle439:.78,tire460:.52,ui221:')
for slot460 in (676,1536):
 edit(slot460,"'city221','vehicle439','ui221'", "'city221','vehicle439','tire460','ui221'")
edit(1536,"['vehicle439',0,1],['ui221',0,1]", "['vehicle439',0,1],['tire460',0,1],['ui221',0,1]")
edit(1536,"'Your engine, tires, cabin and impacts.',0,1,.01,'%'],['city221'", "'Your engine, cabin, wheels and impacts.',0,1,.01,'%'],['tire460','Tire noise','Rolling, spray and skids, including passing traffic.',0,1,.01,'%'],['city221'")
edit(678,'function gripSound439(c,spec,cabin){', 'function gripSound439(c,spec,cabin,deceleration=0){')
section(678,' const scrub=cl((abs(c.slip||0)-.031)', '\n}', ''' const strain=cl((abs(c.slip||0)-.052)*5.41,0,1);
 const lock=braking?cl((deceleration-10.3)/3.2,0,1):0;
 const scrub=Math.max(strain,lock*.67)*cl((v-3.4)/6,0,1);
 const tread=c.build?.compound==='trail'?1.26:c.build?.compound==='summer'?.88:1;
 const trim=opt.tire460*(spec.manual?.52:1),insulation=cabin?.69:1;
 const roll=trim*insulation*travel*(.027+speed*.078)*tread*(rough?1.38:1)*(1+.44*flat+.25*bend);
 const hiss=trim*(.019+.052*speed)*travel*(.32+wet*1.26)*(cabin?.36:1);
 return {v,surface,rough,wet,rain,speed,flat,bend,worn,side,braking,scrub,roll,hiss,wind:air*.054*speed*speed}''')
edit(719,' const road=gripSound439(c,s,cabin),v=road.v,pedal=', ''' const elapsed=worldTime-rack.geo;
 const change=!reset&&elapsed>.0001&&elapsed<.45?(abs(c.s)-rack.speed)/elapsed:0;
 const road=gripSound439(c,s,cabin,-change),v=road.v,pedal=''')
edit(719,'cl((v-rack.speed)/(dt*4.8)+road.speed*.21,0,1)', 'cl(change/4.8+road.speed*.18,0,1)')
edit(719,'rumble+v*9,road.roll*(cabin?1.28:1)', 'rumble*.81+v*7,road.roll')
edit(719,'road.scrub*(road.rough?.035:.183)*(1-road.wet*.51)*(cabin?.55:1)', 'opt.tire460*road.scrub*(road.rough?.034:.107)*(1-road.wet*.58)*(cabin?.52:1)')
# Preserve the diagnostic knock of a bent mount and the brake line release,
# not as much sound from a wet tire on each revolution.
edit(700,'const n=(road.flat+.62*road.bend)', 'const n=(opt.tire460*road.flat+.62*road.bend)')
edit(700,'if(joint&&pulse(', 'if(joint&&opt.tire460&&pulse(')
edit(700,"hit(104,.044,.153,-.18,0,56);hit(668,.092,.14,-.21);", "hit(104,.038*opt.tire460,.153,-.18,0,56);hit(668,.081*opt.tire460,.14,-.21);")
edit(700,'if(axle<.19)hit(328,.092,', 'if(axle<.19)hit(328,.081*opt.tire460,')
edit(700,'road.rough?1578:2276,.079*cl(road.v/7,0,1)', 'road.rough?1578:2276,.058*opt.tire460*cl(road.v/7,0,1)')
edit(700,'fade*(.079+.141*fast+.074*wet)*(v.braking?1.21:1)', 'fade*opt.tire460*(.038+.077*fast+.049*wet)*(v.braking?1.08:1)*cl(speed/4,0,1)')
edit(700,'base*g.density*.092','base*g.density*.039')
edit(700,'cabin?.33+c.door*.32', 'cabin?.33+(c.door||0)*.32')
edit(1550, 'On Vylo, choose the left or right back seat', 'In Settings → Audio &amp; voices, Tire noise adjusts road contact separately from engines, signals and horns. Footsteps follow the surface and what you have on your feet, including Bare feet in the wardrobe. On Vylo, choose the left or right back seat')
