# Reserve n* for syndicated originals. Never reassign a b* episode, change
# the six user-cast releases or award a Founders fee for watching a series.
edit(1580,'const channels43=[',part('programs69.js')+'\n'+part('slate69.js')+'\nconst channels43=[')
edit(1580,'function program43(key){',"function program43(key){\n if(key[0]==='n')return episode69(key);")
edit(1580,'function programKey56(k){','function programKey56(k){\n if(format69.test(k))return true;')
edit(1092,'g.modern=readModern(raw.modern);','g.modern=readModern(raw.modern);checkGuide69(g);')
edit(1580,'function cast54(f,faces=production54(pilot57(f.key))?.faces||printCast54(G,f.key)){', '''function cast54(f,faces){
 if(f.lines)return cast69(f);
 faces??=production54(pilot57(f.key))?.faces||printCast54(G,f.key);''')
edit(1580,'function printArt55(f){','function printArt55(f){\n if(f.lines)return print69(f);')
edit(1580,"${format==='Series'?'S'+(f.week+1)+' E'+(f.ep+1):f.minutes+' min'}", "${format==='Series'?'S'+((f.season??f.week)+1)+' E'+(f.ep+1):f.minutes+' min'}")
edit(1580,'function broadcastTile43(o){return `<div class="posters43">${[0,1].map(i=>poster43(o,program43(takeKey43(i))))', 'function broadcastTile43(o){return `<div class="posters43">${drops69(week69()).slice(0,2).map(f=>poster43(o,f))')
section(1580,'V.beacon=o=>{'," return panel('Beacon TV',beaconDevice43(o),body,",part('catalog69.js')+'\n')
edit(1580,'<p>${synopsis}</p>${billing54(o.key)}', '<p>${synopsis}</p>${f.lines?byline69(f):billing54(o.key)}')
edit(1580,"if(f.series)body+='<h3>Season '", "if(f.lines)body+=guide69(f,o);else if(f.series)body+='<h3>Season '")
edit(1580,'if(playRestriction43(o)||f.premium', 'if(f.lines&&!released69(G,f.key)||playRestriction43(o)||f.premium')
edit(1580,'(f.series?24:32)*(1-start)', '(f.lines?f.beats69*3.9:f.series?24:32)*(1-start)')
edit(1580,'key:f.series&&f.ep<3?takeKey43(f.id,f.ep+1,f.week):f.key,device:', 'key:next69(f),device:')
edit(1580,"k==='r'&&m.at<2/3", "k==='r'&&m.at<cutAt69(m)")
edit(1580,'canChoose=m.at<2/3;', 'canChoose=m.at<cutAt69(m);')
edit(1580,'function cue43(m,beat=Math.min(5,Math.floor(m.at*6)),pick){', '''function cue43(m,beat=Math.min((m.beats69||6)-1,Math.floor(m.at*(m.beats69||6))),pick){
 if(m.lines)return cue69(m,beat);''')
edit(1580,'t*6-c.beat','t*(m.beats69||6)-c.beat')
edit(1580,'function renderFilm43(q){',part('sets69.js')+'\nfunction renderFilm43(q){\n if(q.live.beacon.lines)return showSet69(q.live.beacon);')
edit(1551,'The audience can try another ending without changing your recording.</p>', 'The audience can try another ending without changing your recording.</p><p>Beacon adds new films and series each city week. Look for the next episode date on the season list. Browse past weeks under Films or Series. Each city has its own lineup. A series may finish, be renewed or be canceled. These shows are separate from your Founders Film Set roles.</p>')
edit(286,'</style>',part('slate69.css')+'\n</style>')