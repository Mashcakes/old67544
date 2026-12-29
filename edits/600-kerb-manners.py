before(2842,part('kerb600.js'))
def swap600(old,new):
    hit=[n for n,row in enumerate(src) if old in row];assert len(hit)==1 and src[hit[0]].count(old)==1,(hit,old[:70])
    src[hit[0]]=src[hit[0]].replace(old,new)
swap600("placed.push(c);if(occupiedCar(c))driverOf(c)}","placed.push(c);if(occupiedCar(c))driverOf(c)}\n tidy600();")
# A driver pulled over in the very space the ambulance needed, and each waited
# for the other. Within 45 m of its stop, or once blocked, traffic drives on.
swap600("for(const v of runs201.values()){const q=v.q,g=dist(v.c,c);","for(const v of runs201.values()){const q=v.q,g=dist(v.c,c),way=q.phase?v.trip:v.inbound;\n  if(v.wait>1.2)v.on600=worldTime+8;if(v.on600>worldTime||way&&way.length-q.at<45)continue;\n  ")
