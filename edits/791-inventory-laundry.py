# Shared state, shared volume calculation. Folding changes only fabric bulk,
# never the weight, pocket contents, identity, or the size of the container.
unique690('function stock706(){',part('fold791.js')+'\nfunction stock706(){')
unique690('const bulk727=q=>cuts727[q.k].space+', 'const bulk727=q=>packed791(q,cuts727[q.k].space)+')
unique690('function pieceSize706(q){return capacity706(q.k,piece706(q))+', 'function pieceSize706(q){return packed791(q,capacity706(q.k,piece706(q)))+')
unique690("if(q?.t==='layer727'){const n=cuts727[q.k].space;return n>2?", "if(q?.folded790)return space699({q})<=1?[1,1]:[2,1];\n if(q?.t==='layer727'){const n=cuts727[q.k].space;return n>2?")
unique690("v.fiber==='shell'?'Rain resistant':''].filter(Boolean).join(' · ')", "v.fiber==='shell'?'Rain resistant':'',(q.condition??100)+'% condition',status791(q)].filter(Boolean).join(' · ')")
unique690("look?pocketCap706(q)+' pockets':''].filter(Boolean).join(' · ')", "look?pocketCap706(q)+' pockets':'',look?status791(q):''].filter(Boolean).join(' · ')")
unique690("const q={k,copy:t.id,own:p.id};\n return {ref:'gear706:'", "const q={t:'piece706',k,copy:t.id,own:p.id};\n return {ref:'gear706:'")
unique690("if(!a||!to)return refuse707(o,'That is out of reach.');", """if(!a||!to)return refuse707(o,'That is out of reach.');
 if(heldByWasher791(a.q)||to.coat706&&(heldByWasher791(to.coat706)||to.coat706.folded790))return refuse707(o,'Unload or unfold the clothes first.');""")
unique690("const t=slotType651(dest),reject=msg=>{no(msg);return true};", """const t=slotType651(dest),reject=msg=>{no(msg);return true};
 if(heldByWasher791(a.q))return reject('Unload the machine first.');
 if(t==='box'&&m?.coat706&&(heldByWasher791(m.coat706)||m.coat706.folded790))return reject('Unload or unfold the clothes first.');""")
unique690("if(a.type==='unit699')acts+=options699(o,a,m);", "if(a.type==='unit699')acts+=options699(o,a,m);\n acts+=careActions791(o,a,m);")
unique690("if(a.box&&a.type==='item')acts+=route699(o,a,m);", "if(heldByWasher791(a.q))acts=careActions791(o,a,m);\n else if(a.box&&a.type==='item')acts+=route699(o,a,m);")
unique690("${avatar707(o)}${grid727(o)}<h4 class=\"cap707\">Hands", "${avatar707(o)}${grid727(o)}${laundryButton791()}<h4 class=\"cap707\">Hands")
unique690("${icon707(a)}<b>${esc(txt)}</b>${size}","${icon707(a)}<b>${esc(txt)}</b>${size}${corner791(a)}")
unique690("${m.spot?.pack?tile707(o,read651(o,'packup:')", "${wardrobe711(m)?foldRow791(o,m):''}${m.spot?.pack?tile707(o,read651(o,'packup:')")
# Keep the existing controls for machines, detergents, air drying and costs.
region711('V.linen79=o=>{','  if(!load&&machine)b+=machinePanel218(machine,ids);',part('linen791.js')+'\n')
unique690('Fold this load to put it back in your closet.', 'Fold the dry load to free up storage space.')
unique690("if(!ids.length)b+='<p>Select up to four pieces to wash or dry.</p>';\n  else if(!load||sink){", "if(ids.length&&(!load||sink)){")
unique690("}else if(!load)b+='<p>Get a second outfit before washing this one.</p>';", "}else if(!load)b+='<p>Take off the pieces you want to wash in Inventory.</p>';")
unique690('!load&&(machine||sink))b+=soapPanel218();','!load&&(machine||sink)&&ids.length)b+=soapPanel218();')
unique690("btn('Back',back)+btn('Change outfit',()=>openLook(),'grow',disabled,'shirt'),'narrow','shirt'", "btn('Back',back)+btn('Inventory',()=>clothesGrid791(),'grow',disabled,'bag'),'narrow','shirt'")
edit(286,'</style>',part('care791.css')+'\n</style>')
