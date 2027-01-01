# The score is a separate touch target, not a remap of the City Record
# command or cruise. The native phone, planner and rewards keep their owners.
after(1580,part('free677.js'))
edit(286,'</style>',part('free677.css')+'\n</style>')
edit(1577,"['calendar','Planner',()=>openPlanning272()]", "['calendar','Planner',()=>openPlanning272()],...(G?.parole?.free?[['trophy','Free Life',()=>show('free677')]]:[])")
edit(1579,"const builtIn=n=>n==='Parole'", "const builtIn=n=>n==='Free Life'?!!G?.parole?.free:n==='Parole'")
edit(1579,"const terms151={Cloud:","const terms151={'Free Life':'score productivity wishes goals aspiration rewards live tools perks planner city record',Cloud:")
edit(1579,"const marks151={Planner:","""const marks151={'Free Life':['#10b895','#045261','<circle cx="24" cy="24" r="15.25" stroke="#b3fce6" stroke-width="3.5" fill="none" stroke-dasharray="79 28" stroke-dashoffset="-8"/><path d="m15 23 7 7L38 13" stroke="#fff" stroke-width="4.5" fill="none"/><circle cx="38" cy="13" r="3.4" fill="#ffe596"/>'],Planner:""")
edit(1580,"'Reminders','Planner','Plans'];", "'Reminders','Planner','Plans','Free Life'];")
edit(1580,"app==='day308'?'Planner'", "app==='free677'?'Free Life':app==='day308'?'Planner'")
edit(1604,"()=>{if(p.xp>=d[1]&&!perk(k)){p.xp-=d[1];p.perks.push(k);Sound.play('win');redraw(true)}}", "()=>{if(redeem677(k))redraw(true)}")
edit(2105,"const record=supervised219()?'CaseLink · Parole':'City record';", """const score=!!G.parole.free,record=score?(powerState673()||'Free Life score'):supervised219()?'CaseLink · Parole':'City record';
 const command=score?'@score677':'@cityRecord';if(status.dataset.key!==command)status.dataset.key=command;""")
edit(2105,"const title=record+(boundTo('@cityRecord')?", "const title=score?record:record+(boundTo('@cityRecord')?")
edit(3037,"if(k==='@cityRecord')return show('file');", "if(k==='@score677')return show(G.parole.free?'free677':'file');\nif(k==='@cityRecord')return show('file');")
edit(3037,"'[',']','@cityRecord','@cruise517'", "'[',']','@cityRecord','@score677','@cruise517'")
edit(1551,"<h2>Phone controls</h2>", "<h2>Free Life</h2><p>Once free, select the score or open Free Life on your phone. Paid work, skills, wishes and achievements increase your score. The score unlocks live planning tools and is never spent. Use aspiration points for permanent perks. A reminder helps you plan a wish, but only doing it counts. The file icon opens City record. While under supervision, your standing opens CaseLink.</p><h2>Phone controls</h2>")
