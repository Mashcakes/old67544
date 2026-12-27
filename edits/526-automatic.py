# Both forward selector ranges drive the same transmission. A released
# accelerator is not a manual gear hold. Keep brake/turn engine braking.
edit(678,'function shift469(c,d,dt,pedal){','function shift469(c,d,dt,pedal,braking=false){')
edit(678,' if(g<top&&(over||pedal>.012&&(d.turn508<.28||r>up*1.2)&&mayShift508(c,g,v,up))){', ''' const lift=!braking&&!stick508(c)&&!d.off&&(d.gear==='auto'||d.gear==='drive')&&
  pedal<=.012&&load<.47&&d.turn508<.18;
 if(g<top&&(over||(lift||pedal>.012)&&(d.turn508<.28||r>up*1.2)&&mayShift508(c,g,v,up))){''')
edit(2105,"const next=shift469(c,d,dt,fw>0&&!brake&&!key[' ']?fw:0);", "const next=shift469(c,d,dt,fw>0&&!brake&&!key[' ']?fw:0,brake||fw<-.04||!!key[' ']||park);")
# Rolling reapplication after a coast should not drop straight back into
# first on every key tap. Permit deliberate low-speed kickdown.
edit(678,'if(next===2&&load<.56&&coupled469(c,2,v)>s.idle*(stick508(c)?1.57:1.36))break;', '''if(next===2){
    const manual=stick508(c),turn2=coupled469(c,2,v);
    if(turn2>s.idle*(manual?1.57:1.36)&&(load<.56||!manual&&(load<.90||coupled469(c,1,v)>s.red*.67)))break
   }''')
# Actual hardware, not a wheel, decal or Sport selection, determines the
# exhaust path. A stock engine doesn't vent an aftermarket valve on lift.
before(678,'''function induction526(c){
 const parts=c.mods?.engine||0,tune=c.tune||0;
 return {intake:parts>=1,pipe:parts>=2||tune>=2,headers:parts>=3,boost:tune>=3}
}''')
edit(700,'const metal=cl(.84-(c.service??100)*.006-c.hp*.0025,0,1);', '''const metal=cl(.84-(c.service??100)*.006-c.hp*.0025,0,1);
 const kit=induction526(c),pipe=kit.headers?1.13:kit.pipe?1:s.cycle?.93:s.sport?.85:.72;''')
edit(700,'a.gain*trim470*seat*pulse*(lift?.8:1)', 'a.gain*trim470*seat*pulse*pipe*(lift?.71:1)')
edit(700,'(1+.7*load)*(sporty478(c)?1.3:1)', '(1+.61*load)*(kit.headers?1.4:kit.pipe?1.21:s.sport?.99:.82)')
edit(700,'(.004+.1*flow+metal*.014)', '(.003+(kit.intake?.105:s.sport?.075:.048)*flow+metal*.014)')
edit(700,'live?.011*boost', 'live?(kit.boost?.011:.004)*boost')
edit(700,'if(!reset&&!a.shift&&a.running&&v>6&&load>.68)rack.pulled461=true;', '''if(!reset&&!a.shift&&a.running&&(e.turbo||kit.boost)&&v>6&&load>.68)rack.pulled461=true;''')
edit(700,'if(rack.pulled461&&(reset||!a.running||load<.21)){', 'if(rack.pulled461&&(reset||!a.running||!a.shift&&load<.21)){')
edit(700,'const level=(cabin?.47:1)*(e.turbo?1.25:.7);','const level=(cabin?.39:1)*(kit.boost?1:kit.intake?.46:.12);')
edit(700,'   brush221(156,.014*level,', '   if(kit.pipe)brush221(156,.014*level,')
# Retain the three existing part levels, slots, receipts and prices. Avoid
# fitting a manual shifter and dry clutch to a torque converter or CVT.
edit(2086," transEV:[[", """ transAuto:[['Auxiliary transmission cooler','Harthill'],['Shift calibration and valve body','Exeter Racing'],['Limited-slip differential','Quaif & Sons']],
 transDual:[['Transmission cooler','Harthill'],['Dual-clutch pack and calibration','Exeter Racing'],['Limited-slip differential','Quaif & Sons']],
 transBelt:[['CVT cooler','Harthill'],['Pulley pressure calibration','Tern Dynamics'],['Limited-slip differential','Quaif & Sons']],
 transHybrid:[['Transaxle cooling kit','Harthill'],['Motor controller calibration','Ingenix'],['Limited-slip differential','Quaif & Sons']],
 transEV:[[""")
edit(2086,'function shelf501(c,k){return parts501[', '''function shelf501(c,k){
 if(k==='trans'&&!electric(c)&&!stick508(c)&&!isOpenRide(c))return plant469(c).hybrid?parts501.transHybrid:belt508(c)?parts501.transBelt:twin508(c)?parts501.transDual:parts501.transAuto;
 return parts501[''')
