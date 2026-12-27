# Keep the haircut ID, pigments and underlying length independent. Old saves
# get their length from the existing cut, never a random style on restore.
before(811,part('hair241.js'))
edit(814,'return{chest110:', 'return{...readHead241(f,pal),chest110:')
edit(816,'const f=a.f,body=growth96(a,false),face=growth96(a,true);', 'const f=a.f,body=growth96(a,false),face=growth96(a,true);\n  grow241(a);')
edit(816,'const hair=f.beard!==p.f.beard||f.hair!==p.f.hair||f.streak!==p.f.streak||f.pal.hair!==p.f.pal.hair;\n const cut=hair?40:0;return {newItems,hair,cut,total:', 'const service=service241(f),hair=!!service,cut=service?.fee||0;return {newItems,hair,cut,service,total:')
edit(2601,'else hair3(f,Y,sw,simple);', 'else{hair3(f,Y,sw,simple);roots241(f,Y,simple)}')
edit(2617,'seatHair145(f,close,space);','seatHair145(f,close,space);if(close)roots241(f,0,false,true);')
# Preview the actual outcome. Only a completed service commits to the actor.
after(1535,part('groom241.js'))
edit(1535,"if(creation)html+=range('Forearm hair'", "if(creation)html+=select('Head hair growth',f.rate241||'steady',{off:'None',light:'Slow',steady:'Regular',fast:'Fast'},v=>{f.rate241=v;refresh()})+range('Forearm hair'")
edit(1535,"  html+='<p class=\"style-copy\">Cut, color and styling together · $40</p>'",'  html+=serviceCard241(f,refresh)')
edit(1535,"if(styleVenue(styleQuote(editModel)))return;const f=wearable96(editModel),{total,hair}=styleQuote(f),canStore=atShelf(),", "if(styleVenue(styleQuote(editModel)))return;const f=wearable96(editModel);if(salonOpen96())f.touch241=editModel.touch241;const {total,hair,service}=styleQuote(f),canStore=atShelf(),")
edit(1535,'if(!styleKeys.some(k=>JSON.stringify(p.f[k])', 'if(!hair&&!styleKeys.some(k=>JSON.stringify(p.f[k])')
edit(1535,"const duration=(hair?25:5)/60,subject=p;", """const duration=(service?.mins||5)/60,subject=p;
 if(hair&&(!place||!floorReady(L[p.lot],duration)))return toast('Choose an available chair with enough time before closing.');
 if(service)f.scalp241={...service.state};""")
edit(1535,"if(p.f.beard!==f.beard)p.f.shadow=f.beard?100:0;", "if(p.f.beard!==f.beard)p.f.shadow=f.beard?100:0;\n  if(service)p.f.scalp241={...service.state};")
edit(1535,"toast(cost.total?'Added to wardrobe · '+money(cost.total):'Look updated'", "toast(service?service.label+' · '+money(cost.total):cost.total?'Added to wardrobe · '+money(cost.total):'Look updated'")
edit(1535,"items.push(['Hair & styling',quote.cut])", "items.push([quote.service.label+' · '+quote.service.mins+' min',quote.cut])")
edit(1535,"styleQuote(editModel).total===total?changeLook():redraw(true)","styleQuote(editModel).total!==total?redraw(true):quote.service?guardTime(quote.service.mins/60,changeLook):changeLook()")
edit(1535,"return panel(o.owned?'My wardrobe':'Fitting room'", "return panel(salonOpen96()&&o.styleTab==='head'?'Salon':o.owned?'My wardrobe':'Fitting room'")
edit(1535,"esc(f.name)+' · '+short227(G.day),`<div class=\"note\">${here?", "esc(f.name)+' · '+short227(G.day,true),`${headCard241(f,here)}<div class=\"note\">${here?")
edit(1535,"btn('Find a salon',()=>openMap('salon'),'primary',!!G.heat,'pin')", "(salonOpen96()?btn('Salon services',()=>openLook(40),'primary',false,'spark'):btn('Find a salon',()=>openMap('salon'),'primary',!!G.heat,'pin'))")
edit(2741,'current().arg.model97||editModel;',"current().arg.model97||editModel;if(current().id==='look'&&salonOpen96())f=look241(f);")
edit(1549,'Get haircuts at a salon.', 'Hair grows overnight when biology is on. Choose your growth rate at creation. Check Head hair in Grooming for length, regrowth and your next visit. Trim new growth at a mirror or book time for a salon cut, color or extensions. Extensions add style length, not natural growth.')
edit(286,'</style>',part('groom241.css')+'\n</style>')
