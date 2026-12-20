# Finish the short walk from a door to an indoor anchor, even when the
# timetable switches mid-step. Never turn around in a doorway or take a
# second trip before the first arrival. A blocked room cannot hold a shift.
edit(1169,'if(v&&(v.to===w||v.car71&&a.ride)){', '''if(v?.enter&&a.lot===v.to&&v.to!==w&&!meetingPlace(a)&&worldTime<(v.entryAt150??=worldTime)+9)return true;
 if(v&&(v.to===w||v.car71&&a.ride)){''')
edit(1169,'a.path=null;v.enter=true;', 'a.path=null;paths147.delete(a);v.enter=true;v.entryAt150=worldTime;')
# The old transit scene still asked for seat130 after the standing rig lost
# that pose. Use the car portrait at every stop, light through glazing and
# detailed on board. Keep all the legs, wheel grips and cushions in car space.
head150=src[2616].split('tr(at.x,at.z,c.a+turn,eye-down+bend,headScale);\n',1)[1].split(' tr(c.x,c.z,c.a,-down)',1)[0]
edit(2617,head150,' portrait150(f,sn,close,phone);\n')
before(2617,'function portrait150(f,sn,close,phone){\n'+head150+'}\n')
section(2421,' const pose={seat130:true','function cushion136(',part('commuter150.js'))
edit(2421,' for(let j=0;j<9;j++){\n   const z=3.2-', ' if(rail||session||dist(b,p)<9)for(let j=0;j<9;j++){\n   const z=3.2-')
edit(2421,' facadeType(0,roof-.319,z+.061,route.id+', ' if(rail||session)facadeType(0,roof-.319,z+.061,route.id+')
# Keep a close look at the curb legible, not a full car of invisible details
# on the other side of the intersection.
edit(2421,'   const pt=point136(b,1.243,-.942);', '   const nearby150=!!session||dist(b,p)<17;const pt=point136(b,1.243,-.942);')
edit(2421,"b.a-PI/2,b.y);facadeType(0,.71,0,'PALMERA  TRANSIT'", "b.a-PI/2,b.y);if(nearby150)facadeType(0,.71,0,'PALMERA  TRANSIT'")
edit(2421,'if(!simple){link([s*1.29,.442,z]', 'if(!simple&&(session||dist(b,p)<14)){link([s*1.29,.442,z]')
# Eliminate double allocation of profile arrays for empty traffic frames.
edit(2421,'if(watching||!lines134.B1||p.lot){near136=[];return}\n const fleet=[],s=live134()', '''near136.length=0;if(watching||!lines134.B1||p.lot)return;
 const fleet=near136,s=live134()''')
edit(2421,'\n near136=fleet\n}', '\n}')