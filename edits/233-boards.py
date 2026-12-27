# The paper grid is the same two rows of three as the physical props.
# Storage, a move and save/reload keep paper on the tagged furniture.
before(1963,part('boards233.js'))
edit(1042,'readPaper228(g,raw.paper228)', 'readPaper228(g,raw.paper228,raw.modern?.network?.album)')
edit(1095,'let raw={...G,duty159:', 'let raw={...G,paper228:savePaper233(),duty159:')
edit(1441,"if(u.id==='jotWrite228')bindWrite228(u.arg);", "if(u.id==='jotWrite228')bindWrite228(u.arg);if(u.id==='jots228'&&u.arg.f)bindBoard233(u);")
edit(2014,"'Stored · '+Math.round(f.condition)+'%'", "'Stored · '+Math.round(f.condition)+'%'+paperCount233(f)")
edit(2016,"'<p>Remove posted notes and photos before selling this piece.</p>'", "'<p>'+papers228(f).length+' / 6 spots used. Store to keep everything attached, or remove the notes and photos before selling.</p>'")
edit(1496,"'Garage: '+count+' of '+a.count+' bays filled.'", "movingPapers233(),'Garage: '+count+' of '+a.count+' bays filled.'")
edit(1549,'Peel it off to keep it in Jotpad.', 'Drag to rearrange the board, or use Shift and the arrow keys. Choose Move to carry a note to another surface. Peel it off to keep it in Jotpad. Stored furniture keeps its notes and prints.')
edit(286,'</style>',part('boards233.css')+'\n</style>')
