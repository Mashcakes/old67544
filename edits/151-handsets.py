# Models, store names and marks are presentation. Keep old device keys, OS
# discriminators, program keys, storage costs, cloud snapshots and deep links.
models151={
 'FruitPhone SE':'Orchard Seed','FruitPhone 14':'Orchard One','FruitPhone 16 Max':'Orchard Vista XL',
 'FruitPhone Mini':'Orchard Pip','FruitPhone 17 Pro':'Orchard Studio','FruitPhone Air':'Orchard Veil',
 'ClonePhone C12':'Cyan C12','ClonePhone Nova S':'Solara Nova S','ClonePhone Dot 9':'Reed Dot 9',
 'ClonePhone Flex Z':'Solara Flex','ClonePhone Road G':'Axle Road G','ClonePhone Poco L':'Cyan Pico',
 'ClonePhone One 12':'Forma One 12','ClonePhone Dot 10 Pro':'Reed Dot Pro','ClonePhone Nova Ultra':'Solara Nova Ultra',
 'ClonePhone Open 2':'Forma Open 2','Lenofo ThinkPadre':'Beacon Ledger 14',
 'Droid · Sumsong':'Arc OS · Solara','Droid · Gooble':'Arc OS · Reed','Droid · Motora':'Arc OS · Axle',
 'Droid · Shaomi':'Arc OS · Cyan','Droid · WonPlus':'Arc OS · Forma','Droid · Cyan':'Arc OS · Cyan',
 'FruitOS':'Orchard OS','FruitBook':'Orchard Folio','FruitPhones':'Orchard phones','FruitPhone':'Orchard phones',
 'WindowBox':'Harbor OS','FruitCloud':'Orchard Cloud','Droid Link':'Arc Link','Droid ':'Arc OS ',
 'Fruit Store':'App Grove','Clone Market':'Arc Market'
}
for n in (790,1549,1551,1579,1580):
 for orig,label in models151.items():
  if orig in src[n-1]:edit(n,orig,label)
# Matching art and names on the home screen, dock, store, and search results.
before(1579,part('marks151.js'))
edit(1580,'<button class="phone-icon ${tone}"','<button data-app="${esc(name)}" title="${esc(appTitle151(name))}" aria-label="${esc(appTitle151(name))}${count?\', \'+count+\' new\':\'\'}" class="phone-icon ${tone}"')
edit(1580,"false,o.library?'home':'grid'", "false,o.library||o.store?'home':'grid'")
edit(1580,'<span>${ic(icon,23)}${count?', '<span ${ink151(name)}>${logo151(name,icon)}${count?')
edit(1580,'</span><b>${esc(name)}</b></button>`\n}', '</span><b>${esc(appTitle151(name))}</b></button>`\n}')
edit(1580,'a[1].localeCompare(b[1]):rank(a[1])','appTitle151(a[1]).localeCompare(appTitle151(b[1])):rank(a[1])')
edit(1580,"foldText(name+' '+(tags[name]||''))", "keys151(name,tags[name])")
edit(1579,"foldText(k+' '+(programNotes[k]||''))", 'keys151(k,programNotes[k])')
edit(1579,'<i style="--logo:${k===\'Vylo\'?\'#152523\':libraryTones[k.charCodeAt(0)%6]}">${ic(i,22)}</i><div><strong>${esc(k)}</strong>', '<i ${ink151(k,k===\'Vylo\'?\'#152523\':libraryTones[k.charCodeAt(0)%6])}>${logo151(k,i)}</i><div><strong>${esc(appTitle151(k))}</strong>')
edit(1579,"o.want?esc(o.want):'Life in Palmera'", "o.want?esc(appTitle151(o.want)):'Life in Palmera'")
edit(1579,"o.want?'ON THIS PHONE':'LOCAL COLLECTION'", "o.want?appOn(o.want)?'ON THIS PHONE':'AVAILABLE TO GET':'LOCAL COLLECTION'")
edit(1579,'${ic(droid?\'clone\':\'fruit\',25)}','<i ${ink151(phoneMarket())}>${logo151(phoneMarket())}</i>')
edit(1579,'${ic(droid?\'clone\':\'fruit\',21)}','${ic(\'grid\',19)}')
edit(1579,'pcTitles[k][1]:k)', 'pcTitles[k][1]:appTitle151(k))')
edit(1579,'u.data.apps=u.data.apps.filter(n=>n!==k);',"u.data.apps=u.data.apps.filter(n=>n!==k);if(!u.pc&&u.data.pin===k)u.data.pin='';")
edit(1580,'.filter(([,k])=>a.apps.includes(k)).map(([,k])=>[k,k])','.filter(([,k])=>a.apps.includes(k)).map(([,k])=>[k,appTitle151(k)])')
# Only show uninstalled results during search. Enter on an installed icon
# opens it, Enter on an uninstalled result goes to its actual product page.
edit(1576,'el.hidden=!words.every(w=>el.dataset.find.includes(w))', "el.hidden=!!(el.dataset.download151&&!o.find.trim())||!words.every(w=>el.dataset.find.includes(w))")
edit(1576,"items.find(el=>!el.hidden)?.click()", "const e=items.find(el=>!el.hidden);if(e?.classList.contains('program-row'))e.querySelector('button:not(:disabled)')?.focus();else e?.click()")
edit(1580,'<div class="app-list">${apps}</div><div class="device-finance">', '<div class="app-list">${apps}</div>${searchStore151(tags)}<div class="device-finance">')
edit(1576, "(when>G.day?'Tomorrow · ':'')+clock(t.from)","(when>G.day?'Tomorrow · ':'')+usClock44(t.from)")
edit(1576,"'midnight':clock(t.to)", "'midnight':usClock44(t.to)")
edit(1580,'next?clock(mod(next.from,24)):clock(G.h)', 'next?usClock44(next.from):usClock44(G.h)')
# The weather tile used to launch a software store instead of the forecast.
edit(1579,"${action(()=>show('calendar',{day:G.day}))}><strong>${clock(G.h)}", "${action(()=>show('phone',{app151:'Daybreak'}))}><strong>${usClock44(G.h)}")
edit(1577,"let entries=[[", "let entries=[['sun','Daybreak',()=>show('phone',{app151:'Daybreak'})],[")
edit(1580,"const coreHome=['Camera'", "const coreHome=['Daybreak','Camera'")
edit(1580,"const homeApps=['App Grove','Arc Market','Devices','Camera','Internet','Loop','Beacon TV','Inventory','Life','Health','Safety','Parole','Settings']", "const homeApps=['App Grove','Arc Market','Devices','Camera','Internet','Loop','Beacon TV','Inventory','Life','Health','Safety','Parole','Settings','Transit','Daybreak']")
edit(1580,"if(o.store)return status+sub+catalogHome(o,u,pocketCatalog());", "if(o.app151)return native151(u,o,status);\n if(o.store)return status+sub+catalogHome(o,u,pocketCatalog());")
edit(1580,"action(()=>launchDownload('City news'))}>${pocketArt()}", "action(()=>show('phone',{app151:'Daybreak'}))} aria-label=\"Open Daybreak weather\">${sky151(now(),G.weather)}")
edit(1580,"const badge=G.town.orders.filter(isReady).length,weather=G.weather==='Rain'?'rain':G.h<6||G.h>19?'moon':'sun';", "const badge=G.town.orders.filter(isReady).length,weather=G.weather==='Rain'?'rain':solar85().height<0?'moon':'sun';")
edit(1180,'const [,haze,rain]=airMix72();return Math.max(2.5,breeze72(t)', 'const [,haze,rain]=t>now()+.01?air72[outlook72(Math.floor(t/4))]:airMix72();return Math.max(2.5,breeze72(t)')
edit(1580,"weather=G.weather==='Rain'?'rain':solar85().height<0?'moon':'sun'",'weather=skyIcon151(G.weather,solar85())')
edit(1579,"ic(G.weather==='Rain'?'rain':'sun',18)","ic(skyIcon151(G.weather,solar85()),18)")
edit(1580,'<button class="phone-weather"', '<button class="phone-weather ${skyMood151(now(),G.weather)}"')
after(1580,part('weather151.js'))
edit(286,'</style>',part('handset151.css')+'\n</style>')