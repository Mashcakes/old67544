# Same city seed, lots and sports coordinates. Move the entire soccer facility
# from its anchor (game, map, crowds and broadcast), not just the grass.
edit(790,"['pitch',-16,'Soccer pitch'", "['pitch',-22,'Soccer pitch'")
edit(2435,'flat(x,.038,z,10,96,stone);flat(x,.039,z,94,7,stone);', '''if(row===2){flat(x,.038,z,10,96,stone);flat(x,.039,z,94,7,stone)}else{
  flat(x+1.5,.036,z,5.97,96,stone);
  for(const s of [-1,1]){
   flat(x,.042,z+18.42*s,86.72,2.44,stone);
   flat(x+42.675*s,.041,z,2.63,38.94,stone);
   flat(x+45*s,.042,z,6.67,2.69,stone);
   for(const side of [-1,1])flat(x+42.674*s,.046,z+18.42*side,3.11,2.49,'#c19d7a')
  }
  flat(x+39.91,.043,z,5.67,2.69,stone)
 }''')
edit(2435,'[[x-16,13.8,19,.52],[x+21,11.2,11,.44]]','[[L.pitch.x,13.61,19,.52],[L.court.x,11.2,11,.44]]')
edit(2179,'(basket?11.2:13.8)+row','(basket?11.2:13.61)+row')
edit(2179,'for(let j=1;j<=4;j++)link([gx+s*j*.295,2.51-j*.48,z+3*k],[gx+s*j*.295,2.51-j*.48,z-3*k],.015,c,.015,4);', '''if(k===1)for(let j=1;j<=5;j++){
   const t=j/5;link([gx+s*t*1.5,2.5-2.432*t,z+3],[gx+s*t*1.5,2.5-2.432*t,z-3],.013,c,.013,4)
  }
  link([gx,2.5,z+3*k],[gx+s*1.5,.068,z+3*k],.032,c,.032,5);
  flat(gx+s*.77,.075,z+3*k,1.55,.074,c);''')
edit(2435,"flat(X,.061,z,.15,b*2,white);ring(X,.063,z,3,.14,white,26,.09);", "flat(X,.062,z,.15,b*2,white);ring(X,.067,z,3,.144,white,36,.09);disc(X,.071,z,.194,.194,white,12);")
edit(2179,'tr(a.x,a.z,yaw,a.lift68||0);','tr(a.x,a.z,yaw,a.y+(a.lift68||0));')
# A scoreboard and its supports were physically inside the end zone. Align
# every score glyph to the moved panel and keep uprights clear of play.
for x,y in [('-37.598','-44.05'),('-37.59','-44.04'),(',-38,',',-44.45,'),('s*42','s*42.68')]:
    t=src[2493-1];a=t.index('function unionBowl(');b=t.index('function countyPlot(',a);line(2493,t[:a]+t[a:b].replace(x,y)+t[b:])
edit(2493,'for(let n=-8;n<=8;n++)flat(2*n,.065,s*38.48,.63,4.04,\'#e5b966\');', '''flat(0,.073,42*s,39,.173,'#f4efdf');
  for(let n=-7;n<=7;n++){
   const t=n*2.31;quad(pt(t-1.37,.071,s*40.26),pt(t-.64,.071,s*40.26),pt(t+1.37,.071,s*36.78),pt(t+.64,.071,s*36.78),'#e5b966')
  }''')
section(790,"  disc(0,.024,0,21,21,'#bd7744',32)", ' }else if(flag){',part('sandlot107.js'))
edit(790,"flat(0,.039,s*36.45,42.31,6.2", "flat(0,.042,s*36.45,42.31,6.2")
# Keep white paint and entry rings off the playable surface while a game is on.
edit(2778,'for(let l of places)if(doorMark76(l)===l&&', 'for(let l of places)if(!(leagueIds.includes(l.id)&&leagueInTown(l.id))&&doorMark76(l)===l&&')
# One fascia, tied posts, a continuous landing on the actual face; preserve
# the original driveway datum, especially on the narrow 16 m lots.
edit(2435,'const gap=Math.min(2.035,w*.278-2.884);', '''const gap=Math.min(2.035,l.apron?abs(l.apron.x-l.bounds.x)-2.83:2.03);
  box(0,.022,.985,gap*2+.44,.073,1.99,light);box(0,.028,2.064,2.16,.033,.317,trim);
  box(0,3.012,1.059,2*gap+.224,.151,.235,trim);''')
edit(2435,'box(s*gap,.026,1.014,.177,3.079,.197,light);','box(s*gap,.084,1.014,.177,2.976,.197,light);box(s*gap,.076,1.014,.267,.416,.274,trim);')
edit(2435,"if(up&&h>8.2){box(0,3.731,.48,w*.67,.22,1.97,light);box(0,4.862,1.39,w*.65,.081,.108,trim);for(let j=-4;j<=4;j++)box(w*.081*j,3.932,1.39,.082,.969,.09,trim)}",'''if(up&&h>8.2){
   const span=Math.min(w*.61,9.31),d=span*.48;
   box(0,3.698,.592,span,.183,1.69,light);
   box(0,4.791,1.327,2*d+.081,.082,.077,trim);
   for(let j=-5;j<=5;j++)box(d*j/5,3.866,1.327,.069,.958,.079,trim);
   for(const s of [-1,1]){
    box(s*d,4.792,.656,.08,.081,1.295,trim);
    link([s*d*.862,3.122,.02],[s*d*.862,3.705,1.22],.067,trim,.067,5)
   }
  }''')
edit(2435,"tr(x,start,face<0?PI:0);flat(0,.022", "tr(x,start,face<0?PI:0);flat(0,.039")
edit(2435,'flat(0,.028,(i+.5)*len/n','flat(0,.047,(i+.5)*len/n')
edit(2453,' if((l.i===-9||l.j===-9)&&h<6)return;', ''' if((l.i===-9||l.j===-9)&&h<6)return;
 if(n<3||n===4||!l.extra||l.i===-9||l.j===-9)box(x,h+.264,z,w+1.017,.135,d+1.017,tint(col,.736));''')
edit(2453,'box(x-sign*w*.204,h+.357,z,u*1.213,.718,d*.954,col);box(x+sign*w*.271,h+.36,z,w*.39,.237,d*.954,tint(col,.854));', '''box(x-sign*w*.204,h+.37,z,u*1.213,.718,d*.954,col);box(x+sign*w*.271,h+.37,z,w*.39,.237,d*.954,tint(col,.854));''')
edit(2493,"if(isEstate67(house)){}else if(bungalow)tapered(0,h+.34,0,w+1.59,2.1,d+1.26,w*.66,.19,trim);",'''if(!isEstate67(house)&&bungalow){
  box(0,h+.269,0,w+1.61,.156,d+1.28,tint(trim,.78));tapered(0,h+.391,0,w+1.59,2.1,d+1.26,w*.66,.19,trim);
  box(0,h+2.431,0,w*.667,.155,.322,tint(trim,.829))
 }else if(isEstate67(house)){}''')
edit(2493,' box(0,3.46,side*(d*.5+.92),post*2+.73,.22,2.19,trim);', ''' if(!isEstate67(house)){
 box(0,.023,side*(d*.5+1.146),post*2+.451,.082,2.292,'#dfc4aa');
 box(0,3.46,side*(d*.5+.92),post*2+.73,.22,2.19,trim);
 box(0,3.28,side*(d*.5+1.812),post*2+.324,.189,.281,'#fff1d8');''')
edit(2493,'propBounds(b*post,side*(d*.5+1.78),.32,.33,3.49)}','propBounds(b*post,side*(d*.5+1.78),.32,.33,3.49)}}')
edit(2493,"const top=Math.max(height+.42,8.53);", "const top=height<7?8.53:height+.35;")
edit(2493,"if(height<11&&rural)tapered(x,top+.32", "if(height<11&&rural)tapered(x,top+(height<7?.32:0)")
edit(2493,"if(!rural){box(x,top+.23", "if(!rural){box(x,top+(height<7?.23:0)")
edit(2453,"if(l.campus||l.id==='boathouse')return;\n tr(x,base,side<0?PI:0);", "if(l.campus||l.id==='boathouse'||isEstate67(l))return;\n tr(x,base,side<0?PI:0);")