# Traffic stops driven and talked through, U-turns, buses, dash lamps, beams.
def swap649(old,new,count=1):
    hit=[n for n,row in enumerate(src) if old in row];assert sum(src[n].count(old) for n in hit)==count,(hit,old[:90])
    for n in hit:src[n]=src[n].replace(old,new)
before(2423,part('stop649.js')+'\n'+part('drive650.js'))
edit(286,'</style>',part('stop649.css')+'\n</style>')
# --- the stop
swap649("const leave338=s=>[off338(s),['f','Step out',()=>leaveCar(true)]];","const leave338=s=>[['f','Step out',()=>leaveCar(true)]];")
swap649("const off338=s=>['x','Drive off',()=>{if(twice338('drive','Driving off now starts a pursuit. Press again to go.'))flee338(s,'Fleeing a traffic stop',3)}];\n","")
swap649(" }else{c.braking=true;c.s=0}\n Object.assign(p,{x:c.x,z:c.z,a:c.a});return true"," }else{if(pedal649(s,dt,fw))return false;c.braking=true;c.s=0}\n Object.assign(p,{x:c.x,z:c.z,a:c.a});return true")
swap649("&&afoot338(s,dt))continue;\n","&&afoot338(s,dt))continue;\n  if(s.mine&&s.roll649&&car()===c&&!G.heat&&!G.accident&&!exchange&&roll649(s,dt))continue;\n")
swap649(" if(actions341[s.phase])return [...actions341[s.phase](s),...leave338(s)];"," if(actions341[s.phase])return [...voiced649(s,actions341[s.phase](s)),...leave338(s)];")
swap649(" if(s.phase==='papers')return [['e','Present documents',()=>showDriverPapers(s)],...leave338(s)];"," if(s.phase==='papers')return [...voiced649(s,[['e','Hand over documents',()=>showDriverPapers(s)],ask649(s,'r','why'),ask649(s,'v','quiet')]),...leave338(s)];\n if(s.phase==='check')return [ask649(s,'r','long'),...leave338(s)].filter(Boolean);")
swap649("()=>recordStop(s)],...leave338(s)];","()=>recordStop(s)],ask649(s,'r','court')]),...leave338(s)];")
swap649(" if(s.phase==='receipt')return [['e',"," if(s.phase==='receipt')return [...voiced649(s,[['e',")
swap649(";s.fix=docs;\n",";s.fix=docs;\n if(s.strict649&&s.mine&&s.warning&&!faults296[s.event.kind]&&s.event.kind!=='Patrol car contact')s.warning=false;\n")
swap649(" renderDialogue();if(!caption)"," renderDialogue();if(talk649(s)){el.hidden=true;el.last='';return}if(!caption)")
swap649(",['x','Drive off'],",",")
# --- police turn round
swap649(" if(untangle627(c,dt,d))return;\n"," if(uturn649(c,target,dt,d))return;\n if(untangle627(c,dt,d))return;\n")
# --- buses
swap649("  if(!c.deck88&&hitsCoach136(c,X,Z,A)){c.s=0;","  if(!c.deck88&&c===car()&&!G.rideJob&&near136.length){const bus=coachHit650(c,X,Z,A);if(bus){bus.sweep435=boundsFor(c,X,Z,A);resolveHit(c,bus,c.s);c.stuckAt??=worldTime;return bus}}\n  if(!c.deck88&&hitsCoach136(c,X,Z,A)){c.s=0;")
# --- dash and lamps
swap649("put('dots',driveBadges(c));","put('dots',tells650(c));")
swap649(" if(k===';'){c.hazards="," if(k==='/')return high_650();\n if(k===';'){c.hazards=")
swap649("[';','Hazards'],['b',","[';','Hazards'],['/','High beams'],['b',")
swap649("${select('Lights',data.lamps,{auto:'Automatic',on:'On',off:'Off'},v=>actionNow(()=>data.lamps=v))}","${select('Lights',data.lamps,{auto:'Automatic',on:'On',off:'Off'},v=>actionNow(()=>data.lamps=v))}${low?'':select('Beams',c.high650?'high':'low',{low:'Low · town and traffic',high:'High · dark, empty roads'},v=>actionNow(()=>c.high650=v==='high'))}")
swap649(".042,'#b2d9df',.017,5,beams(c)?.99:.32);",".042,'#b2d9df',.017,5,lampGlow650(c));")
swap649("uniform float focal,aspect,farD,dark,nearD,wet72;","uniform float focal,aspect,farD,dark,nearD,wet72;\nuniform vec4 lamp650;varying mediump vec2 beam650;")
swap649("vec3 d=pos-eye;float z=dot(d,F);","vec3 d=pos-eye;float z=dot(d,F);\nbeam650=vec2((pos.x-lamp650.x)*lamp650.z-(pos.z-lamp650.y)*lamp650.w,(pos.x-lamp650.x)*lamp650.w+(pos.z-lamp650.y)*lamp650.z);")
swap649("uniform bool lampPass;uniform float clear564;","uniform bool lampPass;uniform float clear564;uniform vec3 cast650;varying mediump vec2 beam650;")
swap649("else gl_FragColor=vec4(vcolor,pixel304","else{vec3 lit650=vcolor;if(cast650.x>0.&&beam650.x>.3){float a=beam650.x,wide=1.7+a*mix(.44,.21,cast650.z),top=mix(1.05,5.2,cast650.z)+a*mix(.004,.03,cast650.z);\n  float m=(1.-smoothstep(wide*.3,wide*1.12,abs(beam650.y)))*(1.-smoothstep(cast650.y*.16,cast650.y,a))*smoothstep(.3,3.4,a)*(1.-smoothstep(top*.5,top,fore564.y));\n  lit650+=(vcolor*vec3(2.7,2.15,1.1)+vec3(.085,.07,.034))*m*cast650.x;}\n gl_FragColor=vec4(lit650,pixel304")
swap649("pixel304>0.? .858-.065*pixel304:1.);\n}`;","pixel304>0.? .858-.065*pixel304:1.);}\n}`;")
swap649("'units139','clear564'])","'units139','clear564','lamp650','cast650'])")
swap649("gl.uniform1f(loc.wet72,G&&!p?.lot&&farPlane>125?wetSurface72:0);","gl.uniform1f(loc.wet72,G&&!p?.lot&&farPlane>125?wetSurface72:0);beam650();")
# --- burnouts, notices
swap649(" settle535(c,dt);print539(c,dt);saltStep(c,dt);"," burn650(c,dt,fw,lr,hand532);courtesy650(dt);settle535(c,dt);print539(c,dt);saltStep(c,dt);")
swap649("function updateHUD(){","function updateHUD(){place650();")
swap649(" target=sweep627(c,target);"," target=guess649(c,target)||sweep627(c,target);")
swap649("c&&(b.carId===c.id&&sight.vehicle||","c&&(b.carId===c.id&&(sight.vehicle||following&&a.type===8&&expect649(c))||")
# A hard crash wrecks a car. The old curve took 20 points off at 50 mph.
swap649("let damage=cl((v-1.3)*.49+v*v*.018,1,54)*","let damage=cl((v-1.3)*.49+v*v*.018+Math.max(0,v-9)**2*.17,1,97)*")
# A held handbrake with Easy drive off can bring a car right round.
swap649("+.36*lock+.14*slide);","+(.36+(limiterOn()?0:high?.25:.95))*lock+.14*slide);")
swap649("const pressure=hand532?mix(12.3,5.2,cl((old-3)*.18,0,1)):","const pressure=hand532?mix(12.3,5.2,cl((old-3)*.18,0,1))*(!limiterOn()&&abs(c.slip||0)>.22&&old>2.5?.5:1):")
