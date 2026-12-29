# The asphalt ends 7.5 m from the road line. Every painted strip was drawn
# from 7.09 to 7.50, on the road in front of the kerb it was meant to colour.
# The parking zone itself keeps its position: only the paint moves.
edit(2423," box(0,-.068,0,len,.085,.41,paint);\n  for(const side of [-1,1])box(side*(len*.5-.12),-.025,0,.17,.046,.414,'#ede0c7');",""" const out=Math.abs(horizontal?(sign<0?SPAN-v:v):u),kerb592=(horizontal?sign:-1)*(7.64-out);
  box(0,-.085,kerb592,len,.09,.28,paint);
  for(const side of [-1,1])box(side*(len*.5-.12),-.08,kerb592,.17,.089,.286,'#ede0c7');""")
# A stop's own position is its shelter, twelve metres back. Comparing that
# with the kerb let a meter or loading zone share the bus stop's paint.
edit(2423,"stops.some(l=>abs(l.z-z-v)<6&&","stops.some(l=>(l.z-z<SPAN*.5)===(v<SPAN*.5)&&")
# No kerb, and no fire lane, where the street has become a pedestrian mall.
edit(2423," const r=run94(i+Number(!horizontal&&u>SPAN*.5),"," if(!horizontal&&malls94.has(i*32+j))return;\n  const r=run94(i+Number(!horizontal&&u>SPAN*.5),")
