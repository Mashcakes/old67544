# Seed the ordinary municipal and contract records only at a new start.
# Both manual creator choices and rolled assets have to agree with the file.
unique690('function credentialData(g,id,f){',part('records724.js')+'\nfunction credentialData(g,id,f){')
unique690('return free&&!restoring?freeStart(g):g;', 'return restoring?g:opening724(free?freeStart(g):g);')
unique690(' return g\n}\n// Real addresses keep their door', ' return opening724(g)\n}\n// Real addresses keep their door')
unique690("${timeFact('Vehicle',r.car)}<div data-summary719>", "${timeFact('Vehicle',r.car)}${overview724(o,f)}<div data-summary719>")
unique690(" let html=licensePanel(a);", " let html=licensePanel(a)+file724(a);")
unique690(" startWorld(g,true);logMemory('I joined the household at '", " opening724(g,false,id);startWorld(g,true);logMemory('I joined the household at '")
unique690('for(const c of g.cars)if(c.own)fleet[c.id]=int(state.fleet?.[c.id],g.day+27);','for(const c of g.cars)if(c.own&&driverClass(c))fleet[c.id]=int(state.fleet?.[c.id],g.day+27);')
# Joining an existing city changes the day and car IDs. Only the newcomer
# gets a fresh file. Switching lives must not renew a ticket or a license.
unique690(' startWorld(g2,true);logMemory(\'I moved to Palmera.'," opening724(g2,true);startWorld(g2,true);logMemory('I moved to Palmera.")
unique690(' data.cars=arr(raw.cars).filter(c=>c.own);', ''' data.file724={card:raw.municipal?.people?.me,fleet:raw.municipal?.fleet};
 data.cars=arr(raw.cars).filter(c=>c.own);''')
unique690(' // They worked, ate and paid rent while you were somebody else.', ''' if(d.file724?.card&&w.municipal){w.municipal.people.me=d.file724.card;w.municipal.fleet=d.file724.fleet||{}}
 // They worked, ate and paid rent while you were somebody else.''')
