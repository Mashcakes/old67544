# A same-line pair that has bunched up can recover part of its interval at
# a dedicated stop. Stretch only the doors-open part of the dwell (at most 20 s).
# wait174 applies that time to this unit's actual passenger schedule.
edit(2423,' if(gap<span&&b.age>0&&b.speed>.5)b.fraction174=', ''' // A rail platform at the same stop doesn't share the curb.
 if(b.age>=-4.3&&b.age<-2&&gap<Math.min(25,r.interval*.18)&&service134(leg134(b).from).every(line=>line.rail||line===r)){
  b.fraction174=Math.min(b.fraction174,.11);b.why252='Spacing'
 }
 // Apply line spacing to scheduled speed, never repeatedly multiply a
 // low pull-away speed. That prevented the next bus clearing on green.
 if(gap<span&&b.age>0&&b.speed>.5&&!b.limited252)b.fraction174=''')
edit(2421," return b.why252==='Red light'?", " if(b.why252==='Spacing')return 'Holding at stop for spacing';\n if(b.why252==='Queue')return 'Waiting for the junction to clear';\n return b.why252==='Red light'?")
# A green signal isn't a clear exit. Check the coach's existing swept
# footprint through the junction and the last few metres beyond it. Do
# this before crossing the stop line; a coach already inside must clear it.
edit(2421,' const slow=(v,why)=>{if(v<cap){cap=v;b.why252=why}};', ''' let crossing529;
 const slow=(v,why)=>{if(v<cap){cap=v;b.why252=why}};''')
edit(2421,'  const color=signalColor(e.i,e.j,e.axis);', '''  const color=signalColor(e.i,e.j,e.axis);
  if(gap>=0&&gap<29&&!crossing529)crossing529=e;''')
edit(2421," const range=reach+10;\n for(const c of street252.around(b.x,b.z,range)){", """ if(crossing529){
  const e=crossing529,exit=roadSample(l.path,e.end),limit=e.end+6.6;
  const occupied=(q,ems=false)=>{
   if(!q||abs(q.x-exit.x)>19||abs(q.z-exit.z)>19)return false;
   for(let k=Math.max(start,Math.floor((e.end-12)/1.65));k<l.s.length&&l.s[k]<=limit;k++){
    const z=trace[k];if((ems||z.cs*q.cs+z.sn*q.sn>.55)&&overlap(z,q))return true
   }
   return false
  };
  let blocked=false;
  for(const c of street252.around(exit.x,exit.z,19))if(abs(c.s||0)<1.25&&occupied(boundsFor(c),c.ems201)){
   if(!c.ai&&!lightRide(c)&&unattended162(c))b.block279=c;
   blocked=true;break
  }
  if(!blocked)for(const other of last252.values())if(other!==prev&&other.speed<1.25&&occupied(other.shell)){blocked=true;break}
  if(blocked)slow(Math.sqrt(5.43*Math.max(0,e.stop-b.metres-1.37)),'Queue')
 }
 const range=reach+10;
 for(const c of street252.around(b.x,b.z,range)){""")
edit(2421,"if(b.speed<.42&&b.why252==='Traffic')obstruction279", "if(b.speed<.42&&(b.why252==='Traffic'||b.why252==='Queue'&&b.block279))obstruction279")
