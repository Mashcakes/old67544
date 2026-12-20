# The arrow is a decal, not a pair of rods. Keep the entire stencil in
# one plane, including signs, curves and the sloping sides of a slip lane.
before(2435,part('trim104.js'))
section(2453,'   flat(s*2.62,-.019,s*29', '\n  }\n }else if(local||tree){', '   paintArrow104((u,t)=>pt(s*2.62+u,-.037,s*(29-t)),1)')
edit(2453,"tr();flat(x,-.029,hz+4.86,12,.27,'#d5d2c7');flat(hx+4.86,-.029,z,.27,12,'#d5d2c7');",'tr();')
edit(2453,"flat(5.58,-.009,0,.18,1.69,'#f4ebdb');for(const s of [-1,1])link([5.58,-.006,-.905],[5.58+s*.47,-.006,-.293],.097,'#eee6d1',.083,4)","paintArrow104((u,t)=>pt(5.58+u,-.012,-t),.54)")
section(2493,' for(let k of [-12,0,12]){const z=b.z+k;flat(x,.057', ' for(const [i,s] of [first,last].entries()){', ''' const dist104=Math.min(12,b.d*.47);
 for(const offset of [-dist104,0,dist104])paintArrow104((u,t)=>pt(x+u,.053,b.z+offset-t*side),.56);
''')
section(2435,' link([-1.12,y-.14,.224]', '\n tr()\n}', " paintArrow104((u,t)=>pt(-1.13+u,y+.156+t,.236),.192,'#fffeeb',.67)")
edit(2453,'const edge=(t,w,h)=>at(t,w,h);', '''const edge=(t,w,h)=>at(t,w,h);
  if(main)for(const s of [-1,1])paintArrow104((u,t)=>at(SPAN/2+(v?-s:s)*(27+t),2.31*s+u,.023),.92);''')
# Anchor pedestrian approaches to the true wall and sidewalk, not the old
# uniform plot. Preserve all address IDs and all rolls of the map generator.
edit(2541,"flat(X,.018,z+zz*39,2.4,13,'#bcb0a1');",'')
edit(790,'const bay={x,z,a:side<0?PI:0,len,front,curb,lot:l.id};', '''const r104=run94(l.i,l.j+Number(side>0),false),newEdge104=shift94(r104,x-road(l.i));
 const bay={x,z,a:side<0?PI:0,len:len+side*newEdge104,front,curb:curb+newEdge104,lot:l.id};''')
edit(790,"tr();flat(x,.049,(front+curb)/2,5.02,len,'#aca69d');", "tr();flat(x,.049,(front+bay.curb)/2,5.02,bay.len,'#aca69d');")
edit(790,'(front+curb)/2,.133,len,','(front+bay.curb)/2,.133,bay.len,')
edit(790,'driveMouth(x,curb,true,','driveMouth(x,bay.curb,true,')
edit(2491,'addDriveway(l,kind);urbanFacade','addDriveway(l,kind);path104(l,face);urbanFacade')
# Residential fronts used to receive two windows, two awnings and sometimes
# two roofs. Reuse each previous style's trim on one attached assembly.
edit(2453,'if(!l.extra||l.countyStyle||l.i===-9||l.j===-9||n<2){', 'if((l.i===-9||l.j===-9)&&h<6)return;\n if(!l.extra||l.countyStyle||l.i===-9||l.j===-9||n<2){')
section(2453,'  const color=up?'," }else{\n  const title=l.forecourt?",'  porch104(l,w,h,side,up);')
section(2453,'  }else if(m===1||m===3){'," }else if(k==='S'&&m===2){",'''  }else if(m===0&&l.i!==-9&&l.j!==-9)box(-w*.26,h-.5,-d*.35,.93,3.79,1.32,rust);
''')
section(2453," }else if(k==='S'&&m===2){", " }else if(k==='D'&&l.seq%3===1){",'')
edit(2453,"const u=s*w*.36;\n    box(u,3.7,.22,.57,h-3.42", "const u=s*w*.348;\n    box(s*w*.468,3.7,.22,.39,h-3.42")
edit(2453,"const title=l.forecourt?'MART':l.sign67||", "const title=l.forecourt?'MART':l.id==='home'?'SUNSET APTS':l.sign67||")
edit(2453,'const size=Math.min(w*.79,Math.max(10,title.length*1.04));','const size=Math.min(w*(l.agency?.56:.79),Math.max(8.1,title.length*1.06));')
edit(2453,'box(0,3.25,.41,size,1.51,.4,col);',"box(0,3.25,.26,size,1.51,.7,col);")
edit(2453,'box(s*w*.38,5.42,.38,1.43,6.46,.1,l.col,.12);', 'box(s*w*.38,5.42,.193,1.43,6.46,.473,l.col,.12);')
edit(2453,'pt(x-n*.51,3.44,.18),pt(x+n*.51,3.44,.18)', 'pt(x-n*.502,3.214,.012),pt(x+n*.502,3.214,.012)')
edit(2453,"for(let j of [-1,1])box(w*s*.204+j*1.05,.08,2.73,.55,.431,.57,col)","for(let j of [-1,1]){const at=w*s*.204+j*1.05;box(at,.029,2.73,.55,.445,.57,col);box(at+.22*j,.454,2.73,.09,.41,.57,col)}")
edit(2453,'cylinder(w*s*.204,.03,2.74,.108,.78,','cylinder(w*s*.204,.03,2.74,.108,.779,')
edit(2453,"disc(w*s*.204,.83,2.74,.71,.71,'#e2cfaa',9)","cylinder(w*s*.204,.77,2.74,.7,.087,'#e2cfaa',10)")
edit(2493,'box(0,3.6,side*(d*.5+.92),7.98,.22,2.19,trim);for(const b of [-1,1]){box(b*3.6,.02,side*(d*.5+1.78),.32,3.61,.33,\'#fff1d8\');propBounds(b*3.6,side*(d*.5+1.78),.32,.33,3.64)}', '''const post=house.apron?Math.min(3.44,abs(X-house.apron.x)-2.92):3.42;
 box(0,3.46,side*(d*.5+.92),post*2+.73,.22,2.19,trim);for(const b of [-1,1]){box(b*post,.02,side*(d*.5+1.78),.32,3.47,.33,'#fff1d8');propBounds(b*post,side*(d*.5+1.78),.32,.33,3.49)}''')
# No windows behind garage doors and no cut-off residential signs. Facade
# details face outwards even when the entrance is on the reverse wall.
edit(2475,'Y=base+j*3.35;',"Y=side===face&&!j&&(kind!=='R'||l.id==='home')?Math.min(4.965,h-1.85):base+j*3.35;")
edit(2479,"kind!=='R'||!l?.private", "kind!=='I'&&(kind!=='R'||!l?.private)")
line(2481,'display104(l,x,Z,w,side,color);')
line(2482,"if(l.campus||l.id==='boathouse')box(x,3.46,Z+side*.1,Math.min(13,w*.63),.95,.34,color,.22);")
line(2484,'entry104(l,x,Z,side,storefront);')
edit(2453,"if(y>2.68&&y<4.73&&out<(dx<4?2.01:1.38))", "if(y>2.24&&y<4.93&&out<(f.l.shade104?2.71:dx<4?2.21:1.38))")
# Make inside details observe cutaway walls and reserved wall fixtures.
edit(2689,"tr(0,-ROWS*TILE/2+.238);", "if(!wall104(-1))return tr();tr(0,-ROWS*TILE/2+.227);")
edit(2689,"if(CAM.eye[2]>-1.45){", "if(wall104(-1)){")
edit(2689,"else if(t!=='theater'&&!avenueTrim(t,z,w,accent)){", "else if(t!=='theater'&&clearSill87(0,-1,3.97)&&!avenueTrim(t,z,w,accent)){")
edit(2705,"else box(0,2.2,-d*.5+.09,w*.7,.5,.06,tint(col,.62))", "else if(wall104(-1)&&theme!=='theater'&&clearSill87(0,-1,w*.7))box(0,2.2,-d*.5+.09,w*.7,.5,.06,tint(col,.62))")
edit(1475,'if(CAM.eye[2]<-1.45)return;', 'if(!wall104(-1))return;')
edit(1475,'if(CAM.eye[0]<1.6&&clearSill87', 'if((camMode===1||CAM.eye[0]<(camMode===0?w*.5-.17:1.6))&&clearSill87')