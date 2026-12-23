# The final few centimetres used to advance all at once, so at 60 Hz
# stretcher speed at the curb was higher than walking speed at 30 Hz.
before(2423,part('receiving433.js'))
edit(2423,'if(g.length-q.at<.055){step201(v);continue}', '''if(watching&&g.length-q.at<.0001){
     q.speed=0;q.at=g.length;place201(v);
     if(!q.phase||intake433(v))step201(v);else v.wait+=d;
     continue
    }
    if(!watching&&g.length-q.at<.055){step201(v);continue}''')
edit(2423,'const here=drivingPoint(c);\n if(first){', '''if(!first&&!intake433(v))return false;
 const here=drivingPoint(c);
 if(first){''')
edit(2423,'for(const v of runs201.values())if(v.q.phase<2)add(v.q);', '''for(const v of runs201.values()){
  if(v.q.phase<2)add(v.q);
  if(v.c===c||!v.foot432||dist(c,v.c)>view+57)continue;
  const cot=cotPose432(v);add(cot);add(medic432(v,cot,0));add(medic432(v,cot,1))
 }''')
# Keep steering tied to the sampled road during a turn or detour.
edit(2423,'if(spot.idx)g.idx=spot.idx;g.at=q.at;', '''if(spot.idx)g.idx=spot.idx;g.at=q.at;
 if(q.phase===0||q.phase===3){
  const h=Math.min(1.9,g.length-q.at);
  c.steer=h>.12?cl(Math.atan(3.6*ad(spot.a,roadSample(g,q.at+h).a)/h),-.56,.56):0
 }else c.steer=0;''')