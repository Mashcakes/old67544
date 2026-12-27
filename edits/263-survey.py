# Share the window and fixture tests with the actual interior. The overlay
# never substitutes a second floor record or a second inventory.
after(1978,part('survey263.js'))
edit(2453,'function clearSill87(x,s,w,side=false){\n for(const f of roomFurniture()){','function clearSill87(x,s,w,side=false,fs=roomFurniture()){\n for(const f of fs){')
edit(2649,'function partition199(f,pos){','function partition199(f,pos){\n if(p.q[0]?.live?.demolition263&&takeDown263(f,p.q[0]))return;')
edit(1550,'Bring the household to that floor for installation.', 'Choose Select to measure distances, see the clear windows and trace routes. In Finish, pick one tile and choose Fill room to stop at partitions and doorways. Keep a service aisle in front of appliances and leave a wall pocket beside sliding doors. Visit that floor to start installation.')
edit(286,'</style>',part('survey263.css')+'\n</style>')