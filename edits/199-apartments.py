# These infill layouts have true partitions with passable pocket doors. They
# use the existing 11 x 8 collision, Build, price, storage and Undo commands.
edit(1975,'const plans186=[',part('flats199.js')+'\nconst plans186=[')
edit(1975,'];\nfunction layout186',',...flats199];\nfunction layout186')
edit(1975,"let body=`<div class=\"layouts186\">${plans.map((x,i)=>`", """const divided=o.index>=4;
 let body=tabs({open:'Open layouts',private:'Separate rooms'},divided?'private':'open',v=>{o.index=v==='private'?4:0;redraw(true)});
 body+=`<div class="layouts186">${plans.map((x,i)=>(i>=4)!==divided?'':`""")
edit(1975,"color={bed:'#bcc9f2'", "color={bed2:'#b9abf5',wall:'#eee8df',door:'#41db96',shower2:'#6acce6',bed:'#bcc9f2'")
edit(1975,"||'#d3ae89';return `<rect", """||'#d3ae89';if(f.k==='wall'||f.k==='door'){const v=!!(f.r%2);return `<rect x="${f.i*10+(v?3.9:0)}" y="${f.j*10+(v?0:3.9)}" width="${v?2.2:10}" height="${v?10:2.2}" fill="${color}"/>`}return `<rect""")
edit(1975,'</div><p>${plan.room}</p>', '''</div><p><strong>${plan.name}</strong> · ${plan.room}${divided?'<br><small>Green openings are sliding doors. Walk up to open.</small>':''}</p>''')
edit(1975,"q.buy.map(k=>FURN[k][0]).join(', ')", "[...new Set(q.buy)].map(k=>{const n=q.buy.filter(p=>p===k).length;return (n>1?n+' × ':'')+FURN[k][0]}).join(', ')")
edit(1975,"return near('shower',2,2)?5:","return near('shower',2,2)||near('shower2',2,2)?5:")
edit(2453,'const a=l.front185,v=a?.house&&!l.up67&&a.v%7<3?plans186[a.v%7+1]:null;', '''const a=l.front185,pick=a?.house&&!l.up67&&l.seq%5<2;
   const v=pick?flats199[mod(Math.floor(l.seq/5)+l.i*3+l.j,4)]:a?.house&&!l.up67&&a.v%7<3?plans186[a.v%7+1]:null;
   if(pick)l.room199=v.tone;''')
edit(2690,'col=home?walls[rm.wall]:th[0],','col=home?walls[rm.wall]:L[p.lot].room199?walls[L[p.lot].room199[0]]:th[0],')
edit(2693,':th[1];if(resident186)',':L[p.lot].room199?.[1]??th[1];if(resident186)')
# Lamps have the same saved light channels as the vanity, including off.
for n in [906,1042]:edit(n,"f.k==='vanity'?{light122:","(f.k==='vanity'||f.k==='lamp')?{light122:")
edit(947,'if(outage114()!==1)useMeter114(dt*(g.saving?.025:.059));', '''if(outage114()!==1){
  let draw=g.saving?.025:.059;
  for(const f of G.room.fs)if(f.k==='lamp'&&f.condition>0)draw+=[0,.009,.012,.006][f.light122??1]*(1-.12*f.upgrade);
  useMeter114(dt*draw)
 }''')
before(2649,part('partitions199.js'))
edit(2652,'if(interiorProp(f,w,z,c)){tr();return}', '''if(interiorProp(f,w,z,c)){tr();return}
if(!f.prop&&(p.lot===homeId()||residential186())){
 if(k==='wall'||k==='door'){partition199(f,pos);tr();return}
 if(['fridge','stove','sink','washer'].includes(k))cabinet199(f,pos,k,w,z)
}''')
edit(2670,"fault114('lamp')?'#a8a19b':'#ffd08a',8,.2,fault114('lamp')?0:1", "light122(f)[1],8,.2,light122(f)[2]")
edit(1969,'${seatLink198(f)}',"${home&&f.k==='lamp'?lamp199(f):''}${seatLink198(f)}")
edit(2768,'farPlane=110;', 'farPlane=110;if(p.lot===homeId())lightHome199();')
edit(286,'</style>', '''.layouts186{margin-top:12px}.layouts186 button svg{height:clamp(62px,10vh,99px)}.layouts186 button[aria-pressed=true] svg{border-color:#ffa46c}
</style>''')
