# Navigation uses in-game pages only. Each open tab owns its own past and
# future. Bookmarks and the bounded city history already live in readWeb43.
section(1580,'function netSearch43(', 'function mark43(',part('browser84.js'))
section(1580,'V.internet=o=>{', "document.addEventListener('keydown',e=>{if(e.target?.id==='find43'",part('web84.js'))
edit(1580,"if(e.target?.id==='find43'&&current()?.id==='internet'&&e.key==='Enter'){e.preventDefault();netSearch43(current().arg)}", "if(current()?.id!=='internet')return;const o=current().arg;if(['find43','query84'].includes(e.target?.id)&&e.key==='Enter'){e.preventDefault();netSearch43(o,e.target.value)}else if(e.altKey&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step84(o,e.key==='ArrowLeft'?-1:1)}")
edit(1580,"if(k==='social')return timeFact('My feed',follow43().length+' following')+timeFact('Activity',web43().unread+' new');", "if(k==='social')return feed43().filter(t=>!t.story).slice(0,3).map(t=>loopCard43(t,pc)).join('');")
edit(1580,"if(k==='local')return townNews43();", "if(k==='local')return forecastCard72()+townNews43();")
edit(1580,"if(k==='bank')return timeFact('Available cash'", "if(k==='maps')return [homeLot(),L.clinic,L.college,L.pier,L.stadium].map(l=>row(l.n,district(l.x,l.z)+' · '+hoursLabel(l),()=>openMap(l.id),'pin')).join('');\n if(k==='city')return row('City services','Permits, forms and local programs',()=>show('municipal'),'file')+row('Palmera Daily','City report & forecast',()=>show('news'),'sun');\n if(k==='bank')return timeFact('Available cash'")
edit(1439,'inner83=keep?', 'inner83=keep?') if False else None
edit(1441,"if($('desktop83'))bindDesktop83(u,inner83);", "if($('desktop83'))bindDesktop83(u,inner83);if(u.id==='internet')bindBrowser84();")
edit(1551,'<h2>Computers</h2>','<h2>PalmeraNet</h2><p>Enter a city address such as jobs.pcity, or search for places, people, posts and cars. Each tab has its own back and forward history. Use the star to keep a site. Saved sites and history are shared with your other devices. All results are local to your simulated city, including in the offline game.</p><h2>Computers</h2>')
edit(286,'</style>',part('browser84.css')+'\n</style>')