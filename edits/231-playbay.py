# Two small original games, one install per device. Scores and suspended
# boards follow the resident, not the screen or the shared phone account.
after(1061,'if(v.play231)a.play231=readPlay231(v.play231);')
edit(1577,"['grid','Tally',()=>launch230('Tally')]", "['grid','Tally',()=>launch230('Tally')],['play','Playbay',()=>launch230('Playbay')]")
edit(1579,"const terms151={", "const terms151={Playbay:'play bay games puzzle night line logic postcard pairs arcade memory daily match flashback',")
edit(1579,'const marks151={', '''const marks151={
 Playbay:['#853bef','#3c21aa','<circle cx="24" cy="23" r="15" fill="#fc8a77"/><path fill="#ffc879" d="M11 17h26a15 15 0 0 0-26 0Z"/><path d="M4 31l11-5 10 4 9-3 10 3v8H4z" fill="#5e45cb"/><path d="M19 14l14 9-14 9z"/><path d="M7 34l10-2 10 3 8-2 6 1m-30 4 8-2 9 3 7-2" stroke="#6fffee" stroke-width="2.2" fill="none"/>'],''')
edit(1579,"Tally:['grid','Tally Desk'", "Playbay:['play','Playbay',.74,'Night Line & Postcard Pairs','logic','Daily games'],\n Tally:['grid','Tally Desk'")
edit(1579,'const programGroups={',"const programGroups={\n 'Games':['Playbay'],")
edit(1579,'const programNotes={',"const programNotes={Playbay:'Night Line & Postcard Pairs',")
edit(1579,'const maker230={',"const maker230={Playbay:'Flashback Interactive',")
edit(1579,'const sizes230={',"const sizes230={Playbay:.288,")
edit(1579,"['All','City','Money','Life','Installed']", "['All','Games','City','Money','Life','Installed']")
edit(1579,"Games:['racing']", "Games:['Playbay','racing']")
edit(1579,"const more=k==='Tally'?", "const more=k==='Playbay'?'Light up the grid or pair up illustrated postcards. A new challenge arrives every morning. Pick up where you left off on another device using the same resident.':k==='Tally'?")
edit(1579,'body=info?about230(u,k):tally230(u,o);', "body=info?about230(u,k):k==='Playbay'?playbay231(u,o):tally230(u,o);")
edit(1580,"V.program83=o=>{", "V.program83=o=>{\n if(o.key==='Playbay')return panel('Playbay','',playbay231(handUnit(true),o),'','','play');")
edit(1580,'const [s,name,color]=apps[k],live=o.windows83[k];', "const [s,name,color]=apps[k],live=o.windows83[k],logo=k==='jotpad'?'Jotpad':k==='calendar'?'Calendar':k;")
edit(1580,"${marks151[k]?'mark230':''}\">${marks151[k]?logo151(k,s):ic(s,23)}", "${marks151[logo]?'mark230':''}\">${marks151[logo]?logo151(logo,s):ic(s,23)}")
edit(1969,'${deviceDesk(f)}', '''${home&&f.k==='arcade'?tile('play','Playbay','Daily games · Flashback cabinet',()=>visit231(f),'',!!p.q.length||f.condition<=0||outage114()===1):''}${deviceDesk(f)}''')
before(2060,part('board231.js')+'\n'+part('art231.js')+'\n'+part('playbay231.js'))
edit(700," if(k==='paper228')", """ if(typeof k==='string'&&k.startsWith('bay231:')){
  if(!opt.ui221)return true;
  const f=k.slice(7),g=opt.ui221;
  const notes=f==='clear'?[392,493.88,587.33,783.99]:f==='pair'?[493.88,659.26]:f==='light'?[523.25]:f==='flip'?[329.63]:[246.94];
  notes.forEach((n,i)=>brush221(n,g*(notes.length===1?.045:.061),i?.26:.16,0,i*.081,n));return true
 }
 if(k==='paper228')""")
after(1446,"if($('grid231')){const a=u.arg;delete a.peek231;paint231(p.play231.games[a.game231][a.mode231],a)}")
after(3074,"if($('grid231')&&key231(e))return;")
edit(1549,'Open its store to pause, resume or cancel.', 'Open its store to pause, resume or cancel. In Games, install Playbay for two daily boards and shorter practice rounds. Each resident can continue on another device or a home arcade cabinet.')
edit(286,'</style>',part('playbay231.css')+'\n</style>')
