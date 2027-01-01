# Use the workshop's existing equipment, levels and fitments. This is a
# debug path, not a new shop, tire service or change to road handling.
before(1475,part('mods688.js'))
edit(1475," drive464:['Current car'", " mods688:['Car mods','tool','Parts, running gear & trim','vehicle car modifications upgrades tuning engine motor wheels rims brakes suspension chassis tires tyres compound power economy drivetrain transmission gearbox conversion custom individual setup drive mode build sheet parts order bench spoiler audio armor trim',mods688],\n drive464:['Current car'")
edit(1475," if(mine)h+=sensors543(c);", " if(c.own&&!isOpenRide(c))h+=action371(jump685(o,'mods688','Modify this car',()=>o.vehicle=c.id));\n if(mine)h+=sensors543(c);")
edit(1475,"html+='<hr><h3>Paint color</h3>'", "if(!isOpenRide(c))html+=action371(jump685(o,'mods688','Modify this car',()=>o.vehicle=c.id));\n html+='<hr><h3>Paint color</h3>'")
