# One path for the shutter, the home actions panel and My Vehicles. Validate
# the exact bay before exiting the house; never displace a blocking vehicle.
section(1654,'V.homeGarage=()=>{','function licenseLink(c){',part('garage70.js'))
after(2093,"if(!fee&&c?.stored&&homeLot().apron&&(garageAccess(c)||inHome70()))return leaveGarage70(c,inHome70()||atShutter70());")
edit(2101,"p.lot===homeId()?'Go outside & retrieve':garageAccess(c)?'Retrieve here'", "inHome70()&&homeLot().apron?'Leave in car':p.lot===homeId()?'Go outside & retrieve':garageAccess(c)?atShutter70()?'Retrieve & drive':'Retrieve here'")
edit(2101,'const home=garageAccess(c);if(home&&p.lot===homeId())exitLot();summon(c,home?0:20)', 'const home=garageAccess(c)||inHome70();if(home&&p.lot===homeId()&&!homeLot().apron)exitLot();summon(c,home?0:20)')
edit(2101,'!!p.lot&&p.lot!==homeId()||!canTravel()||inOtherUse(c)||!garageAccess(c)&&G.cash<20','!!p.lot&&!inHome70()||!canTravel()||inOtherUse(c)||!inHome70()&&!garageAccess(c)&&G.cash<20')
edit(1964,"p.lot===homeId()&&homeLot().apron?btn('Home garage'", "inHome70()&&homeLot().apron?btn('Home garage'")
edit(2125,'Retrieve stored vehicles · access the driveway','Leave in a vehicle or manage the driveway')
edit(1551,'<h2>Light sparring</h2>', '<h2>Home garage</h2><p>At your garage door, retrieve a stored vehicle to start in the driver’s seat. From Home garage inside the house, choose Leave in car or Retrieve only. The driveway must be clear of other people, cars and obstacles. Park within the markings to store your vehicle again.</p><h2>Light sparring</h2>')