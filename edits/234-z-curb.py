# A legal stop may leave less room than the default 10.5 m merge. Keep the
# same curvature and swept-body checks. Do not try to jump a parked car.
edit(2423,'else if(lead>2.1)add(edge,s+lead,[from,...guideCurve(from,lanePoint(edge,s+lead),abs(r-travelLane)>1.45?5.1:15)],da*14+Math.max(0,-r)*9);', '''else if(lead>2.1){
    const n=list.length;
    add(edge,s+lead,[from,...guideCurve(from,lanePoint(edge,s+lead),abs(r-travelLane)>1.45?5.1:15)],da*14+Math.max(0,-r)*9);
    if(!moving&&da<.14&&abs(r-curbLane)<.42&&n===list.length){
     for(const run of [9,8,7.25])if(run<lead){
      add(edge,s+run,[from,...guideCurve(from,lanePoint(edge,s+run),2.85)],6);
      if(list.length>n)break
     }
    }
   }''')
# An elective mid-trip stop should leave a way out, unlike a final destination.
edit(2423,' if(!ends.length)return null;\n const route=connectRoads(c,runs,ends);', ''' if(arrival==='break234')ends=ends.filter(e=>e.arrival==='curb'&&roadDepartures({...c,...e.here,s:0},parked).length);
 if(!ends.length)return null;
 const route=connectRoads(c,runs,ends);''')
edit(2423,"!live.pass162&&planRoad(c,'park');", "!live.pass162&&planRoad(c,'park',null,'break234');")
