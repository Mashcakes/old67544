# Free Life is the resident's planner, not another doorway to county records.
# Keep the standard device navigation. Remove the actions, not just the icons.
edit(1580,"bar308(u,title,key305('file','City record',()=>show('file')))","bar308(u,title)")
edit(1580,"""<div class="set677">${row677('file','City record','Licences, fines and case history',()=>show('file'))}</div>""",'')
edit(1580,'if(!G.parole.free)return V.file({});','if(!G.parole.free)return V.phone({});')
edit(3037,"if(k==='@score677')return show(G.parole.free?'free677':'file');", "if(k==='@score677')return G.parole.free&&show('free677');")
# Search uses the same terms for installed apps and for store results. Don't
# install anything, change badges or alter the Fines & reports app itself.
edit(1579,"'Free Life':'score productivity wishes goals aspiration rewards live tools perks planner city record'", "'Free Life':'score productivity wishes goals aspiration rewards live tools perks planner','Fines & reports':'city fines city records'")
edit(1551,'The file icon opens City record. While under supervision, your standing opens CaseLink.', 'While under supervision, your standing opens CaseLink instead.')
edit(1551,'The top-left card opens your city record.', 'The top-left card shows your Free Life score or case standing.')
edit(1549,'Open the city record (top left)', 'Open Fines &amp; reports or press K on foot')
edit(1549,'Pay in full or in installments in Fines & reports or the city record (top left).', 'Use Fines &amp; reports to pay in full or in installments. Choose City record there to review your points and fines.')
edit(1542,"['Top left · K on foot','City record / CaseLink']", "['Top left','Free Life score / CaseLink'],['K on foot','City record / CaseLink']")
