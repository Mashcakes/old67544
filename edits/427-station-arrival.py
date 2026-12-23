# Keep the short-trip code for ordinary saved play. A live title-town
# cruiser needs a curb, doors, a walk to intake and an officer returning.
before(3147,part('intake427.js'))
edit(2423,'tripsToStation.set(d.id,t);','''tripsToStation.set(d.id,t);
 if(watching&&c.detail416){
  t.event427=c.detail416.e;t.bay427=bay427(c);
  if(t.bay427){t.dock=t.bay427.here;t.route=streetRoute(c,t.dock)}
 }''')
edit(2412,'g=serviceRoute61(c,transport?L.station.entry:target,false);', '''const bay=watching&&transport&&tripsToStation.get(c.booking)?.bay427;
  g=bay?guide427(c,bay):serviceRoute61(c,transport?L.station.entry:target,false);''')
edit(2423,'if(dist(c,dock)<5.5||t.drop384&&dist(c,L.station.entry)<35){arriveStation(d);continue}', '''if(t.event427){
   if(t.walk427||dist(c,dock)<(t.bay427?1.7:5.4)){intake427(t,dt);continue}
   if(t.plan?.length&&dist(c,t.plan[0])>1.65)t.plan=null;
   if(t.plan?.length&&followPlan(c,t,dt))continue
  }else if(dist(c,dock)<5.5||t.drop384&&dist(c,L.station.entry)<35){arriveStation(d);continue}''')
edit(2423,'if(far&&d.until<=now())arriveStation(d)', 'if(!t.event427&&far&&d.until<=now())arriveStation(d)')
edit(2423,'if(watching&&(t.transfer426||disabled425(c)))','if(watching&&!t.walk427&&(t.transfer426||disabled425(c)))')
edit(3147,'function drawScene416(){', 'function drawScene416(){\n for(const t of tripsToStation.values())if(t.walk427)drawIntake427(t.walk427);')