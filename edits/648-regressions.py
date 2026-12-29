# Pursuits, tire marks, the hybrid's stepped ratios and the mood box.
def swap648(old,new,count=1):
    hit=[n for n,row in enumerate(src) if old in row];assert sum(src[n].count(old) for n in hit)==count,(hit,old[:80])
    for n in hit:src[n]=src[n].replace(old,new)
before(2423,part('pursuit648.js')+'\n'+part('tires648.js')+'\n'+part('hybrid648.js'))
# --- pursuits
swap648("function policy628(dt){\n const c=car(),t=G.local.trail;\n if(!c||!t||p.lot||exchange||G.surrender||held339()||c.hot342||serious628()){if(G.chase628)G.chase628.risk=0;return false}\n const v=G.chase628??={risk:0,age:0};\n if(!freshContact()||abs(c.s)<6){v.risk=Math.max(0,v.risk-dt*.4);return false}\n const over=Math.max(0,abs(c.s)*3.6-localLimit(c));v.age+=dt;\n const near=walkers.some(a=>!a.gone&&!a.lot&&!a.ride&&dist(a,c)<16);\n v.risk+=dt*(.35+over/40+(G.weather==='Rain'?.35:0)+(night>.4?.15:0)+(near?.3:0)+(zone297(c)?.5:0));\n if(v.risk<22)return false;\n stand628();return true\n}\n","const policy628=dt=>calloff648(dt);\n")
swap648("aware(a,p,p.lot,a.lot?14:a.type===8?42:28)","aware(a,p,p.lot,a.lot?14:reach648(a,following,b,c))")
swap648("if(policeNear<40||G.surrender)G.search=","if(freshContact()||policeNear<40||G.surrender)G.search=")
swap648("b.hold628=now()+3;(G.follow628??=[]).push(","b.hold628=now()+callTime(8);if(traffic648.test(b.kind))(G.follow628??=[]).push(")
swap648("19.4+Math.min(6,G.heat),stop=gap;","Math.max(19.4+Math.min(6,G.heat),pace648(c)),stop=gap;")
swap648("v=cl((d-5)*.76+speed*.65,1.1,14+G.heat*3+(car()?7:0));","v=cl((d-5)*.76+speed*.65,1.1,Math.max(14+G.heat*3+(car()?7:0),pace648(c)));")
swap648(" if(recall384(c))return;\n Object.assign(c,{pursuit:false,response:false,reviewId:0,duty:'',nav:null,braking:true,s:0,vacant:false,door:0,stand:true,ai:false,departAt:worldTime+1.8,returnNav:rejoin627(c)||coords(streetAccess(c)),"," if(recall384(c))return;\n const back648=rejoin627(c);if(roll648(c,back648))return;\n Object.assign(c,{pursuit:false,response:false,reviewId:0,duty:'',nav:null,braking:true,s:0,vacant:false,door:0,stand:true,ai:false,departAt:worldTime+1.8,returnNav:back648||coords(streetAccess(c)),")
# --- tire marks
swap648(" const slip=Math.max(d.back538||0,d.front538||0),speed=c.s;\n if(speed<4||slip<.29||G.weather==='Rain'||c.deck88||support535(c)?.air>.002||pavement439(c)!=='asphalt'){"," const w648=work648(c,d,dt),slip=Math.max(d.back538||0,d.front538||0,w648.stop,w648.launch),speed=c.s;\n if(speed<(w648.launch?.7:3)||slip<.29||G.weather==='Rain'||support535(c)?.air>.002||!['asphalt','deck'].includes(pavement439(c))){")
swap648("const energy=cl(((d.back538||0)-.39)*1.6,0,1)*cl((speed-6)/9,0,1)*dry;","const energy=Math.max(cl(((d.back538||0)-.39)*1.6,0,1)*cl((speed-6)/9,0,1),w648.launch*.8,antilock648(c)?0:w648.stop*.7)*dry;")
swap648("  const rear=i>=2,k=scrub538(c,i),side=i%2?1:-1;\n  const dark=dry*cl((k-.3)*1.55,0,1)*cl((speed-4)/5,0,1)*(rear?.94:.43);","  const rear=i>=2,k=scrub538(c,i),side=i%2?1:-1;\n  const dark=dry*Math.max(cl((k-.3)*1.55,0,1)*cl((speed-4)/5,0,1)*(rear?.94:.43),w648.stop*(rear?.62:.9),rear!==w648.front?w648.launch:0);")
swap648("  const y=track?.058:-.033,old=s.marks[i];\n  if(track?trialError({x,z})>5.56:abs(x-road(street(x)))>7.18&&abs(z-road(street(z)))>7.18||lift126(x,z)>.01){s.marks[i]=null;continue}","  const on648=track?trialError({x,z})>5.56?null:{y:.058,col:'#444957'}:pave648(c,x,z),old=s.marks[i];\n  if(!on648){s.marks[i]=null;continue}const y=on648.y;")
swap648("if(!old||old.y!==y||dist(q,old)>4.9)continue;","if(!old||abs(old.y-y)>(c.deck88?.6:.001)||dist(q,old)>4.9)continue;")
swap648("rubber539.push({from:old,to:q,dark,at:w});","rubber539.push({from:old,to:q,dark,at:w,col:on648.col});")
swap648("  if(haze&&rear){\n","  if(haze&&(rear||w648.stop>.5||w648.launch&&w648.front)){\n")
swap648("for(const {from:a,to:b,at,dark} of rubber539){","for(const {from:a,to:b,at,dark,col} of rubber539){")
swap648("quad(a.l,a.r,b.r,b.l,b.y>0?'#444957':'#414351',1-.53*amount)","quad(a.l,a.r,b.r,b.l,col,1-.6*amount)")
swap648(" const scrub=Math.max(strain,lock*.67)*cl((v-3.4)/6,0,1);"," const scrub=Math.max(Math.max(strain,lock*.67)*cl((v-3.4)/6,0,1),c===car()&&driving?.id===c.id&&!rough&&wet<.5?driving.tire648||0:0);")
# --- hybrid
swap648(" if(s.hybrid)return cl(cruise,s.idle,s.red*.94);"," if(s.hybrid)return hybrid648(c,s,v,demand,roll+bias,m);")
swap648("   m.rpm=mix(m.rpm,target,1-Math.exp(-dt/(target>m.rpm?.133:.175)))\n  }\n  return 1","   m.rpm=mix(m.rpm,target,1-Math.exp(-dt/(m.cut648>worldTime?.055:target>m.rpm?.133:.175)))\n  }\n  return d.pulley561?.cut648>worldTime?.86:1")
swap648("top508(c)===1?'D':","top508(c)===1?'D'+(u.pulley561?.on648||''):")
swap648("'The electric motor and gas engine share the load. Engine speed can change at a steady road speed.'","'The electric motor and gas engine share the load. Engine speed can change at a steady road speed.'+(steps648[c.type]?' Under hard throttle and in Sport it steps through six preset ratios.':'')")
