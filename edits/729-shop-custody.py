# Interior lift coordinates are NOT a street position. The missing-vehicle
# return trip could overwrite them while the car still occupied the lift.
# Keep any theft report running, but don't drive the car out from under a job.
before(2423,part('pickup729.js'))
unique690('const used=p.ride===c.id||exchange?.c===c||G.house.some(id=>G.people[id].ride===c.id),back=', 'const used=c.bay710||c.order702||c.apron729||roll710?.c===c||p.ride===c.id||exchange?.c===c||G.house.some(id=>G.people[id].ride===c.id),back=')
unique690('const busy639=c=>c===car()||c.own', 'const busy639=c=>c.apron729||c.bay710||c===car()||c.own')
unique690("if(!access700(c))return toast('Bring the keys to the service desk.');", "if(!access700(c))return show('key700',{c,shop729:true});")
unique690('`<div class="note">${esc(note)}</div><div class="stack">`', '`<div class="note">${esc(note)}</div>${o.shop729&&here710(c)?`<p>Bay 0${c.bay710.lane} · ${pickTime729(c)}. No charge. The shop needs the keys to accept work. A temporary start only lets you drive out.</p>`:\'\'}<div class="stack">`')
unique690('for(const v of arr(rows).slice(0,4)){\n  if(!v||!shops646.includes(v.shop)', 'for(const v of arr(rows).slice(0,shops646.length*2)){\n  if(!v||!shops646.includes(v.shop)')
unique690('delete parkingBook().parked[c.id];park710(c,id,lane,p.id);', 'delete parkingBook().parked[c.id];delete c.apron729;park710(c,id,lane,p.id);ready729(c,now());')
unique690('delete c.order702;fit702(c,j.op,j.price,names658[j.shop][0]);','delete c.order702;fit702(c,j.op,j.price,names658[j.shop][0]);if(c.bay710)ready729(c,j.end);')
unique690("' paid. Pick up at bay 0'+j.lane+'.';", "' paid. Bay 0'+j.lane+' until '+dayStamp(j.end+24)+', then pickup lot for 7 days.';")
unique690('if(c.theft594)v.theft594=c.theft594;', 'if(c.apron729)v.apron729=c.apron729;if(c.theft594)v.theft594=c.theft594;')
unique690('g.municipal=readMunicipal(g,raw.municipal);','g.municipal=readMunicipal(g,raw.municipal);restore729(g,raw);')
unique690('G.h+=dt;if(G.orders702?.length)clock702();','G.h+=dt;if(G.orders702?.length)clock702();if(G.next729<=now()+1e-6)clock729();')
unique690("later(c,'takenUntil')}","later(c,'takenUntil');if(c.apron729)c.apron729.since-=shift;if(c.bay710?.ready729!=null)c.bay710.ready729-=shift}later(G,'next729')")
# The bay and the forecast name the same vehicle and the same pickup time.
unique690("names658[id][0]+' · Bay 0'+lane+' · Ready for pickup'", "names658[id][0]+' · Bay 0'+lane+' · '+pickTime729(c)")
unique690("when702(j.end):'Ready for pickup'}</p>`;", "when702(j.end):pickTime729(v)}</p>`;")
unique690('html+=market718()+cultureLink716(id);', 'html+=desk729(id)+market718()+cultureLink716(id);')
unique690('${orderList702()}${cards710()}${link385()}', '${orderList702()}${cards710()}${lotLinks729()}${link385()}')
unique690('list.length+jobs163().filter(a=>a.hold).length', 'list.length+G.cars.filter(c=>c.own&&c.bay710).length+jobs163().filter(a=>a.hold).length')
unique690('function debug701(c,quick){return debug710(c,quick)}','function debug701(c,quick){return debug710(c,quick)+debug729(c,quick)}')
unique690("'vehicle security plate registry tracker", "'vehicle timed lot pickup tow impound shop storage security plate registry tracker")
# Mark six spaces outside each shop. Side strips leave the exit lanes open.
unique690('  // A sliding gate shares the city', '  paintLot729(s,h,ink,stripe,rib);\n  // A sliding gate shares the city')
unique690('function secure163(c,bay){','function secure163(c,bay){\n delete c.apron729;')
unique690('c.own&&(!c.removed||c.stored||g.municipal?.parking.jobs163?.some(t=>', 'c.own&&(!c.removed||c.stored||c.bay710||g.municipal?.parking.jobs163?.some(t=>')
unique690("kit.stowed[k]&&c.own&&(!c.removed||c.stored||call163(c)?.hold)","kit.stowed[k]&&c.own&&(!c.removed||c.stored||c.bay710||call163(c)?.hold)")
unique690("c.id===+key.split(':')[1]&&(!c.removed||c.stored||c.bay710)","c.id===+key.split(':')[1]&&(!c.removed||c.stored||c.bay710||call163(c)?.hold)")
# Cancel a timed space on actual departure, not simply on opening the door.
unique690('apron701(c,dt);\n if(c.own&&engine652', 'apron701(c,dt);\n if(c.apron729&&!still729(c))delete c.apron729;\n if(c.own&&engine652')
