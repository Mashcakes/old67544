# Same card at the branch, by a bookcase, on the phone or in a desktop window.
# Keep the existing 30-minute action, studies, returns errand and keyboard binding.
after(1580,part('covers364.js'))
after(1580,part('leafline364.js'))
edit(286,'</style>',part('leafline364.css')+'\n</style>')
edit(1577,"['file','Agreements',()=>papers360()]", "['file','Agreements',()=>papers360()],['book','Books',()=>openLeaf363()]")
edit(1576,"Agreements:'contract signature", "Books:'leafline ebook novel read book library literature stories facts holds loans',Agreements:'contract signature")
edit(1579,"'Plans','Agreements'].includes(n)","'Plans','Agreements','Books'].includes(n)")
edit(1579," Agreements:['#ffe092'", ''' Books:['#ffb241','#f25125','<path fill="#fff" d="M5 10q9-3 18 3v28q-8-6-18-3zm38 0q-9-3-18 3v28q8-6 18-3z"/><path d="M9 15q6-1 11 2m8 0q5-3 11-2M9 20q6-1 11 2m8 0q5-3 11-2" fill="none" stroke="#f5af65" stroke-width="1.6"/>'],
''' + " Agreements:['#ffe092'")
edit(1580,"const homeApps=['Fruit Store','Play Market','Camera','Internet',", "const homeApps=['Fruit Store','Play Market','Camera','Internet','Books',")
edit(1580,"menu.Agreements=['file'", "menu.books364=['book','Books','#e75b23','shelf364'];\n menu.Agreements=['file'")
edit(1580,"new Set(['map','papers360'", "new Set(['shelf364','volume364','page364','map','papers360'")
edit(1580,"app.startsWith('terms360')?'Agreements':", "app.startsWith('leaf364')?'Books':app.startsWith('terms360')?'Agreements':")
edit(1576,'diary358(day,add);diary360(day,add);','diary358(day,add);diary360(day,add);diary363(day,add);')
# The full calendar stops building the short-range planner after day + 7.
edit(1576,'  addEvents227(n,(key,label,icon,a,z,info,view,l,kind)=>rows.push(','''  if(n>G.day+7)diary363(n,(key,label,icon,a,z,info,view,l,kind)=>rows.push({key,label,icon,from:start+a,to:start+z,info,view,l:place232(l),kind}));
  addEvents227(n,(key,label,icon,a,z,info,view,l,kind)=>rows.push(''')
edit(1610,'${loadMeter()}${carryLinks300()}', '${loadMeter()}${inBag364()}${carryLinks300()}')
edit(2179,"body+=quietVenue52(l,inside,open)","if(inside&&open&&(validDesk363(l)||l.id==='fieldCafe'))body+=deskLink364(l);body+=quietVenue52(l,inside,open)")
edit(1889,"html+=breaks198(f);", "if(['shelf','sofa','bed','bed2','lamp','table'].includes(f.k)&&!f.prop&&f.condition>0)html+=btn('Browse books',()=>openLeaf363('',true),'fill',false,'book');html+=breaks198(f);")
edit(1889,"${seatTools315(f)}${items}","${seatTools315(f)}${tile('book','Books','Choose a story or resume your page',()=>openLeaf363('',true))}${items}")
edit(2198,'return order+(l.id&&L[l.id]===l',"return (validDesk363(l)||l.id==='fieldCafe'?btn('Book catalog',()=>openLeaf363('' ,false,'library'),'small',false,'book'):'')+order+(l.id&&L[l.id]===l")
