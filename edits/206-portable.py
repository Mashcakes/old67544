# Only the packaged variant sets standalone206. This also covers a file
# opened in a sandbox, blob URL or offline webview instead of at file://.
section(528,'const offlineCopy=', 'null;', '''const standalone206=false;
const offlineCopy=standalone206?'<!DOCTYPE html>\\n'+document.documentElement.outerHTML:''')
after(528,part('audio206.js'))
for n,asset,tag in [(680,'speech','Speech audio'),(719,'vox','Voice instrument'),(719,'fm','FM'),(719,'cast','Cast')]:
 url="'/palmera-"+asset+".mp3'"
 edit(n,"fetch("+url+").then(r=>{if(!r.ok)throw Error('"+tag+"');return r.arrayBuffer()})",'audio206('+url+')')
section(1475,'async function downloadGame(e){','let cheats={}',part('portable206.js'))
edit(1476,'Save a standalone HTML copy for offline play','Full offline game · one HTML file with graphics, music and voices')
edit(1536,"${$('root')?'<a class=\"btn grow\" download=\"out-on-parole.html\" href=\"/out-on-parole.html\">'", "${'<a class=\"btn grow\" download=\"out-on-parole.html\" href=\"#\">'")
edit(1536,"+' Offline HTML</a>':''}","+' Offline HTML</a>'}")
edit(286,'</style>', '''#tools #download-game[aria-busy=true]{cursor:progress}#tools #download-game[aria-busy=true] svg{animation:studio-glow 1s infinite alternate}
</style>''')
