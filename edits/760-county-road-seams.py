# Both roads use their surveyed centerline for the render, lane frame, GPS
# and collisions. Ease into the four existing grid arms, not across them.
before(1475,part('junctions760.js'))
unique690('push(local553(k(0),k(1)))','push(cutPoint760(k(0),k(1)))')
unique690('spine617.push(at617(k(0),k(1)))','''const u617=k(0),v617=k(1);
   spine617.push(at617(mix(u617<132?0:264,u617,easeBody((v617-18)/20)),v617))''')
# No dangling paint outside the grid. The crossing generator already paints
# all four arms. Keep one set of stripes instead of two different spacings.
region711('function roadPaint(i,j,x,z,k,signal){',' if(!signal&&!circle89(i,j)', 'function roadPaint(i,j,x,z,k,signal){\n')
unique690('if(i+dx<EDGE||j+dz<EDGE||!dx&&malls94.has', 'if(i+dx<EDGE&&!gate553(j,true)||j+dz<EDGE&&!gate553(i,false)||!dx&&malls94.has')
unique690("if(approach152(i,j,b)){tr(hx,hz,b*PI/2);flat(3.66,.026,11.37,6.89,.34,'#ede7d5')}","""if(approach152(i,j,b)){
   const west=b===1&&i===EDGE,north=b===2&&j===EDGE;
   if((west||north)&&!gate553(west?j:i,west))continue;
   tr(hx,hz,b*PI/2);const w=west||north?5.19:6.89;
   flat(.215+w/2,.026,11.37,w,.34,'#ede7d5')
  }""")
unique690('if(d<h0-7.8){','if(d<h0-5.2){')
region711('   const flare=q=>1.32*easeBody((q.x-h0+17)/9);','   if(d<h0-16.5)for', '''   approach760(a,b,true);
''')
unique690('if(end633>=7.4){','if(end633>=4.8){')
region711('   const wide=q=>1.32*easeBody((17-e633(q))/9)', '   if(end633>16.5)', '''   approach760(a,b,false);
''')
unique690("if(end633>16.5)for(const k of [-1,1])S(k*3.83,k*3.94,-.006,'#efe6d4',.12);", "if(end633>16.5)for(const k of [-1,1])if(k>0||a.z>FARM617.z+55||abs((a.x+b.x)/2-FARM617.x)>9.6)S(k*3.83,k*3.94,-.006,'#efe6d4',.12);")
unique690('gravel(131,221,58,34);gravel(131,204,16,16);', 'gravel(131,221,58,34);drive760();')
# Lanes meet the real east edge of the curved pavement. Posts, GPS region
# and speed limit must not migrate onto the through road with them.
unique690('const lot=k===1&&near||k===-1&&crossing748(d,v);', 'const lot=k===1&&near||k===-1&&crossing748(a,b);')
unique690('const crossing748=(x,z)=>lanes748.some(b=>abs(z-b.gate.z)<6.4&&abs(x-b.gate.x)<8);', '''function crossing748(a,b){
 const c=off553(a,-4.48),d=off553(b,-4.48);
 return lanes748.some(({gate:g})=>abs(g.x-c.x)<14&&g.z+6.38>Math.min(c.z,d.z)&&g.z-6.38<Math.max(c.z,d.z))
}''')
unique690('&&abs(q.z-b.gate.z)<25+pad)return b;', '&&abs(q.z-b.gate.z)<25+pad&&(pad||!frame576(q).along||abs(frame576(q).offset)>6.13))return b;')
unique690("flat(x+55,-.014,z,105,8.44,'#5c5d62');flat(x+103,-.005,z,12,15,'#5c5d62');", "mouth760(b);flat(x+54.5,-.014,z,89,8.44,'#5c5d62');flat(x+103,-.005,z,12,15,'#5c5d62');")
unique690('flat(x+9,.011,z-1.9,.184,3.76,','flat(x+10.55,.011,z-1.94,.184,3.76,')
unique690("flat(x+55,.01,z+s*3.94,99,.09,'#e7dccb');", "flat(x+53.5,.01,z+s*3.94,87,.09,'#e7dccb');")
unique690('const tx=px+(i%2?1:-1)*1.4,tz=pz+s*7.94;','''const tree=plant760(px,pz,s,i);
    if(tree){const {x:tx,z:tz}=tree;''')
unique690("addSolid(tx,tz,.32,.32,3.55,'scenery');", "addSolid(tx,tz,.32,.32,3.55,'scenery')}")
unique690('flat(0,-.005,depth+2.86,1.92,6.7,', 'const path760=abs(z-b.gate.z)-depth-4.26;flat(0,-.005,depth+path760/2,1.92,path760,')
# Don't put a scrub patch through a porch, a parking space or a walkway.
unique690('if(!valley553(q)||court576(q)||frame576(q).along)continue;', 'if(!valley553(q)||court576(q)||frame576(q).along||at748(q,3))continue;')
