# A meet is outdoors. Its parking lot has no building entrance. Use the
# same spot at the tent for the route, the last bus leg and arrival.
unique690('function arrive747(a,skip){', '''function meetPoint788(v,q=counter747()){
 const b=field747();
 return {x:q.x+b.face*(v.roll%5-2)*1.06,z:q.z-b.face*(.96+v.roll%3*.74)}
}
function arrive747(a,skip){''')
unique690('const v=a.local250,q=counter747(),b=field747();interrupt250(a);', 'const v=a.local250,q=counter747();interrupt250(a);')
unique690('const aim=freeFoot({x:q.x+b.face*(v.roll%5-2)*1.06,z:q.z-b.face*(.96+v.roll%3*.74)});', 'const aim=freeFoot(meetPoint788(v,q));')
unique690(' const plan=agenda250(a),q=L[plan.place].entry;', ''' const plan=agenda250(a),q=plan.aim==='club747'?meetPoint788(v):L[plan.place]?.entry;
 // An unavailable destination should stop only this walker, not the frame.
 if(!Number.isFinite(q?.x)||!Number.isFinite(q?.z)){v.path=null;a.motion=0;return false}''')
unique690('if(!v.door&&near){v.door=worldTime+.76;', "if(!v.door&&near&&plan.aim!=='club747'){v.door=worldTime+.76;")
# Keep outdoor bus trips on reload without making a lot an indoor address.
unique690('function readRide253(r,x){', '''const rideStop788=id=>typeof id==='string'&&!!(L[id]?.entry||L[id]?.parking&&lots785.includes(id));
function readRide253(r,x){''')
unique690("if(typeof x.foot254==='string'&&L[x.foot254]?.entry)", 'if(rideStop788(x.foot254))')
unique690('if(!valid(t)||!L[t.place]?.entry||L[t.place].parent67||', 'if(!valid(t)||!rideStop788(t.place)||L[t.place].parent67||')
