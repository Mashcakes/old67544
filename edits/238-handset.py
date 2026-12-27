# Separate player actions from software. Migrate only obsolete package names;
# the inventory, character, checklists and all associated progress stay intact.
after(1573,part('pocket238.js'))
edit(1573,"days[(G.day-1)%7]+' '+clock(G.h)","long227(G.day)+' · '+clock(G.h)")
edit(1573,"${tile('clock','Pass time'", "${tile('user','Player & household','Inventory, life, equipment and progress',()=>show('player238'))}${tile('clock','Pass time'")
edit(1578,'return entries}',"return entries.filter(e=>!retired238(e[1]))}")
edit(1577,"['camera','Camera',()=>show('cityCamera')]", "['camera','Camera',()=>show('cityCamera')],['folder','Photos',()=>show('phone',{app151:'Photos'})],['clock','Clock',()=>show('phone',{app151:'Clock'})]")
edit(1577,"'Health',()=>show('health',{})", "'Health',()=>show('phone',{app151:'Health'})")
edit(2423,'V.health=o=>{',"V.health=o=>{\n if(o.portal238)return panel('Medical bills','Mercy Health · '+dateLabel237(G.day,handUnit()),billView(recordOf(p)),btn('Back',back,'fill'),'narrow','care');")
edit(1577,"'Interests',()=>show('interests')", "'Interests',()=>show('phone',{app151:'Interests'})")
edit(1579,'const appNames151={',"const appNames151={Interests:'Outings',")
edit(1577,"['file','Jotpad',()=>show('jots228')]", "['file','Jotpad',()=>show('jots228')],['cloud','Cloud',()=>show('myCloud',{pc:false})]")
edit(1580,"'Jotpad','Daybreak'", "'Jotpad','Daybreak','Cloud'")
edit(1579,"['phone','Devices',()=>show('devices')],...entries.filter",'...entries.filter')
edit(1579,"['Wait','Saves','My ride','Transit']", "['My ride','Transit']")
edit(1579,'(!pc||own(pcTitles,n))','(pc?own(pcTitles,n):!retired238(n))')
edit(1579,'own(pc?pcTitles:sizes230,k)&&!installed.has(k)','own(pc?pcTitles:sizes230,k)&&(pc||!retired238(k))&&!installed.has(k)')
edit(1579,'if(seen.has(k)||!u.pc&&builtIn(k))continue;', 'if(seen.has(k)||!u.pc&&(builtIn(k)||retired238(k)))continue;')
edit(1579,"const appTitle151=k=>k==='Map'?", "const appTitle151=k=>k==='Photos'&&handUnit().model.os==='droid'?'Gallery':k==='Map'?")
edit(1579,'const terms151={',"const terms151={Clock:'clock timer alarm reminder date time',Photos:'photos gallery images pictures album camera roll wallpaper',")
edit(1579,'const marks151={',"""const marks151={
 Cloud:['#3e9fff','#1749c8','<path d="M14 36a9 9 0 0 1-1-18 12 12 0 0 1 23 3 7.6 7.6 0 0 1-1 15Z"/><path d="M24 32V19m-6 6 6-6 6 6" fill="none" stroke="#3180f2" stroke-width="2.8"/>'],
 Photos:['#fff','#e5eefa',Array.from({length:8},(_,i)=>`<ellipse cx="24" cy="13.9" rx="5.9" ry="9.4" fill="${['#ff9a11','#ffc400','#6fc939','#13bfaf','#3084ff','#925ae3','#e3419c','#ff5235'][i]}" fill-opacity=".84" transform="rotate(${i*45} 24 24)"/>`).join('')+'<circle cx="24" cy="24" r="3.6" fill="#fff"/>'],
 Clock:['#263040','#0c1119',''],""")
edit(1579,'const date=name===\'Calendar\'?',"const date=name==='Clock'?face238():name==='Calendar'?")
edit(1580,"'Beacon TV','Inventory','Life','Health'", "'Beacon TV','Photos','Clock','Health'")
edit(1580,"'Play Market','Devices','Camera'", "'Play Market','Camera'")
edit(1580," const routes=[['book','City guide',()=>show('guide',{tab:'controls'})],['pause','Pause',()=>show('pause')]];\n const list=entries.concat(routes)"," const list=entries.slice()")
edit(1580,"<div class=\"device-finance\">${btn(money(G.cash)+' cash',()=>launchDownload('Bank'),'small',false,'money')}${btn('City guide',routes[0][2],'small',false,'book')}${btn('Pause',routes[1][2],'small',false,'pause')}</div>",'')
edit(1580,"typeof k==='string'&&k.length<39", "typeof k==='string'&&k.length<39&&!retired238(k)")
edit(1580,"pin:name106(text(x?.pin,'',38))", "pin:retired238(x?.pin)?'':name106(text(x?.pin,'',38))")
edit(1580,"const content=name==='Emergency'?", "const content=name==='Clock'?clock238(u):name==='Photos'?photos238(u):name==='Interests'?outings238(u):name==='Health'?clinic238(u):name==='Emergency'?")
edit(1580,'${esc(name)}</strong><button aria-label="Put phone away"', '${esc(appTitle151(name))}</strong><button aria-label="Put phone away"')
# Local preferences, not a second time source. A wallpaper points at one
# saved photo, never a second data URL in the save or in a cloud backup.
edit(1580,'return {limit225:!!x?.limit225,',"return {wall238:text(x?.wall238,'',90),date238:valid(x?.date238,['system','month','day','iso'],'system'),limit225:!!x?.limit225,")
edit(1580,"const keys170=['wifi170'", "const keys170=['date238','wall238','wifi170'")
edit(1580,"$('panel').style.setProperty('--light170'", "const wallpaper=wall238(u);$('panel').style.setProperty('--wall238',wallpaper?`url(${wallpaper.photo})`:'none');if(wallpaper)$('panel').classList.add('personal238');\n $('panel').style.setProperty('--light170'")
edit(1580,"'Home screen','grid',violet,wallpapers[a.paper]", "'Home screen','grid',violet,wall238(u)?'Photo':wallpapers[a.paper]")
edit(1580,"${action(()=>set('paper',i))}", "${action(()=>{a.wall238='';set('paper',i)})}")
edit(1580,'aria-pressed="${i===a.paper}"','aria-pressed="${!wall238(u)&&i===a.paper}"')
edit(1580,"group((d?toggle('dense'", "group(row('Photo wallpaper','camera',teal,wall238(u)?'On':'',()=>show('phone',{app151:'Photos'})))+group((d?toggle('dense'")
edit(1580,"toggle('clock170','24-hour clock','clock',violet))+", "toggle('clock170','24-hour clock','clock',violet))+group(pick('date238','Date format',{system:'Device default',month:'Month first',day:'Day first',iso:'Year first'})+detail('Today',dateLabel237(G.day,u)),'Date & time')+")
edit(1580,"${btn('Download',download,'small',false,'download')}","${btn('Post to Loop',()=>show('post43',{photo:item.caption}),'small',false,'chat')}${btn(wall238(handUnit())===item?'Remove wallpaper':'Use as wallpaper',()=>toggleWall238(item),'small',false,'phone')}${btn('Download',download,'small',false,'download')}")
edit(1580,"if(i>=0)album.splice(i,1);for(const t of web43().posts)","if(i>=0)album.splice(i,1);for(const a of [...Object.values(G.modern.phones),web43().fruit.copy,web43().droid.copy])if(a?.wall238===item.caption)a.wall238='';for(const t of web43().posts)")
edit(1580,"btn(item?'All photos':'Camera',()=>{if(!item)back();", "btn(item?'All photos':ui.at(-2)?.id==='cityCamera'?'Camera':'Back',()=>{if(!item)back();")
edit(1580,'<figcaption>${esc(t.caption)}</figcaption>', '<figcaption>${caption237(t)}</figcaption>')
# Date styles follow the viewing OS. Show the year and weekday in histories;
# keep short, relative dates on small widgets and conversation previews.
edit(941," if(full)return day+', '+m+' '+k+', '+y;\n const wd=day.slice(0,3),month=m.slice(0,3);", """ const wd=full?day:day.slice(0,3),month=full?m:m.slice(0,3),order=u.data.date238;
 if(order==='iso')return wd+' · '+iso227(n);
 if(order==='day'||!u.pc&&u.model.os==='droid'&&order!=='month')return wd+', '+k+' '+month+' '+y;
 if(full||order==='month')return wd+', '+month+' '+k+', '+y;""")
edit(941,"return !u.pc&&u.model.os==='droid'?wd+', '+k+' '+month+' '+y:wd+', '+month+' '+k+', '+y", "return wd+', '+month+' '+k+', '+y")
edit(1580,'${u.model.line} · ${short227(G.day)}</small>', '${dateLabel237(G.day,u)}</small>')
edit(1579,"${days[mod(G.day-1,7)]} / ${short227(G.day)}", "${days[mod(G.day-1,7)]} · ${handUnit().model.line.split(' · ')[0]}")
edit(1580,"days[(G.day-1)%7]+' / '+short227(G.day)","days[(G.day-1)%7]+' · Agenda'")
edit(1580,"const day=days[mod(G.day-1,7)],clock83=`<button class=\"time83\"", "const clock83=`<button class=\"time83\" title=\"${dateLabel237(G.day,u,true)}\"")
edit(1580,"<span>${day.slice(0,3)} · ${short227(G.day)}</span>${time170(u)}", "<span>${dateLabel237(G.day,u)}</span>${time170(u)}")
edit(1580,'${messageStamp(v)}</small>',"${dateLabel237(v.day,handUnit(!!workspace83()))}${v.hour>=0?' · '+plannerClock227(v.hour):''}</small>")
edit(1580,"short227(copy.day)+' · '+clock(copy.hour)", "dateLabel237(copy.day,u)+' · '+deviceTime237(copy.hour,u)")
edit(1580,"const time214=t=>(forDay(t)>G.day?'Tomorrow · ':'')+usClock44(t)","const time214=t=>(forDay(t)>G.day?(forDay(t)===G.day+1?'Tomorrow':short227(forDay(t)))+' · ':'')+plannerClock227(t)")
edit(1580,'#${v.id} · ${short227(forDay(v.at))}', '#${v.id} · ${dateLabel237(forDay(v.at),handUnit(!!workspace83()))} · ${plannerClock227(v.at)}')
edit(2188,"const when106=t=>''+short227(forDay(t.at))+' · '+usClock44(t.at)","const when106=t=>dateLabel237(forDay(t.at),handUnit())+' · '+plannerClock227(t.at)")
edit(1580,"const stamp=focus?`${forDay(t)>G.day?'Tomorrow':'Today'} · ${usClock44(t)}`:'Now · '+usClock44(G.h);", "const stamp=dateLabel237(forDay(t),handUnit())+' · '+plannerClock227(t);")
for old,new in [('i?usClock44(t):\'Now\'',"i?plannerClock227(t):'Now'"),("i?usClock44(t).replace(':00','')", "i?(handUnit().data.clock170?clock(t):usClock44(t).replace(':00',''))"),('usClock44(sky.rise)','plannerClock227(sky.rise)'),('usClock44(sky.set)','plannerClock227(sky.set)')]:edit(1580,old,new)
edit(1551,'Open your phone → Camera.', 'Pause → Player & household holds your inventory, wardrobe, needs and game progress. On the phone, Clock lists upcoming Calendar alerts. Set the date format under Settings → Display. Choose a picture from Photos or Gallery as your wallpaper. Open your phone → Camera.')
edit(286,'</style>',part('pocket238.css')+'''
@media(max-width:750px),(max-height:485px){.desk83 .icons83{grid-template-columns:repeat(auto-fit,minmax(65px,1fr));overflow-y:auto;max-height:calc(100% - 20px);scrollbar-width:thin}.desk83 .icons83 .item83{width:100%;max-width:78px;overflow-wrap:anywhere}.desk83 .menubar83 strong{display:none}}
@media(max-width:448px){.desk83 .taskbar83 .time83{display:flex;padding:0 2px;gap:2px}.desk83 .taskbar83 .time83 span{font-size:9.5px}.desk83 .menubar83 .time83{font-size:10px;gap:5px;padding:0 3px}.desk83 .menubar83 .time83 span{font-size:10px}.desk83 .taskbar83 .shortcuts83{mask-image:linear-gradient(90deg,black 91%,transparent)}}
</style>''')