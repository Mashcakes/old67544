const countyPools=()=>[L.aquatics,L.canyonClub];
const countyFlags=[];
function usPole(x,z,h){
 tr(x,z);propBounds(0,0,.23,.23,h);cylinder(0,.01,0,.094,h,'#d4d1c8',7);cylinder(0,.01,0,.32,.53,'#676d74',7);oval(0,h,0,.149,.157,.149,'#ffc978',7);countyFlags.push({x,z,h});tr()
}
function countyBreeze(){
 for(const f of countyFlags){if(!visible(f,12)||dist(p,f)>115)continue;tr(f.x,f.z,0,f.h-.19);
  const pt=(i,r)=>[i*.484,-r*.149-.079*i+.091*sin(i+worldTime*2.51),sin(i*1.35-worldTime*3.7)*.043*i];
  for(let i=0;i<8;i++)for(let j=0;j<13;j++){
   polygon([pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1)].map(([x,y,z])=>[x+f.x,y+f.h-.19,z+f.z]),i<3&&j<7?'#364679':j%2?'#faf4da':'#c94747');
   if(i<3&&j<7&&j%2===0){const [x,y,z]=pt(i+.5,j+.5);box(x,y-.021,z,.051,.051,.088,'#fffde8')}
  }
 }tr()
}
function countyPark(i,j,x,z,r){
 tr();flat(x,.031,z,92,92,'#799263');
 if(j===-9&&i<=1&&i>=0)northHalls(i,x,z,r);
 else if(i===2)unionBowl(x,z);
 else if(i===4||j===3)poolGround(i===4?L.aquatics:L.canyonClub);
 else fairGround(j===-3?L.routeEight:L.tailgate);
 for(const a of [-1,1])for(const b of [-1,1]){tr();if(i===2)palm3(x+42*a,z+42*b,10,r);else{palm3(x+44*a,z+40*b,9,r);tree3(x+37*a,z+42*b,6,r)}}tr()
}
function countyHome(i,j,X,Z,w,d,h,k,r,side,l){
 const rural=j===-9,one=k==='R',suburb=one&&mod(i*13+j+Number(side===1)+Number(X>center(i)),4),bungalow=suburb===1||suburb===2;
 if(one){w=Math.min(w,25);h=bungalow?5.18:suburb===3?9.6:14.45}
 let n=entrances.length;building(X,Z,w,d,h,k,r,side,l);const house=entrances[n];if(!one)return;
 const style=bungalow?(rural?'Craftsman bungalow':'Mission casita'):suburb===3?'Porch duplex':'Courtyard condos';
 house.countyStyle=style;house.template=bungalow||suburb===3?'residence':'loft';house.n=(rural?'Citrus ':'Canyon ')+(1100+n)+' · '+style;house.desc=style+' · '+(bungalow?'Front garden and driveway':suburb===3?'Twin porches and shared garden':'Contemporary loft');
 tr(X,Z);const trim=bungalow?(rural?'#495875':'#b66248'):'#574b54';
 if(bungalow)tapered(0,h+.34,0,w+1.59,2.1,d+1.26,w*.66,.19,trim);
 else for(const b of [-1,1])for(let y=4.64;y<h-1.84;y+=3.21){box(b*w*.29,y,side*(d*.5+.49),6,.24,1.19,trim);for(let k=-2;k<3;k++)box(b*w*.29+k*1.3,y+.23,side*(d*.5+.99),.075,.98,.082,'#ece5d3');box(b*w*.29,y+1.2,side*(d*.5+.99),5.9,.06,.12,'#ece5d3')}
 const away=X<center(i)?-1:1,dx=away*(w/2+.87),dz=side*d*.37;
 box(0,3.6,side*(d*.5+.92),7.98,.22,2.19,trim);for(const b of [-1,1]){box(b*3.6,.02,side*(d*.5+1.78),.32,3.61,.33,'#fff1d8');propBounds(b*3.6,side*(d*.5+1.78),.32,.33,3.64)}
 for(let k=-1;k<=1;k++){
  const x=dx+away*1.87,z=dz+k*4.93;
  if(rural){tree3(X+x,Z+z,4.42,r);tr(X,Z);for(let c=0;c<6;c++)oval(x+1.21*cos(c),2.94+.47*cos(c*2),z+1.38*sin(c),.16,.165,.16,'#ed9f41',5)}
  else{propBounds(x,z,.64,.68,2.04);cylinder(x,.03,z,.219,1.97,'#457963',7);for(let s of [-1,1]){box(x+s*.26,.79,z,.57,.19,.19,'#457963');cylinder(x+s*.45,.76,z,.128,s===1?.53:.84,'#457963',6)}}
 }
 tr()
}
function countyHouseInfo(l){
 const copy=l.countyStyle.includes('bungalow')?'Single-story with fruit trees':l.countyStyle.includes('casita')?'Single-story · desert garden':l.countyStyle.includes('duplex')?'Second floor and porch':'Upper unit with balcony';
 return `<div class="box"><strong>${l.countyStyle}</strong><p>${copy}${l.apron?' · Driveway':''} · ${district(l.x,l.z)}</p></div>`
}
function fairGround(l){
 const motor=l===L.routeEight;tr(l.x,l.z);flat(0,.048,0,81,51,motor?'#868687':'#bb996d');flat(0,.06,0,24,51,motor?'#595961':'#70a06b');
 for(const side of [-1,1])for(let i=0;i<3;i++){
  const x=side*(17+10*i),z=-6+side*6,accent=['#da574c','#4577a0','#ecb356'][i];
  for(const dx of [-3.6,3.6])for(const dz of [-3.21,3.21]){propBounds(x+dx,z+dz,.2,.2,3.7);cylinder(x+dx,.07,z+dz,.09,3.68,'#d7dcda',6)}
  tapered(x,3.55,z,8.3,1.76,7.7,3.21,.16,accent);for(let w=-3;w<=3;w++)box(x+w,3.17,z+3.66,1,.42,.21,w%2?'#fff0ca':accent);
  box(x,.07,z+1.79,5.63,1.06,1.17,'#c08550');propBounds(x,z+1.79,5.63,1.17,1.15);
  for(let n=-2;n<=2;n++)box(x+n*1.13,1.13,z+1.76,.79,.32+.15*(n%2),.51,motor?'#434352':n%2?'#9cbb59':'#efb953');
  streetBench(x,16,4.48,.81,1)
 }
 box(0,.07,-20,17,.8,8,'#815149');propBounds(0,-20,17,8,.88);
 for(let k of [-1,1]){box(k*8,.83,-20,.55,6,.51,'#59586d');box(k*6.57,.85,-18.3,1.5,2.5,1,'#252733');for(let y of [1.45,2.76])oval(k*6.57,y,-17.74,.5,.5,.12,'#414459',10)}
 box(0,5.14,-20,17.1,2.71,.61,motor?'#b33e39':'#2c4568');facadeType(0,6.44,-19.64,motor?'ROUTE 8':'GAME DAY',13.61,1.47,'#fff5cc',.69);
 for(let i=-7;i<=7;i++){const h=6.61-1.41*cos(i*.21);const y=6.61-1.41*cos((i+1)*.21);link([i*4,h,4],[(i+1)*4,y,4],.039,'#2a3640');box(i*4,h-.15,4,.196,.27,.196,i%2?'#ff6552':'#ffe586',.97)}tr();usPole(l.x-12,l.z-18,9.7)
}
function unionBowl(x,z){
 tr(x,z);flat(0,.048,0,80,91,'#597c61');flat(0,.059,0,41.71,84,'#47894f');
 for(let j=-5;j<=5;j++){
  flat(0,.064,j*7,39,.126,'#d8e9ca');if(abs(j)<5)flat(0,.063,j*7,38.85,3.4,'#519355');
  for(const s of [-1,1])for(let k=1;k<10&&j<5;k++){flat(s*8,.065,j*7+k*.7,.55,.079,'#cce4bd');flat(s*18.82,.065,j*7+k*.7,.72,.076,'#cfe6be')}
 }
 disc(0,.068,0,4.29,4.29,'#1f425f',20);ring(0,.071,0,4.31,.21,'#f9cd70',20);for(let s of [-1,1])for(let q of [-1,1]){const dx=s*1.29,a=dx+q*1.27;polygon([pt(dx-.27,.076,2.03),pt(dx+.27,.076,2.03),pt(a+.28,.076,-1.91),pt(a-.28,.076,-1.91)],'#ffd078')}
 for(let s of [-1,1]){
  flat(s*19.48,.065,0,.18,84,'#e2ede1');flat(0,.062,s*38.47,39,6.9,s>0?'#b95234':'#254465');
  for(let n=-8;n<=8;n++)flat(2*n,.065,s*38.48,.63,4.04,'#e5b966');
  cylinder(0,.06,s*42,.148,3.51,'#ffe275',8);box(0,3.51,s*42,7.25,.185,.185,'#ffe275');propBounds(0,s*42,.29,.29,3.6);for(const end of [-1,1])cylinder(end*3.55,3.53,s*42,.102,5.52,'#ffe275',7);
  for(let j=0;j<8;j++)for(let a of [-1,1]){
   const u=s*(26+j*1.24),v=a*16.2,high=.6+j*.57;
   box(u,.04,v,1.28,high,28.6,j%2?'#495371':'#505d78');propBounds(u,v,1.29,28.66,high+.04);
   box(u,high+.04,v,1.29,.09,28.8,j%3?'#eeaa53':'#ffe6af');
   for(let k=-10;k<=10;k++)box(u+s*.36,high+.15,v+k*1.3,.12,.49,.87,k%4?'#25557a':'#f08847')
  }
  for(let side of [-1,1]){
   const u=s*38,v=side*33.2;propBounds(u,v,.53,.53,15);cylinder(u,.02,v,.21,15,'#777d80',8);box(u,14.3,v,5.94,1.71,.44,'#393844');
   for(let n=-3;n<=3;n++)for(let r=0;r<2;r++)box(u+n*.79,14.51+r*.77,v+.23,.641,.65,.49,'#fff2c8',.96)
  }
  box(35.7*s,5.13,0,.41,2.41,30,'#213857');for(let n of [-1,1]){box(35.71*s,.01,12*n,.48,5.23,.4,'#293744');propBounds(35.71*s,12*n,.5,.42,5.2)}
  tr(x+35.7*s,z,-s*PI/2);facadeType(0,6.35,.232,'UNION STADIUM',25,1.48,'#fff6ce',.83);tr(x,z)
 }
 for(const sign of [-1,1]){propBounds(sign*17,-38,.54,.56,9);box(sign*17,.04,-38,.51,9,.54,'#4a5161')}
 box(0,7.17,-38,34.42,5.52,.75,'#182339');box(0,12.64,-38,34.53,.39,.75,'#edab4e');facadeType(0,11.69,-37.598,'WESTGATE',13.4,1.39,'#fff3cf',.68);
 tr();usPole(x+23,z-38,12)
}
function stadiumScore(s){
 const l=L.stadium;tr(l.x,l.z);
 for(let i=0;i<2;i++)facadeType(i?12:-12,10.26,-37.59,String(s.score[i]),4.1,2.5,'#ffcd68',.89);
 facadeType(0,9.06,-37.59,s.timer.split(' · ')[0],4,1.25,'#75f7d6',.88);tr()
}
function countyPlot(g,x,z,i,j){g.fillStyle=i===-9&&j===-3?'#60524c':'#436452';g.fillRect(x+8,z+8,SPAN-16,SPAN-16)}
function countyMap(g,s,cx,cz,d){
 g.save();const near=l=>abs(l.x-cx)<d*.75+53&&abs(l.z-cz)<d*.75+53;
 const l=L.stadium;if(near(l)){
  g.fillStyle='#479357';g.fillRect(l.x-20,l.z-42,40,84);g.fillStyle='#96c295';for(let i=-5;i<6;i++)g.fillRect(l.x-20,l.z+i*7,40,.62);
  for(const k of [-1,1]){g.fillStyle=k<0?'#416893':'#d4673e';g.fillRect(l.x-20,l.z+k*38.5-3.5,40,7);for(let i of [-1,1])g.fillRect(l.x+k*30-6,l.z+16*i-14,12,28)}
 }
 for(const site of countyPools())if(near(site)){
  g.fillStyle='#beaa94';g.fillRect(site.x-28,site.z-31,56,42);g.fillStyle='#1c92b8';g.fillRect(site.x-18,site.z-22,36,18);g.fillStyle='#5dc7d1';for(let i=1;i<6;i++)g.fillRect(site.x-18,site.z-22+3*i,36,.34)
 }
 for(const site of [L.tailgate,L.routeEight])if(near(site))for(let k of [-1,1])for(let i=0;i<3;i++){g.fillStyle=['#de815d','#5987b3','#dfb454'][i];g.fillRect(site.x+k*(16+10*i)-4,site.z-10+k*6,8,8)}
 if(s>.95)for(const site of blocks){if(!site.countyStyle||!near(site))continue;const b=site.bounds;g.fillStyle=site.i===-9?'#945c47':'#708296';g.fillRect(b.x-b.w/2,b.z-b.d/2,b.w,b.d)}
 g.restore()
}
function gameCurb(c){
 if(!G||!L.stadium||!G.league)return false;
 const {x,z}=L.stadium,dx=abs(c.x-x),dz=abs(c.z-z);if(Math.max(dx,dz)>65||Math.max(dx,dz)<48||Math.min(dx,dz)>48)return false;
 const f=dayFixture('stadium');return G.h>=f.hour-1&&G.h<f.hour+f.hours+.5
}
