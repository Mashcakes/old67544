  // Liberty's plate, rubbers, dirt paths and foul lines use the same
  // 13-unit distances as plate75. Chalk is coplanar, not floating tubes.
  const sand='#c98856',grass='#689953';
  for(let j=-3;j<=3;j++)flat(j*9.26,.019,-6,9.26,55,j%2?'#588856':'#548257');
  const ground=(i,r,y)=>pt(sin(i*PI/48-PI/4)*r,y,13-cos(i*PI/48-PI/4)*r);
  for(let i=0;i<24;i++){
   quad(pt(0,.024,13),ground(i,31,.024),ground(i+1,31,.024),pt(0,.024,13),sand);
   quad(ground(i,50,.032),ground(i+1,50,.032),ground(i+1,51.8,.032),ground(i,51.8,.032),'#bb835c')
  }
  quad(pt(0,.029,11.26),pt(11.26,.029,0),pt(0,.029,-11.26),pt(-11.26,.029,0),grass);
  disc(0,.033,0,2.22,2.22,sand,24);flat(0,.041,0,.855,.272,white);
  for(let i=0;i<4;i++){
   tr(x,z,i*PI/2);disc(0,.033,13,2.19,2.19,sand,14);
   if(i)flat(0,.045,13,.85,.85,white)
  }
  tr(x,z);
  flat(0,.048,13,.678,.526,white);quad(pt(-.339,.048,13.26),pt(.339,.048,13.26),pt(0,.048,13.53),pt(0,.048,13.53),white);
  for(const s of [-1,1]){
   quad(pt(0,.041,12.91),pt(s*37,.041,-24.09),pt(s*37,.041,-23.91),pt(0,.041,13.09),white);
   for(const off of [-1,1]){flat(1.26*s+off*.537,.044,12.98,.084,2.39,white);flat(1.26*s,.044,12.98+off*1.155,1.087,.083,white)}
   const u=s*37.05;propBounds(u,-24.15,.18,.18,8.15);cylinder(u,.021,-24.15,.081,8.12,'#f2c24d',7);
   flat(s*27,.028,1,2.27,23,'#c6a687');flat(s*27,.034,23,2.27,21,'#c6a687');flat(s*35.48,.029,33,19.24,2.13,'#c6a687')
  }