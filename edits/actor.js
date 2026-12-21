// -Z is forward for every character, including all garment fronts.
function clothBand(y1,y2,rx,rz,tx,tz,col,shift=0,fold=0){
 const count=fold?20:12;
 function tip(i,top){let a=TAU*i/count,pleat=!top&&fold&&i%2?.93:1;return pt(sin(a)*(top?tx:rx)*pleat,top?y2:y1+fold*cos(a*4),-cos(a)*(top?tz:rz)*pleat+(top?0:shift))}
 for(let i=0;i<count;i++)quad(tip(i,0),tip(i+1,0),tip(i+1,1),tip(i,1),col,.88+.11*sin((i+.5)*TAU/count)+(fold&&i%2?.07:0));
}
function humanoid(f,x,z,a,phase=0,moving=0,y=0,scale=1,act='',simple=false){
 const skin=f.pal.skin,shirt=f.pal.shirt,pants=f.pal.pants,hair=f.pal.hair,accent=f.pal.accent||'#ed9a58',shoe=f.pal.shoes||'#252738',fem=f.gender==='woman',wide=[1,.9,1.15][f.body],lk=f.look,has=(...x)=>x.includes(lk);
 let time=realTime+(x+z)*.23,preview=act==='preview',seated=act==='seat',fallen=act==='down',leap=act==='jump',dance=act==='dance'||act==='stereo'||act==='disco',sprinting=cl((moving-.72)*3.6,0,1);
 if(dance){moving=.55;phase=worldTime*6.8;a+=sin(phase)*.32}
 const swing=sin(phase),sw=swing*moving,breath=sin(time*2.7)*.008,step=1-abs(swing),bob=step*.048*moving+breath+(seated?-.39:0)+(leap?.035:0);
 tr(x,z,a+(preview?sin(realTime*.61)*.052:0),y,f.height*scale);
 if(y<.12&&!seated)disc(0,.029,0,fallen?.79:.395*wide,.35,'#484052',10);
 roll=fallen?1.54:act==='stumble'?.45:dance?cos(phase)*.17:sw*.026+sin(time*1.31)*.009;
 leanPose=leap?.13:sprinting*.155+(act==='reach'?.36:act==='limp'?.19:seated?.085:0);
 const hip=.815+bob,should=1.36+bob,waist=hip+.14,shoulder=(fem?.247:.273)*wide,waistW=(fem?.183:.219)*wide;
 let dress=has(5,9,12,13,27),skirt=dress||has(7,19,29),bare=skirt||has(15,24),hem=hip-({5:.29,7:.26,9:.66,12:.33,13:.37,19:.48,27:.57,29:.174}[lk]||0),suit=has(6,20,21),light=has(1,5,7,10,12,13,15,16,18,22,24,26,27,28),sleeveless=has(9,12,22,24,27);
 const boot=f.shoes===3,high=boot||f.shoes===2,flatShoe=f.shoes===5,shorts=has(15,24);
 for(let side of [-1,1]){
  let q=side*sw,lift=Math.max(0,side*cos(phase))*moving,footZ=-q*(.32+.06*sprinting),footY=.118+lift*(.17+.13*sprinting),kneeY=.462+bob+lift*.085;
  let x0=side*.118*wide;
  let knee=[x0,kneeY,-q*.145-.045-lift*.16],foot=[x0+side*.009,footY,footZ];
  if(leap){knee=[x0,.53+side*.09,-.19-side*.11];foot=[x0,.25+side*.08,.12-side*.23]}
  if(seated){knee=[x0,.49,-.35];foot=[x0,.12,-.4]}
  let thick=has(17,18,22,25)?1.12:1;
  if(!skirt||hem<hip&&hem>knee[1]+.015||seated){
   let start=[x0,hip+.072,0];
   link(start,knee,(bare?.096:.116)*wide*thick,bare?skin:pants,bare?.072:.097*wide*thick,7);
   if(shorts)link(start,[x0,knee[1]+.048,knee[2]],.127*wide,pants,.113*wide,7);
   if(has(15,25))box(x0*1.77,knee[1]+.088,knee[2]*.58,.064,.147,.16,tint(pants,.81));
  }
  if(!skirt||hem>foot[1]-.05||leap||seated){
   let q0=knee;if(skirt&&!seated&&hem<knee[1]-.025){let v=cl((knee[1]-hem-.018)/(knee[1]-foot[1]),0,1);q0=knee.map((n,i)=>mix(n,foot[i],v))}
   link(q0,foot,(bare?.081:.096*wide)*thick,bare?skin:pants,bare?.051:.084*wide*thick,7);
  }
  if(high)cylinder(foot[0],foot[1]-.07,foot[2],.097*wide,boot?.24:.164,shoe,8,.085*wide);
  tapered(foot[0],foot[1]-.101,foot[2]-.052,.179*wide,flatShoe?.064:.109,.297,.156*wide,.252,shoe,0,0,.018);
  box(foot[0],foot[1]-.109,foot[2]-.058,.182*wide,f.shoes===4?.045:.028,.3,flatShoe||boot||f.shoes===1?tint(shoe,.51):'#efe2c8');
  if(!simple&&!flatShoe&&!boot&&f.shoes!==1)box(foot[0],foot[1]+.006,foot[2]-.10,.113,.012,.055,accent);
 }
 if(!skirt||seated)tapered(0,hip-.014,0,.453*wide,.184,.286,waistW*2.12,.295,pants);
 const front=-.17,topColor=lk===17?'#e1dbc9':lk===21?pants:lk===22?pants:shirt;
 let top0=waist-.028;let bodyDepth=fem?.313:.316;
 tapered(0,top0,0,waistW*2.05,.243,.289,shoulder*1.91,bodyDepth,topColor);
 tapered(0,top0+.241,0,shoulder*1.91,.198,bodyDepth,shoulder*2,.281,topColor);
 tapered(0,should+.002,0,shoulder*2,.058,.285,.267,.241,topColor);
 if(skirt&&!seated){
  const col=dress?shirt:pants,pleat=has(7,12,19,27),bottomX=(has(9,13)?.286:lk===29?.303:.353)*wide,depth=.222+abs(sw)*cl((hip-hem)*.44,0,.24)+(leap?.17:0),sway=sin(phase+.62)*moving*.032;
  clothBand(hip-.021,waist+.018,.269*wide,.202,waistW*1.135,.168,col);
  clothBand(hem,hip-.02,bottomX,depth,.269*wide,.202,col,sway,pleat?.009:0);
  clothBand(hem-.01,hem+.022,bottomX*1.008,depth+.003,bottomX*.999,depth,has(12,7,27,29)?accent:tint(col,.77),sway,pleat?.009:0);
  if(!simple&&lk===27)for(let i=0;i<5;i++)for(let j=0;j<10;j++){let a=j*.628+i*.39,t=(i+.5)/5;oval(sin(a)*mix(bottomX,.27*wide,t),mix(hem,hip,t),cos(a)*mix(depth,.2,t)+sway*(1-t),.025,.029,.024,accent,4)}
 }
 if(has(0,2,3,4,5,6,7,8,9,10,11,13,14,16,17,18,19,20,21,22,23,25,28,29)){
  let band=has(0,5,9,11,13,16,19,21,22,23)?accent:tint(shirt,.57);
  tapered(0,waist-.005,0,waistW*2.33,.05,.344,waistW*2.25,.34,band);
  if(!simple&&has(2,4,5,6,7,9,13,16,20,21,28))box(0,waist-.002,-.178,.071,.044,.018,'#edbd78');
 }
 if(lk===2){tapered(0,hip-.23,.012,.63*wide,.384,.432,waistW*2.12,.341,shirt);box(0,hip-.19,-.198,.012,.34,.013,tint(shirt,.56))}
 if(has(0,1,3,8,11,14,16,23,25,26,28))tapered(0,hip+.024,0,waistW*2.22,.131,.325,waistW*2.06,.302,shirt);
 if(has(0,2,6,8,14,19,20,21,25,29)){
  box(0,waist+.043,-.162,has(0,8,14,19,29)?.177:.124,.399,.021,has(14,29)?accent:'#eee1c8');
  for(let side of [-1,1]){let xx=side*.16*wide;
   link([xx,should+.025,-.148],[side*.068,waist+.05,-.177],suit?.067:.028,lk===0?accent:tint(shirt,1.18),.016,5);
   if(has(8,14,25))box(xx*1.09,should-.165,-.16,.095,.068,.025,tint(shirt,.78))
  }
  if(lk===0){box(0,should-.278,.165,.232,.232,.018,accent);box(0,should-.19,.178,.217,.032,.012,'#fbd38c');box(.026,should-.27,.179,.026,.127,.018,'#302738')}
 }
 if(lk===3){box(0,should-.046,.148,.34,.188,.146,tint(shirt,.8));box(0,waist+.032,-.158,.246,.122,.035,tint(shirt,.78));for(let side of [-1,1])box(side*.047,1.195+bob,-.171,.012,.155,.014,accent)}
 if(has(4,6,21)){tapered(0,should-.302,-.182,.069,.31,.017,.041,.017,lk===4?accent:'#5b3445');box(0,should-.046,-.185,.067,.064,.021,lk===4?accent:'#5b3445')}
 if(has(1,16,28,10))box(-.13*wide,should-.185,-.16,.116*wide,.116,.018,tint(shirt,.84));
 if(lk===17){box(0,hip-.007,0,.444*wide,.232,.318,pants);box(0,waist,-.153,.31*wide,.305,.044,pants);for(let side of [-1,1])link([side*.138,should+.037,-.076],[side*.112,waist+.228,-.18],.037,pants,.036,4)}
 if(has(7,9,12,13,18,19,20,22,27,5)){
  polygon([pt(-.112,should+.037,-.153),pt(.112,should+.037,-.153),pt(0,should-(has(9,13)?.156:.056),-.172)],skin);
  if(!simple)for(let side of [-1,1])link([side*.114,should+.032,-.155],[0,should-(has(9,13)?.16:.061),-.172],.012,accent,.013,4);
  if(lk===13)link([-.157,waist+.036,-.183],[.145,should,-.177],.017,accent,.013,5);
 }
 if(has(8,10,12,16,18,28))for(let i=0;i<(lk===12?7:4);i++)box(0,should-.064-i*.088,front-(i>4?.041:0),.023,.022,.017,accent);
 if(lk===10&&!simple)for(let i=0;i<4;i++)for(let j=0;j<4;j++)box((j-1.5)*.093,waist+.082+i*.073,-.166,.04,.029,.008,accent);
 if(has(11,23,24,26))for(let i=0;i<(lk===26?5:2);i++)box(0,should-.119-i*.064,0,shoulder*1.96,.034,.33,accent);
 cylinder(0,should-.007,0,.103,.171,skin,8,.095);
 for(let side of [-1,1]){
  let arm=side*sw,xx=side*(shoulder+.05*wide),elbow=[xx*1.13,1.125+bob+abs(arm)*.03,arm*.168+.055],hand=[xx*1.1,.88+bob+abs(arm)*.091+sprinting*.079,arm*.272-.064-sprinting*.091];
  if(leap){hand=[xx*1.61,1.16+side*.125,-.155];elbow=[xx*1.35,1.21,.064]}
  if(dance){hand=[xx*1.43,1.46+sin(phase+side)*.23,-.26];elbow=[xx*1.5,1.26,-.09]}
  if(seated||act==='reach'){elbow=[xx,should-.17,-.17];hand=[xx*.8,should-.06,-.409]}
  if(act==='talk'||act==='wave'){if(side>0){elbow=[xx*1.25,1.14,-.083];hand=[xx*1.16+sin(time*8)*.064,act==='wave'?1.525:1.276+sin(time*4)*.082,-.267]}}
  else if(act==='hands'||act==='stumble'){elbow=[xx*1.62,1.32,.024];hand=[xx*1.3,1.665,-.072]}
  else if(act&&!['preview','seat','reach','down','leap','limp','jump','stereo','disco','dance'].includes(act)){elbow[2]-=.12;hand[1]=1.17+sin(time*5+side)*.09;hand[2]=-.39}
  let sleeve=lk===0?blend(shirt,'#c16b44',.38):lk===17?topColor:shirt;
  const top=[xx*.79,should+.018,0],bareArms=sleeveless||light;
  let cuff=light&&!sleeveless?elbow.map((n,i)=>mix(n,top[i],.33)):elbow;
  link(top,cuff,(sleeveless?.088:.105)*wide,sleeveless?skin:sleeve,(light&&!sleeveless?.092:.078)*wide,7);
  if(light&&!sleeveless)link(elbow,cuff,.08*wide,lk===28?accent:skin,.084*wide,7);
  link(elbow,hand,.081*wide,bareArms?skin:sleeve,.054*wide,7);oval(hand[0],hand[1]-.021,hand[2],.065,.086,.067,skin,6);
  if(has(0,11,23))link([xx,should-.05,-.078],[elbow[0],elbow[1]+.037,elbow[2]-.077],.014,accent,.013,4);
 }
 let Y=1.59+bob;
