# Service vehicles: taking a patrol car or an ambulance, parked, in a pursuit, or with an officer inside.
before(2842,part('service342.js'))
edit(2842," if(!c.own&&!c.stolen&&!c.loan){c.stolen=true;if(G.task?.ride!==c.id)changeHeat(c.type===8?2:1,'Unowned vehicle')}",
 " if(!c.own&&!c.stolen&&!c.loan){c.stolen=true;if(G.task?.ride!==c.id)taken342(c)}")
edit(2842,"function sitIn(c){\n if(c.own&&!c.pilot)c.claim=0;","function sitIn(c){\n seize342(c);\n if(c.own&&!c.pilot)c.claim=0;")
edit(2842,"  if([8,11].includes(c.type)){toast('This vehicle is in public service.');return}","  if([8,11].includes(c.type))return resist342(c);")
edit(2930," if(!G.heat){policeNear=999;return}\n updateSearch();"," tracker342();\n if(!G.heat){policeNear=999;return}\n updateSearch();")
# The tracker flag is saved with the car (reader in slot 1071, compact writer in slot 1095).
edit(1071,"'vacant','serviceRide','transient'])c[k]=!!v[k]","'vacant','serviceRide','transient','hot342'])c[k]=!!v[k]")
edit(1095,"'transient','serviceRide','offShift61'","'transient','serviceRide','hot342','offShift61'")
# 342b: a patrol car standing at someone else's stop can be taken while its officer is out of it.
edit(2842,"if(c?.booking||c?.response||c?.pilot||inFacility()){toast('This vehicle is in service.');return}","if(c?.booking||c?.response&&!atStop342(c)||c?.pilot||inFacility()){toast('This vehicle is in service.');return}")
edit(2842,"if(c?.response){toast('This vehicle is in public service.');return}","if(c?.response&&!atStop342(c)){toast('This vehicle is in public service.');return}")
