"""Put people in Mercy's drive as the ambulance turns in, on the full city clock."""
from cityChecks349 import open_city,browser,pl,errors
RUN='''(()=>{G.flags.autonomy=G.flags.streetLife=G.flags.biology=G.flags.weather=false;const l=L.clinic;Object.assign(p,freeFoot({x:l.x-26,z:l.z+30}),{lot:'',a:0});p.bio.injury=12;dispatch201(p,'injury');let n=0,peak=0,touch=0,placed=0;
 while(myCall201()&&n++<7000){const v=myCall201(),g=v.trip;
  if(v.q.phase===3&&!placed&&g.length-v.q.at<46){placed=1;const w=walkers.filter(w=>!w.dead&&!w.lot&&!w.ride&&!w.down).slice(0,PEOPLE.length);w.forEach((a,i)=>Object.assign(a,{x:l.x+PEOPLE[i][0],z:l.z+PEOPLE[i][1],s:PEOPLE[i][2],stay416:0,flee:0,dir:i%2?1:-1,horizontal:true,base:l.z+PEOPLE[i][1],lo:l.x+PEOPLE[i][0]-6,hi:l.x+PEOPLE[i][0]+6}));window.people591=w}
  simulate(.05);if(ui.length)closeAll();peak=Math.max(peak,v.wait);
  if(placed&&v.q.speed>.4&&people591.some(a=>inCarBounds(v.c,a.x,a.z,.1)))touch++}
 return [!myCall201(),+(n*.05).toFixed(0),+peak.toFixed(1),touch,placed,frame54(0)]})()'''
if __name__=='__main__':
 try:
  for name,who in {'one crossing':[[11.9,28,1.05]],'standing still':[[11.9,28,0]],'three abreast':[[10.2,27.6,.6],[11.9,28,1.05],[13.6,27.5,0]],'at the bay':[[5.2,13,0],[4.4,19,.5]]}.items():
   pg,q=open_city();pg.set_default_timeout(280000)
   a=q(RUN.replace('PEOPLE',str(who)));print(name,a,flush=True);pg.close()
   assert a[0] and a[2]<16 and not a[3] and a[4]==1 and not a[5],(name,a)
  assert not errors,errors;print('PASS · driveway pedestrians step clear, nobody is touched, every call closes')
 finally:browser.close();pl.stop()
