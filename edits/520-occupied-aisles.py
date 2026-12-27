# Keep the existing room grid, static repairs and personal step budgets. Only
# search around people when the next step would actually enter their space.
start520=src[815].index('// Do not cut an occupied tile corner.')
end520=src[815].index('\n a.motion=0;return true\n}',start520)+len('\n a.motion=0;return true\n}')
line(816,src[815][:start520]+part('aisles520.js')+src[815][end520:])
edit(2924,'avoid383(a,target,step,dt)', 'avoid383(a,target,step,dt,goal,stop)')
# Never accept a step so close to a corner that freeStart314 considers it an
# embedded spawn on the next frame. Leave outdoor clearance alone.
edit(2924,'moveActor(a,sin(ang)*step,-cos(ang)*step,.303);','moveActor(a,sin(ang)*step,-cos(ang)*step,a.lot?.31:.303);')
