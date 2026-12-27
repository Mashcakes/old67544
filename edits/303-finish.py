# One finish on the room, not a second floor, shop, inventory, or currency.
after(1041,'g.room.mill303=int(rm.mill303,0,0,3);')
after(2015,"if(b.tab==='decor')html+=finishSamples303();")
before(1975,part('finishes303.js'))
before(2649,part('joinery303.js'))
edit(2649,"const wood=home?['#774638','#7a5342','#685848','#926445','#4b625d','#815855','#514153','#874536'][G.room.wall]:(l.front185?.trim||'#764b3c'),cream='#f0dfc6';", "const {wood,trim:cream}=finish303();")
edit(2649,"const top=k==='fridge'?2.16:1.62,wood=['#776052','#f0dabe','#8d735d','#506463','#ead8bd','#794f42','#4e595d','#884b41'][G.room.wall]||'#826555';", "const top=k==='fridge'?2.16:1.62,{cab:wood,metal,tile}=finish303();")
edit(2649,"(i+2*j)%5?'#ece2ce':'#e0d7c3')", "tint(tile,.967+.02*mod(i+2*j,4)));counter303(f,k,metal)")
edit(2649,"box(s*.072,top+.091,-.14,.024,.16,.027,'#d5b78b')", "box(s*.072,top+.091,-.14,.024,.16,.027,metal)")
edit(2649,",trim='#e9ded1',wood='#8b5d45';",",spec=finish303(),{trim}=spec;")
edit(2649,'// The last stud at a corner reaches through to the return wall.', '''if(hi)panels303(f,coat,spec);
  // The last stud at a corner reaches through to the return wall.''')
section(2649,' // Pocket doors never swing into the aisle.', 'function person197(a)', ' pocket303(f,pos,hi,h,coat,spec)\n}')
# A cutaway shows the continuous floor, not an object's shadow across the door.
edit(2652,"flat(0,.035,0,w-.022,z-.022,'#544a4b');", "if(!['wall','door','divider','toilet'].includes(k))flat(0,.035,0,w-.022,z-.022,'#544a4b');")
edit(2652,"if(k==='wall'||k==='door'){partition199", "if(k==='shower'||k==='toilet'||k==='table'||k==='desk')detail303(f,k,pos,c);\n if(k==='wall'||k==='door'){partition199")
edit(2657,'box(.42,.18,0,.06,2,z,', 'box(w*.43,.18,0,.06,2,z,')
edit(2743,'if(home)switchPlate217(.826,d*.5-.138,PI,on);tr(0,d*.5-.15,PI);', '''if(home)switchPlate217(.826,d*.5-.138,PI,on);
 if(home||residential186()){overhead303(w,d);tr();return}
 tr(0,d*.5-.15,PI);''')
edit(1550,'Keep an open path from the front door.', 'Under Surfaces, change the interior doors, cabinet style, hardware and trim together. Pocket doors open as people approach and close behind them. Keep an open path from the front door.')
edit(286,'</style>',part('finishes303.css')+'\n</style>')
