# Hardware service still runs at the existing counter. Keep the requested
# backup by identity, not the account's latest pointer at the end of a shift.
edit(1579,'function serviceInstall(label,cost,finish,dest,arg){','function serviceInstall(label,cost,finish,dest,arg,ready379=null){')
edit(1579,'if(p.lot!==shop.id||!spend(cost,label))return;finish();','if(p.lot!==shop.id||ready379&&!ready379()||!spend(cost,label))return;finish();')
edit(1579,'if(spares.length){\n  body+=\'<h3>Spare phones', "if(o.setup379?.id===u.id)body+=receipt379(u,o.setup379);\n if(spares.length){\n  body+='<h3>Spare phones")
section(1580,'function restoreChoice43(o,u,m){','function photoShelf43()',part('setup379.js'))
section(1580," const info=o.trade?'Your phone, accessories, apps and local Satchel files",'const bassTone81=', ''' return setup379(o,u,m,value,cost,pair)
};''')
edit(286,'</style>',part('setup379.css')+'\n</style>')
edit(1550,'For a cross-platform copy, send just the print through Satchel.', 'For a cross-platform copy, send just the print through Satchel. At a tech counter, open Apps & data to choose a compatible backup, a Nimbus list for the new store or a fresh start. Keep the old phone if you still need its local files.')
