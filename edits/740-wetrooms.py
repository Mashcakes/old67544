# Put the bathroom opening on the outside aisle. Keep the clear route down
# the far wall when both lifts are full; no collision or access exceptions.
for start in ('drinks','shelf'):
    unique690(start+'@7,0 toilet@10,0 sink@9,0 wall@8,0,1 wall@8,1,1 door@9,1 wall@10,1',start+'@7,0 toilet@10,0 sink@9,0 wall@8,0,1 wall@8,1,1 door@10,2 wall@9,2')
unique690('if(f.i>=8&&f.j<2)f.wc381=true;', 'if(f.i>=8&&f.j<3)f.wc381=true;')
unique690("html+=(sites731.includes(id)?guardLink731", "if(here&&!c)html+=tile('water','Restroom','Back wall · past lift 02',()=>restroom(l),'',dry381(id)||!!p.q.length);\n html+=(sites731.includes(id)?guardLink731")
unique690('bed@8,1 toilet@10,2 sink@10,3 phone@6,1', 'bed@8,0 toilet@10,0 sink@10,3,1 phone@6,1')
unique690('bed@8,0 bed@8,6 sink@10,4,1 toilet@10,3,1', 'bed@8,0 bed@8,6 sink@10,7,2 toilet@10,0')
unique690("if((p.lot!=='county'||f.k!=='divider')&&(!plane122", "if((!['station','county'].includes(p.lot)||f.k!=='divider')&&(!plane122")
unique690('const x=-4.52+j*3.94,z=.68;if(Math.hypot(p.x-x,p.z-z)<1.1)continue;', '''const seat=roomFurniture().filter(f=>f.wait380)[j];if(!seat||reserved(seat))continue;
    const {x,z}=furnPos(seat);if(Math.hypot(p.x-x,p.z-z)<1.1)continue;''')
unique690("}),x,z,slot.key==='meal'?PI:0,worldTime,0,0,1,'seat'", "}),x,z,seat.r*PI/2,worldTime,0,0,1,'seat'")
# Don't superimpose freestanding scenery on the duty counter or notice board.
unique690('const x=-3.98+i*1.49;box(x,.065,-4.901,.192,2.69,.213', 'const x=-1.03+i*1.14;box(x,2.53,-4.901,.192,.23,.213')
unique690("box(x,1.681,-4.761,.165,.147,.077,'#e9d2a5')", "box(x,2.55,-4.761,.165,.147,.077,'#e9d2a5')")
unique690("box(-1.6,1.51,-5,3.6,.87,.087,'#283e52');facadeType(-1.6,1.95,-4.93", "box(.06,1.51,-5,3.6,.87,.087,'#283e52');facadeType(.06,1.95,-4.93")
# The rear wall of the court is a raised, restricted dais, not the file room.
unique690("benchHall:'case@0,1 desk@8,1 shelf@0,2 bench@2,3,2 bench@7,3,2 bench@3,5,2 bench@7,5,2 counter@4,1 lamp@10,0'", "benchHall:'case@0,1 desk@9,2 shelf@0,2 bench@2,3,2 bench@7,3,2 bench@3,5,2 bench@7,5,2 counter@4,2 lamp@10,0'")
