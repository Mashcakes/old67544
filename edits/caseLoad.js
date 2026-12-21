g.market=num(raw.market,1,.68,1.65);g.points=int(raw.points,0,0,120);
g.cases=arr(raw.cases).slice(-40).map(e=>({kind:text(e.kind,'Incident'),who:text(e.who,'',36),day:int(e.day,1),result:text(e.result,'',86)}));
for(let [k,v] of Object.entries(raw.casualties||{}))if(/^\d+$/.test(k)&&v)g.casualties[k]={fatal:!!v.fatal,hp:num(v.hp,85,0,100),until:num(v.until)};
if(raw.accident&&!raw.accident.reported)g.accident={x:num(raw.accident.x),z:num(raw.accident.z),who:text(raw.accident.who),timer:num(raw.accident.timer,10,0,35),fatal:!!raw.accident.fatal};
if(raw.access&&raw.access.id===g.people[g.active].lot&&own(L,raw.access.id))g.access={id:raw.access.id,until:num(raw.access.until),invited:!!raw.access.invited,forced:!!raw.access.forced,grace:num(raw.access.grace)};
g.house=g.house.filter(id=>!g.people[id].dead);