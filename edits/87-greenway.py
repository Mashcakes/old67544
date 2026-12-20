# A new river corridor behind the existing doors, plus two wooded reserves.
# Alter the BACK of these lots only. Address IDs, street frontage, driveways,
# the order of the street RNG, and the contents of existing houses are fixed.
before(2453,part('greenway87.js'))
after(2179,part('wildlife87.js'))
edit(2540,'building(X,Z,w,d,h,k,r,zz,l);', '''if(!l||j===0){const a=lotDepth87(i,j,xx,zz,d,k);Z+=zz*(d-a)*.5;d=a}
building(X,Z,w,d,h,k,r,zz,l);''')
edit(2457,'flat(x+1.5,.019,z+1.5,w+3,d+3,', 'flat(x,.017,z,w+.94,d+.79,')
edit(2453,'if(!work&&k===\'R\'&&cost>1.03)',"if(j!==0&&!work&&k==='R'&&cost>1.03)")
edit(2453,'46.6:42)*s,z-3*s)', '46.6:42)*s,z-(j===0&&i>=-8?16:3)*s)')
edit(2510,"else if(isRink)iceGardens(x,z);else{", "else if(isRink)iceGardens(x,z);else if(woods87(i,j))reserve87(x,z,i,j);else{")
edit(2511,'tree3(X,Z,r(4,8),r)', 'if(woods87(i,j)){r(4,8);r()}else tree3(X,Z,r(4,8),r)')
edit(2512,'if(!isRink&&!isOval&&!filmPark&&!motorPark)', 'if(!isRink&&!isOval&&!filmPark&&!motorPark&&!woods87(i,j))')
edit(2515,'palm3(X,Z,r(6,10),r)', 'palm3(X,j===0&&abs(Z-z)<14?z+(Z<z?-16:16):Z,r(6,10),r)')
edit(2516,'const [X,Z]=place(r(-33,32),r(-31,30));', 'let [X,Z]=place(r(-33,32),r(-31,30));if(j===0&&abs(Z-z)<14)Z=z+(Z<z?-17:17);')
edit(2552,'catalogParcels();build74();','catalogParcels();build74();river87();')
edit(2210,'frontage76(ctx,s,big,cx,cz,w/s);', 'frontage76(ctx,s,big,cx,cz,w/s);mapRiver87(ctx,s,big,cx,cz,w/s);')
edit(1475,'map74(ctx,s,true,cx,880/s);ctx.restore();','map74(ctx,s,true,cx,880/s);mapRiver87(ctx,s,true,cx,cz,880/s);ctx.restore();')
edit(790,'function serviceSearch(l){return [',"function serviceSearch(l){return [l.green87?'nature birds wildlife forest nature reserve trails hiking park greenway river fishing bridge water wetlands birding':'',")
edit(2179,'if(L[o.id]?.ramp74)return ', 'if(L[o.id]?.green87)return greenPage87(L[o.id]);\n if(L[o.id]?.ramp74)return ')
edit(2049,'function advanceBay86(){', 'function advanceBay86(){\n if(bay86().day<G.day)rainfall87();')
after(1027,'g.green87=readGreen87(raw.green87,g.day);')
edit(2772,'warningLights();activeCoast();', 'warningLights();activeCoast();animateGreen87();')
edit(1650,'${forecastCard72()}', '${forecastCard72()}${outdoors87()}')
edit(1551,'<h2>Coastal weather</h2>', '<h2>Río Palma</h2><p>See Palmera Daily for trail conditions. Follow the blue ribbon across the map to the river bridges, marsh and nature reserves. Visit the trail markers on foot, observe seasonal wildlife and restore a bank. Rain and tree cover affect runoff, downstream visibility and the bay’s fish population.</p><h2>Coastal weather</h2>')
edit(286,'</style>',part('greenway87.css')+'\n</style>')
# Chase cameras used to stop inside the recessed door or an awning. Keep
# vertical ledges separate from walk blocking, allow the camera to slide in.
edit(2456,'addSolid(x,z,w,d,h);', 'addSolid(x,z,w,d,h);registerFace87(l,h,face);')
line(2756,'''len=chaseClear87(target,yaw,pitch,len,c);
if(!c&&len<1.59){target.y=1.6*p.f.height+jump;len=.055;pitch=cl(pitch-.14,-.11,.59)}''')
edit(2795,'!exchange&&!c&&camMode!==1','!exchange&&!c&&camMode!==1&&CAM.len>.09')
edit(1654,'if(solid(mid.x-sin(yaw)*f,mid.z+cos(yaw)*f,.19,mid.y+f*tilt))','if(cameraBlock87(mid.x-sin(yaw)*f,mid.z+cos(yaw)*f,mid.y+f*tilt))')
edit(2465,'(d/2+.015)','(d/2+.045)')
edit(2493,'b.w/2+(i?.04:.64)','b.w/2+(i?.354:.64)')
# Nudge the lot windows clear of tall furniture, mount theater screens
# flush above their wall, keep chairs, dishes and demo cars within the grid.
edit(1475,'for(let x of [-5.2,.72,5.13]){', 'for(let x of [-5.2,.72,5.13]){if(!clearSill87(x,-1,2.85))continue;')
edit(1475,'if(CAM.eye[0]<1.6){const X=', 'if(CAM.eye[0]<1.6&&clearSill87(2.21,1,2.16,true)){const X=')
edit(2700,"if(!home||s>0)for(let x of [-4,3.9]){", "if(s>0||!home&&theme!=='theater'&&theme!=='beacon'&&!classHalls.includes(theme))for(let x of [-4,3.9]){if(!clearSill87(x,s,2.62))continue;")
edit(2689,"}else if(k==='screen'){", "}else if(k==='screen'){\n  tr(0,-ROWS*TILE/2+.238);")
edit(2689,"z=k==='lesson'?.486:s*.485;", "z=k==='lesson'?.342:s*.343;")
edit(2689,'cylinder(i,.11,.41,.21,.55,\'#522f38\',9,.32)','cylinder(i,.11,.294,.21,.55,\'#522f38\',9,.287)')
edit(2651,'tr(pos.x,pos.z,f.r*PI/2);',"tr(pos.x,pos.z,f.r*PI/2,0,f.prop==='lens'?.854:1);")
edit(2652,'w+.055,z+.055','w-.022,z-.022')
edit(1475,'box(x,.413,.56,.49,.084,.32','box(x,.413,.423,.49,.084,.32')
edit(1475,'box(x,.461,.564,.472,.08,.31','box(x,.461,.425,.472,.08,.31')
edit(1475,'box(x+.18*i,.04,.59,.061,.393,.066','box(x+.18*i,.04,.466,.061,.393,.066')
edit(2105,'size=isOpenRide({type})?.99:Math.min(.8,3.74/CAR[type].l)', 'size=Math.min(isOpenRide({type})?.93:.77,2.13/CAR[type].l)')
edit(2105,'2.55,.1,3.89', '2.42,.1,2.42')
edit(2105,'s*1.225,.122,0,.04,.015,3.84','s*1.176,.122,0,.04,.015,2.37')
edit(2710,'tr(x,z,worldTime*.3+i);', 'const pt87=petFloor87(x,z,i);tr(pt87.x,pt87.z,worldTime*.3+i);')
edit(1748,'const base=pos||{x:-2.4+i*.64,z:3.5}', 'const base=pos||petFloor87(-2.4+i*.72,3.5,14+i)')
edit(2795,"else if(sea>0)humanoid(p.f,", "else if(sea>0)humanoid(coastGear87(),")
edit(2435,'humanoid(p.f,p.x,p.z,a+(r?.78:0)', 'humanoid(coastGear87(),p.x,p.z,a+(r?.78:0)')
edit(2435,"const tank=surf.kit==='tank';humanoid(tank?{...p.f,look:32}:p.f,", 'humanoid(coastGear87(),')
edit(790,'function resetSurf(){surf={deep:false', '''function coastGear87(){
 if(!['tank','board'].includes(surf.kit))return p.f;
 return {...p.f,look:surf.kit==='tank'?32:p.f.look>=70?p.f.look:72,pal:{...p.f.pal,shirt:'#203b53',pants:'#153746',accent:'#36c5b3'}}
}
function resetSurf(){surf={depth:0,aim:0,deep:false''')
edit(790,"'Waterfront · Sharks beyond the yellow buoys'", "'Waterfront · '+tide85().name+' · Swim inside the buoys'")