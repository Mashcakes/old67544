# 18 x 18 cells, same indices, same coastline. More room within and between
# blocks, including the two county edges. Do not enlarge people or buildings.
edit(735,'SPAN=114.7,ORIGIN=-608','SPAN=132,ORIGIN=424.3-9*SPAN')
edit(2550,'2300,2300','MAP_SPAN+218,MAP_SPAN+218')
edit(790,'if(len<10||len>24)return;', 'if(len<10||len>24+(SPAN-114.7)*.5)return;')
edit(2435,'if(len<1.4||len>30)return;', 'if(len<1.4||len>40)return;')
edit(2453,'depth>30)return;', 'depth>40)return;')
edit(2453,'a.depth<=30','a.depth<=40')
edit(2200,'len*a.face<30','len*a.face<40')
edit(2510,'5,92,\'#c3a677\'','5,SPAN-20,\'#c3a677\'')
edit(2510,'92,5,\'#c3a677\'','SPAN-20,5,\'#c3a677\'')
# Avoid dividing the carriageway unevenly: on an avenue the former curb
# stripe was just two metres from the dashed line. Steer and route on the
# same inner lane, not on the dash. Let through traffic use the outer lane.
after(2423,part('corridors388.js'))
edit(2423,'r-w*(run.main?1.08:.68)','run.main?avenueOffset388(s):r-w*.68')
edit(2423,'if(r===travelLane&&frontage88.has(l.key))return local161(l,t);', '''if(r===travelLane&&frontage88.has(l.key))return local161(l,t);
 if(r===travelLane&&avenue388(l))r=avenueOffset388(t);''')
edit(2423,'  }return\n }\n const l=roadLeg(i,j,d);if(!l)return;', '''  }
  if(!(v[0]?avenues89.z[j]:avenues89.x[i]))return
 }
 const l=roadLeg(i,j,d);if(!l)return;
 if(avenue388(l))return cruise388(c,l);if(!r)return;''')
edit(2423,'const r=roadRun94(l);if(!r)return;\n for(let t=alongLeg(l,a)+3.23;t<to-1;t+=3.23)add(lane94(l,t,travelLane,r))', '''const r=roadRun94(l);if(!r&&!avenue388(l))return;
 for(let t=alongLeg(l,a)+3.23;t<to-1;t+=3.23)add(lanePoint(l,t))''')
edit(2423,"if(cycleZone152(c))return {reason:'Bicycle lane'};", """if(cycleZone152(c))return {reason:'Bicycle lane'};
 if(across<7.28&&avenue388(legAt(c,r.d))&&!nearbyStripe(c))return {reason:'Through lanes · use a side street or parking lot'};""")
edit(2423,'if((r||frontage88.has(i+',"if(type==='short'&&avenues89.z[j])return;\n  if((r||frontage88.has(i+")
edit(2200,'if(!h&&abs(frame.offset)>5)continue;', 'if(!h&&abs(frame.offset)>(avenue388(legAt(c,frame.d))?6.36:5))continue;')
# Edges align with the 7.50 m curb and the existing approach/stop geometry.
for n in [2493,2502]:
 edit(n,"for(let off of [-6.65,6.65]){flat(xs+off,-.04,z,.13,SPAN-16,'#e4dbbf');flat(x,-.04,zs+off,SPAN-16,.13,'#e4dbbf')}","for(let s of [-1,1]){flat(xs+s*(avenues89.x[i]?7.14:6.65),-.04,z,.13,SPAN-22,'#e4dbbf');flat(x,-.04,zs+s*(avenues89.z[j]?7.14:6.65),SPAN-22,.13,'#e4dbbf')}")
for n in [2493,2504]:
 edit(n,"flat(xs-5.3+m*1.7,-.03,zs+9.4,.88,2.8,'#dfd9c8');flat(xs+9.4,-.03,zs-5.3+m*1.7,2.8,.88,'#dfd9c8')", "crossing388(xs,zs,i,j,m)")
edit(2453,'function streetFurniture(i,j,k,x,z,r){',part('markings388.js')+'\nfunction streetFurniture(i,j,k,x,z,r){')
edit(2453,"flat(3.49,-.014,11.37,6.58,.34,'#ede7d5')", "flat(3.66,.026,11.37,6.89,.34,'#ede7d5')")
edit(2453,'z+a*48.3+shift94','z+a*(SPAN/2-9.05)+shift94')
edit(2453,'for(let t=-39;t<44;t+=8.33)flat(s*4.67,-.022,t,.117,2.85', 'for(let t=15-SPAN/2;t<SPAN/2-13;t+=9.22)flat(s*3.64,-.022,t,.144,3.14')
edit(2453,'paintArrow104((u,t)=>pt(s*2.62+u,-.037,s*(29-t)),1)', 'for(const lane of [1.94,5.39])paintArrow104((u,t)=>pt(s*lane+u,-.018,s*(32-t)),.92)')
edit(2453,'for(let a=-4;a<=4;a++)flat(side*5.84,-.019,a*9.308','for(let a=-5;a<=5;a++)flat(side*5.84,-.019,a*9.308')
edit(2453,'if(main)for(const s of [-1,1])paintArrow104((u,t)=>at(SPAN/2+(v?-s:s)*(27+t),2.31*s+u,.023),.92);','if(main)for(const s of [-1,1])for(const d of [1.94,5.39])paintArrow104((u,t)=>at(SPAN/2+(v?-s:s)*(28+t),d*s+u,.023),.92);')
edit(2453,'stripe(sign*7.08,sign*10.66','stripe(sign*(main?7.46:7.08),sign*10.66')
edit(2453,'stripe(sign*7.01,sign*7.31','stripe(sign*(main?7.38:7.01),sign*(main?7.55:7.31)')
edit(2453,'stripe(sign*3.94,sign*4.076','stripe(sign*3.57,sign*3.71')
edit(2453,'stripe(sign*6.67,sign*6.78','stripe(sign*7.08,sign*7.2')
edit(2453,'stripe(main?-7.04:-4.355,main?7.04:4.355','stripe(main?-7.4:-4.355,main?7.4:4.355')
# Do not leave an unpainted gap to the second intersection at an SR merge.
edit(2179,'portion(u,74,105)','portion(u,SPAN-40.7,SPAN-9.7)')
edit(2179,'cap:u>70?9.4','cap:u>SPAN-44?9.4')
edit(2435,'const a=11.82+n*3.79,b=a+3.79,x=relief161(a)','const step=(SPAN-23.64)/24,a=11.82+n*step,b=a+step,x=relief161(a)')
edit(2435,'dist=76.5+j*3.1','dist=SPAN-38.2+j*3.1')
edit(2435,'for(let t=10;t<107;t+=3)','for(let t=10;t<SPAN-7;t+=3)')
# Extend the rear lanes and dead ends up to their actual mouths.
edit(2453,'const {x,z,end152:side,name}=l,a=side===1?0:PI;', 'const {x,z,end152:side,name}=l,a=side===1?0:PI,extra=SPAN*.5-57.35;')
for a,b in [('-28.4,2.66,35.47','-28.4-extra*.5,2.66,35.47+extra'),('-29,.28,34.2','-29-extra*.5,.28,34.2+extra'),('-29,9.3,34.33','-29-extra*.5,9.3,34.33+extra'),('-42.22,.103,7.36','-42.22-extra,.103,7.36'),('side*46.74','side*(SPAN/2-10.61)'),('3.095*k','(SPAN/2-7.83)/16*k'),('n*3.095','n*(SPAN/2-7.83)/16')]:edit(2453,a,b)
edit(2200,'x-(v?0:48),z-(v?48:0));set.mews.lineTo(x+(v?0:48),z+(v?48:0)','x-(v?0:SPAN/2-9),z-(v?SPAN/2-9:0));set.mews.lineTo(x+(v?0:SPAN/2-9),z+(v?SPAN/2-9:0)')