# Annotate the original five ranger counts and three local observations.
# Don't invent missing dates or species for saves that only have badges.
after(2179,part('plots259.js')+'\n'+part('field259.js'))
edit(2179,'return {woods258:readWoods258(v?.woods258)', 'return {...readParks259(v,day),woods258:readWoods258(v?.woods258)')
edit(2179,' v.grass=cl(v.grass+.011*(f.canopy-.58),.08,1)', ' v.grass=cl(v.grass+.011*(f.canopy-.58),.08,1);rootDay259(f,v)')
edit(2179,'  watch258(i,l,a,age,s.height);', '  watch258(i,l,a,age,s.height);if(dist(p,l)<54)flowers259(i,l,age,s);')
edit(2179,'const k=t.k,name=species127[k],g=green87(),h=.1;p.a=angle(p,t);', 'const k=t.k,name=species127[k],g=green87(),h=.1,sighting=note259(nowHere);p.a=angle(p,nowHere);')
edit(2179,"g.observed127[k]=G.day;skill('logic',.114)","g.observed127[k]=G.day;g.notes259[k]=sighting;skill('logic',.114)")
section(2179,"speaker:'Park ranger',detail:where>1?",'  guardTime(duration,',"speaker:'Park ranger',...survey259(where)};\n")
edit(2179,"return;livedStep('photo','Wildlife count'", "return;look259(where);livedStep('photo','Wildlife count'")
edit(2179,"of 5 sightings.","of 5 ranger counts.")
edit(2179,"g.seen|=bit;skill('logic',.24)","g.seen|=bit;g.notes259[where+3]={site:where,at:now(),sky:G.weather,act:live.answer===1?8:7,n:1};saveTimer=38;skill('logic',.24)")
edit(2179,"let body=`<div class=\"trail87\"><small>${esc(biome)} · ${fieldStatus87()}</small><strong>${l.n}</strong><span>${l.desc}</span><div>${ic('sun',17)} ${usClock44(t.rise)} – ${usClock44(t.set)}</div></div>`;", "let body=reserveCard259(l,where,t,biome);")
edit(2179,"const seen=!!(g.seen&bit),raining=G.weather==='Rain';", "const seen=!!(g.seen&bit);")
section(2179," body+=tile('heart',g.care===G.day?'Habitat tended'",' body+=`</div><div class="box">${bar(\'Tree cover\'', " body+=tendTile259(where);\n")
edit(2179,'<h3>Field book · ${parkPins87.filter','<h3>Ranger counts · ${parkPins87.filter')
edit(2179,"'Parks & rivers',district(l.x,l.z)+' · '+usClock44(G.h)","'Parks & rivers',district(l.x,l.z)+' · '+deviceTime237(G.h,handUnit())")
edit(2179," if(green87().clean127!==G.day)for", " const plot=plotOffer259();if(plot)return plot;\n if(green87().clean127!==G.day)for")
# Use the existing controller on a walking approach. The upper footbridge
# requires its ramp. Movement cancels before any planting is recorded.
edit(2969,'const end=walkTarget.arrival127,inspect=walkTarget.inspect212;', 'const end=walkTarget.arrival127,inspect=walkTarget.inspect212,bed259=walkTarget.bed259;')
edit(2969,'else if(inspect)atBay212(inspect);else if(end)', 'else if(inspect)atBay212(inspect);else if(bed259!=null)tend259(bed259);else if(end)')
edit(1889,'if(q.live?.deal124&&!other){yaw=', 'if(q.live?.plant259&&!other)yaw=angle(a,q.live.pos);\n if(q.live?.deal124&&!other){yaw=')
edit(1889,'action:q.kind,sipTime,sit',"action:q.live?.plant259?'plant259':q.kind,sipTime,sit")
edit(1889,"case 'tidyPark':elbow=", """case 'tidyPark':if(m.action==='plant259'){
  const pour=u>=2/3;
  elbow=[side*.305,1.01+y,-.185];hand=[s*(pour?.106:.148),y+(pour?.926:.603+.145*c),-.482-.082*b];prop='garden259';break
 }elbow=""")
edit(1889," if(prop==='bag')tapered(x,py-.282", " if(prop==='garden259')gardenTool259(x,py,z,u,t);\n if(prop==='bag')tapered(x,py-.282")
edit(1551,'Collect litter near the trail markers to cut runoff into the bay.', 'Collect litter near the trail markers to cut runoff into the bay. Parks & rivers → Field book keeps your latest observation for each species, ranger sightings and a record of the five planting sites. In dry daylight you can restore one plot per day. Walk to the bed and finish planting, then return after rain to check new growth.')
edit(790,'swim drive deer mallard fish cleanup','swim drive deer mallard fish cleanup field book native planting ranger fox heron woodland')
edit(286,'</style>',part('field259.css')+'\n</style>')
