# A newly opened empty trunk must drive just like an unopened empty trunk.
# The game's capacity units are a proxy for load, not a scale at the curb.
# Count folded bags the same way as energyTick; don't count a full bag twice.
edit(1576,'''const hold468=(c,v)=>cl(.082+.215*(v/Math.max(8,CAR[c.type].max))**2+(c.cargo?.015:0),.07,.38);''','''function volume573(c){
 const b=c.cargo;return b?usedSpace(b.cabin)+usedSpace(b.trunk)+foldedVolume(c):0
}
const hold468=(c,v)=>cl(.097+.215*(v/Math.max(8,CAR[c.type].max))**2+Math.min(.032,volume573(c)*.000049),.07,.38);''')
edit(2105,'const weight=c.cargo?(usedSpace(c.cargo.cabin)+usedSpace(c.cargo.trunk))*(low?.004:.00022):0;', 'const weight=volume573(c)*(low?.004:.00022);')
edit(1475,'(usedSpace(b.cabin)+usedSpace(b.trunk)+foldedVolume(c))*.00042','volume573(c)*.00042')
# After a passing request on a sustained climb, hold the lower ratio until
# the taller one can carry road speed. Use the actual front/rear contact
# difference, not a hill inferred from the map. Never veto redline relief.
before(678,'''function gradeHold573(c,g,v,load,up){
 if(g<3||load>.65||stick508(c))return false;
 const contact=support535(c);
 if(!contact||!(contact.deck||contact.bridge)||contact.grade<.035)return false;
 const target=Math.min(up,(rpm508[c.type]||2220)/60);
 return coupled469(c,g+1,v)<target*(.84+cl(2*(contact.grade-.035),0,.19))
}''')
edit(678,'(!turn||r>up*1.22)&&mayShift508(c,g,v,up)', '(!turn||r>up*1.22)&&mayShift508(c,g,v,up)&&!gradeHold573(c,g,v,load,up)')
