# Display preferences are not simulation flags. Reuse the same urgent
# physical thresholds as the existing feelings system; no extra drain.
edit(674,'tips:true,bubbles:true','tips:true,compact443:false,bubbles:true')
after(676,"if(typeof opt.compact443!=='boolean')opt.compact443=false;")
edit(1536,"['On-screen information',['tips'", "['On-screen information',['compact443','Compact needs HUD','Use icons instead of labels. Tap Needs on the HUD to switch while playing.'],['tips'")
edit(1536,'  state[k]=v;',"  state[k]=v;if(k==='compact443')hudTimer=0;")
edit(1115,"const urgent=['bladder','food','energy','water'].includes(k)&&n[k]<12;",'const urgent=urgent444(k,n[k]);')
edit(3011," for(const g of deck.daily)level443(g,g.k==='stress'?p.bio.stress:p.need[g.k]);",' signals444(deck);')
before(3011,part('signals444.js'))
# A physical shortcut is optional. Do not steal a bound game key or open
# Life, close a conversation, consume an item or advance the clock.
edit(1542,"['l','Life'],['u','Household']", "['l','Life'],['@needs444','Toggle compact needs HUD'],['u','Household']")
edit(1542,'function mappedShortcut(k){',"function mappedShortcut(k){\n if(k==='@needs444')return fold444();")
edit(3066,'Sound.init();if(b.dataset.wake292)',"Sound.init();if(b.id==='size443')return fold444();if(b.dataset.wake292)")