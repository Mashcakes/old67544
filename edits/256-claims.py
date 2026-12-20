# Tickets are real calendar obligations. Renewing, collecting or missing a
# claim updates the next deadline without leaving a duplicate personal event.
before(2022,part('ticket256.js'))
edit(1576,' addEvents227(day,add);', ''' for(const v of G.pawn249?.loans||[])if(v.due===day){
  const [open,close]=L.pawn.hours;
  add('claim:'+v.id,'Pawn ticket #'+v.id+' · '+info249(v)[0],'clock',open,close,'Redeem for '+money(v.amount+fee249(v))+' · Allow '+minutes256(v)+' min at Pawn Kings',()=>show('deal249',{v,mode:'slips'}),'pawn','due')
 }
 addEvents227(day,add);''')
edit(1550,'Check your claim slips in Inventory and return before closing on the date shown.', 'Check your claim slips in Inventory or Calendar. Allow time to finish at the counter before closing. A closed ticket shows any fees you paid. If an unclaimed item is still on the shelf, use the ticket to find its exact tag. Phones are wiped on release.')
edit(286,'</style>',part('ticket256.css')+'\n</style>')
