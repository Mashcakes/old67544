# Build the wayfinding into the existing, static seating banks. No changes
# to the footprint, path grid, RNG sequence, or home/away crowd counts.
after(2179,part('seatAccess412.js'))
edit(2493,"facadeType(0,5.321,.263,'GATE '+(s<0?h<0?'A':'B':h>0?'C':'D'),6.86,.924,'#ffefc9');", """const gate=s<0?h<0?'A':'B':h>0?'C':'D';
   facadeType(0,5.321,.263,'GATE '+gate,6.86,.924,'#ffefc9');
   unionWall412(gate);""")
edit(790,'propBounds(31.91*s,0,5.1,23,2.65);', '''propBounds(31.91*s,0,5.1,23,2.65);
  if(!band){tr(x+34.44*s,z,-s*PI/2);way412(23,2.46,baseball?'LIBERTY':'WESTSIDE','#d29456');tr(x,z)}''')
edit(2435,'propBounds(X,Z,w,1.06,h)', '''propBounds(X,Z,w,1.06,h);
   box(X,h,Z-s*.46,w,.025,.096,gold);for(const k of [-1,1])box(X+k*(w*.5-.5),h,Z,.87,.028,1.04,stone);
   if(i===3){tr(X,Z+s*.53,s<0?PI:0);way412(w,h,'WESTGATE',gold);tr()}''')
edit(2179,"'MONARCH ICE',20,1.1,'#e2f2ff',.96);tr();flat(x,.038", "'MONARCH ICE',20,1.1,'#e2f2ff',.96);tr(x,z-30.68,PI);way412(30,2,'MONARCH','#8cc9e4');tr();flat(x,.038")
edit(3119,'if(car()||!CAM)return;if(seat244()', 'if(car()||!CAM||hitBank412(x,y))return;if(seat244()')
