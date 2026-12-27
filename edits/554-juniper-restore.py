# restoreRoads94 is an old coastline migration. Its half-plane is now
# inhabited. Only exempt the surveyed valley and the two open approaches.
before(2179,'''function westRoad554(q){
 if(!q||q.x>=road(EDGE)||!Number.isFinite(q.z)||q.x<westLimit553(q.z))return false;
 return q.x<WORLD_MIN||[-8,-4].some(j=>abs(q.z-road(j))<9.65)
}''')
edit(2179,'if(c.x<streetStart-8){','if(c.x<streetStart-8&&!westRoad554(c)){')
edit(2179,'!a.ride&&a.x<streetStart-8)', '!a.ride&&a.x<streetStart-8&&!westRoad554(a))')
edit(2179,'if(G.pin?.x<streetStart-7){','if(G.pin?.x<streetStart-7&&!westRoad554(G.pin)){')
