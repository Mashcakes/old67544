# Satchel uses the existing archive engine and disk volumes. Do not rename
# the IndexedDB database: older households have their only copies in it.
for line265 in (666,1476,1536,1550,1565,1567,1577,1579,1580):
    edit(line265,'PalmZip','Satchel')
for line265 in (1550,1565,1567):
    edit(line265,'.palmzip','.bag')
edit(1536,'profiles zip palmzip json','profiles bag satchel zip json')
edit(1567,"const format260='palmera-palmzip',", "const isBag265=x=>x?.format===format260||x?.format==='palmera-palmzip',format260='satchel-bag',")
edit(1567,'if(x?.format===format260)', 'if(isBag265(x))')
edit(1567,'if(index?.format!==format260||', 'if(!isBag265(index)||')
edit(1567,'accept=".bag,.zip', 'accept=".bag,.palmzip,.zip')
edit(1567,'a Satchel file','a Satchel (.bag) file')
section(1567,'const zipArt260=', 'const mark260=', '''const zipArt260='<path d="M16 14V9q0-4 4-4h8q4 0 4 4v5" fill="none" stroke="#ffdc99" stroke-width="4"/><rect x="3" y="11" width="42" height="32" rx="7" fill="#be5d38"/><rect x="5" y="15" width="38" height="25" rx="5" fill="#ef9051"/><path d="M3 18v-2q0-6 7-6h28q7 0 7 6v2l-4 9-17 4-17-4Z" fill="#ffc06c"/><path d="m6 23 18 5 18-5" fill="none" stroke="#9b4f38" stroke-width="1.6"/><rect x="19" y="22" rx="2.4" width="10" height="12" fill="#5d3440"/><rect x="21" y="24" rx="1" width="6" height="5" fill="#fff0b8"/><path d="M9 36h30" stroke="#ffcf82" stroke-width="1.4" stroke-dasharray="2 2"/>';''')
edit(1579,"Satchel:'files backup archive zip", "Satchel:'bag files backup archive zip")
edit(1579,"Satchel:'Compress saves and manage cloud files'", "Satchel:'Pack .bag archives and manage cloud files'")
edit(1579,"Satchel',.092,'Compress saves and manage cloud files'", "Satchel',.092,'Pack .bag archives and manage cloud files'")
edit(1579,"const name106=k=>k==='Rideshare'", "const name106=k=>k==='PalmZip'?'Satchel':k==='Rideshare'")
edit(1579,'new Set([v.key,...arr(v.wait235).slice(0,63)])','new Set([v.key,...arr(v.wait235).slice(0,63)].map(name106))')
edit(1579,'pct:key===v.key?', 'pct:key===name106(v.key)?')
edit(1580,"+'.palmzip'", "+'.bag'")
edit(1580,'<small>.palmzip</small>', '<small>.bag</small>')
edit(1580,'a new .palmzip', 'a new .bag')
edit(1580,'Download .palmzip', 'Download .bag')
edit(1580,'accept=".palmzip,.identity', 'accept=".bag,.palmzip,.identity')
for var265 in ['label','r.name','file.name']:
    edit(1580,var265+'.slice(0,-8)',var265+'.slice(0,-4)')
# Old records are presented with their new suffix even before a rename.
# Resolve duplicate names after normalization, without rewriting any blobs.
edit(1580,'const listing261=path=>',r'''const entries265=rows=>rows.map(t=>({...t,name:t.name.replace(/\.palmzip$/i,'.bag')}));
const listing261=path=>''')
edit(1580,'done(r.result.sort((a,b)=>b.at-a.at))','done(entries265(r.result).sort((a,b)=>b.at-a.at))')
edit(1580,'const rows=q.result,record=rows.find(t=>t.uid===row.uid);','const rows=entries265(q.result),record=rows.find(t=>t.uid===row.uid);')
edit(1579,"'Build compressed archives from games", "'Build compressed .bag archives from games")