// Keep the distributor's scene timing and alternate endings. The middle
// scene uses a second location. Act three pays off the setup on the main set.
function continuation111(id,ep,d){
 if(!ep||!d||d[2]!=='Series')return d;
 const stories={
  '1:2':['The ferry arrived empty. Look at the wet footprints.','They start in the middle of the deck.','The terminal camera stopped at {hour}.','That’s when Dad’s paper went to print.','Find that edition.','There’s a copy under every seat.','Read the front page, {name}.','It’s a photo of us. Tomorrow morning.'],
  '1:3':['The last ferry carries bundles of newspapers.','They all have the same missing page.','I found it in Dad’s typewriter. He was writing to us.','Read it, {name}.','“You know the truth. Now print it.”','I’ll call the night editor.','“Meet me where the ferry turns.”','Two tickets. Let’s go.'],
  '2:1':['The mayor wants a menu for the gala.','Did you tell her we only have one dish?','I wrote it twelve times. French, Italian, Spanish…','And she chose?','All twelve.','Start slicing.','She circled the price.','Tell her it includes the plate.'],
  '2:2':['Did the oven just text me?','It says it’s taking a personal day.','We have a wedding cake due at noon.','How do they feel about ice cream?','They love it.','Good. Cancel the repair guy.','The groom’s a repair guy.','Ask him how he feels about a barter.'],
  '2:3':['The paper gave us five stars.','For the food?','For the little show we do while the food gets cold.','Is that why they’re clapping?','Bow, {name}.','Only if you promise not to drop the pie.','That’s our new chef.','Well, give them an apron and a chair.'],
  '5:1':['Our new captain wants to give the speech.','I’ve been waiting ten years to hear that.','There’s one word on this card.','Read it to me, {name}.','“Together.”','That’ll do. Open the doors.','“Again.”','I guess we’re running one more lap.'],
  '5:2':['They gave my old number to the rookie.','You said you wanted to leave a legacy.','I meant the trophy, not the jersey.','Did you see what she stitched inside it?','Those are my initials.','She wanted you on the field with her.','That’s my first play.','Watch. She’s about to run it.'],
  '5:3':['I found my old whistle in your bag.','You said you were retiring.','I am. What are you doing with it?','Somebody has to coach the kids on Saturday.','The field opens at seven.','I’ll bring the cones.','Do you need an assistant?','Sure, but you’re carrying the water.']
 };
 const lines=stories[id+':'+ep];if(!lines)return d;
 const take=d.slice();take[7]=[0,2,4,6].map(i=>lines.slice(i,i+2));take[5]=lines[0];return take
}
function block111(m,c,marks){
 const n=m.beats69||6,cut=m.lines?m.at69-2:2,back=m.lines?n-2:4;
 const act=c.beat<cut?0:c.beat<back?1:2,start=act===1?cut:act?back:0,end=act===1?back:act?n:cut,u=cl((m.at*n-start)/(end-start),0,1);
 const legacy=!m.lines,world=legacy?[6,7,2,8,1,9][m.id]:m.id;
 const sets=['BAGGAGE CLAIM','PROJECTION','TEST KITCHEN','NIGHT OFFICE','QUIET CAR','BEACH HUT','DEPOT','PIER NINE','PIT LANE','LOCKER ROOM'];
 const prop=['case','ticket','cake','key','paper','drink','case','radio','map','ball'][world];
 const lead=mod(m.seed+act,2),walk=easeBody(portion(u,.06,.46)),hold=easeBody(portion(u,.16,.4))*(1-easeBody(portion(u,.73,.99)));
 for(const [i,a] of marks.entries()){
  const s=i?1:-1;
  if(act===1){
   const entering=i===lead?1-walk:0;
   a.x=s*(.758+.981*entering-.135*hold);a.z=-.067-.426*entering+.094*i;
   a.moving=.551*sin(PI*entering);a.turn=-s*(2.17-.417*entering-.223*hold)+.075*sin(8*u+i);
   if(i===lead)a.prop111={prop,hold,u};
  }else if(act===2){
   const together=easeBody(portion(u,.1,.63)),out=m.alternate?1:.12;
   a.x=s*(.994-together*.412)+.386*together*out;
   a.z=-.372+.39*together-(i?.161:0);
   a.moving=.384*sin(together*PI);a.turn=-s*(1.964+.881*together*out)+.065*sin(u*4+i)
  }else if(!i&&world!==2&&world!==9)a.prop111={prop,hold:.26,u}
 }
 return {act,u,world,name:sets[world]}
}
// Props are rooted at the hand, not at a fixed world-space coordinate.
function prop111(d,s,e,h,y,w){
 const {prop:k,hold,u}=d.prop111,heavy=k==='case',lift=heavy?.218:.308;
 const x=s*(.283+.028*cos(PI*u))*w,Y=y+(heavy?.824:.997)+lift*hold,z=-.351-.083*hold;
 e[0]=s*.366*w;e[1]=y+.98+.104*hold;e[2]=-.126;h[0]=x;h[1]=Y;h[2]=z;
 const gold='#eabc79',dark='#283144',ivory='#fff0cc';
 if(heavy){box(x,Y-.311,z,.377,.266,.221,'#aa5139');box(x,Y-.123,z,.14,.116,.077,dark);for(let i of [-1,1])box(x+.119*i,Y-.32,z,.029,.281,.237,gold)}
 else if(k==='drink'){cylinder(x,Y-.037,z,.062,.182,'#e97431',9,.088);link([x,Y+.083,z],[x+.041,Y+.22,z],.008,ivory,.007,5);tapered(x+.044,Y+.211,z,.248,.044,.248,.034,.036,'#6ed7d4')}
 else if(k==='ball'){oval(x,Y+.139,z,.12,.116,.213,'#a95f3e',12);for(const i of [-1,1])oval(x,Y+.141,z+.133*i,.1,.1,.024,ivory,8)}
 else if(k==='cake'){cylinder(x,Y+.072,z,.179,.023,ivory,13);cylinder(x,Y+.094,z,.129,.131,'#d48754',12);cylinder(x,Y+.211,z,.137,.042,'#ffd7d1',13);oval(x,Y+.272,z,.043,.038,.046,'#cf403d',8)}
 else if(k==='key'){oval(x,Y+.107,z,.045,.047,.014,gold,7);box(x,Y+.084,z,.026,.134,.029,gold);box(x+.022,Y+.198,z,.058,.023,.031,gold)}
 else if(k==='radio'){box(x,Y,z,.128,.237,.082,dark);box(x,Y+.131,z-.044,.101,.061,.011,'#7ceab4',.8);link([x+.052,Y+.177,z],[x+.079,Y+.39,z],.01,'#808088',.007,4)}
 else{
  const a=k==='ticket'?.15:.312,b=k==='ticket'?.097:.208;
  box(x,Y+.03,z,a,b,.024,ivory);
  for(let j=0;j<3;j++)box(x,Y+.03+b*(.21+.23*j),z,a*.83,.011,.027,j===2?'#b44248':'#676b74')
 }
}
function room111(m,t,{u,world:k,name}){
 const tone=m.d[4],cold=[0,3,4,7].includes(k),wall=cold?'#253655':['#85464d','#754054','#356576'][k%3],glow=cold?'#9de2f9':'#ffd9a9',metal='#30364c',wood='#aa6145',paper='#f3deb4',sea=k===5;
 tr();flat(0,.004,0,54,32,cold?'#394563':'#976751');box(0,.001,-3.76,35,6.72,.24,wall);
 if(sea)lit=[1.16,.97,.884];else lit=cold?[.83,.99,1.18]:[1.18,.937,.919];
 for(let j=-8;j<=8;j++){
  flat(j*1.033,.015,-.19,1.014,10.94,j%2?wall:tint(wall,1.138));
  box(j*1.423,.109,-3.439,1.372,3.683,.166,j%2?wall:tint(wall,.784));
  box(j*1.423,3.024,-3.282,1.158,.061,.055,glow,.84)
 }
 box(0,.11,-3.22,27,.142,.141,metal);box(0,3.228,-3.173,33,.119,.097,tone,.88);
 panel69(0,2.112,-3.216,3.002,.652,metal);facadeType(0,2.447,-3.096,name,2.568,.302,glow,.98);
 for(const side of [-1,1]){
  const a=side*2.691;
  if([0,4,5,6].includes(k)){
   const night=k!==5;
   panel69(a,1.06,-3.184,2.22,1.743,night?'#163b62':'#5ed3cb');
   for(let j=0;j<10;j++){
    const x=a+.203*(j-4.5),y=.129+.39*(.5+.5*sin(j*3.238+side));
    box(x,1.156,-3.063,.181,y,.026,night?'#172239':'#3b8067');box(x,1.227,-3.038,.094,.06,.014,glow,.9);
    const v=mod(t*(k===4?1.68:.306)+j*.684,2)-1;
    box(a+v,1.896+.627*sin(j*37.46),-3.04,k===4?.157:.041,.041,.021,glow,.92)
   }
   box(a,1.035,-3.038,.048,1.785,.095,metal)
  }else if(k===2||k===9){
   for(let j=-1;j<=1;j++){
    const x=a+.687*j;box(x,.047,-3.086,.66,2.62,.531,k===2?'#93afbc':tone);box(x,.164,-2.792,.571,2.38,.044,k===2?'#46576c':'#404f69');
    for(let n=0;n<(k===2?3:5);n++)box(x,1.803+.121*n,-2.762,.39,.036,.019,glow,k===2?.51:.11);
    box(x+.147,1.06,-2.715,.066,.26,.083,paper)
   }
  }else{
   box(a,.245,-3.18,2.21,2.394,.361,metal);
   for(let r=0;r<3;r++)for(let j=-2;j<=2;j++){
    const x=a+.365*j,y=.396+r*.726,h=.326+.243*abs(sin(j*8+r*4+k));
    box(x,y,-2.84,.317,h,.331,[tone,wood,'#509e97',wall][mod(j+side+r,4)]);box(x,y+.17,-2.657,.143,.063,.021,paper)
   }
  }
  if(k===4||k===6||k===9){
   box(a,.079,-1.824,1.812,.382,.645,'#33344b');box(a,.431,-1.824,1.896,.12,.697,tone);box(a,.525,-2.121,1.896,.723,.156,tone)
  }else{
   box(a,.021,-1.963,2.017,.903,.96,metal);box(a,.879,-1.954,2.142,.101,1.024,paper);box(a,.072,-1.465,1.91,.647,.049,tone);
   if(k===1||k===8){for(let j=-1;j<2;j++){const x=a+j*.37;oval(x,1.18,-1.891,.2,.208,.063,'#323543',9);box(x+.124*sin(t),1.164+.124*cos(t),-1.802,.06,.037,.014,glow,.69)}}
   else if(k===2){for(let j=-2;j<=2;j++){const x=a+j*.327;oval(x,1.052,-1.74,.147,.105,.136,'#c17c47',8);oval(x,1.122,-1.731,.117,.048,.117,'#efd6a4',7)}}
   else if(k===5){for(let j=-2;j<=2;j++)cylinder(a+j*.332,.985,-1.937,.103,.317,j%2?tone:'#fb9069',8,.14)}
   else{panel69(a,1.008,-1.91,.844,.537,'#285779');for(let j=0;j<9;j++)box(a+(j-4)*.069,1.207,-1.789,.049,.105+.142*sin(j*2.7+t*6),.016,glow,.98)}
  }
 }
 if(k===3){const h=.44+.44*easeBody(portion(u,.21,.86));box(0,.082,-3.19,1.734,1.871,.213,'#180d25');for(let s of [-1,1]){box(h*s,.076,-2.986,.83,1.936,.093,wood);oval((h-.261)*s,1.017,-2.9,.063,.064,.05,glow,9)}for(const s of [-1,1])oval(.136*s,1.523+.061*sin(t*1.052),-3.026,.059,.08,.038,'#ffd677',8,.96)}
 if(k===0){box(0,.04,-2.09,6.174,.327,.531,'#233a53');for(let j=0;j<5;j++){const x=mod(1.251*j+t*.61,6.25)-3.125;box(x,.39,-2.09,.694,.499,.467,j%2?tone:'#bf6547');box(x,.854,-2.09,.231,.116,.137,metal)}}
 tr()
}
function tag111(m,t,{world:k,u}){
 tr();const party=k===1||k===2||k===5||k===9;
 if(party){
  const r=rng(m.seed);for(let j=0;j<52;j++){
   const x=r(-3.69,3.69)+.184*sin(j+t*3.28),y=mod(r(0,4.05)-u*5.49,4.05);box(x,y,-.694-r(0,1.33),.051,.079,.017,j%2?m.d[4]:'#ffc76f',.68)
  }
 }else if(k===7||k===0){for(let n=0;n<3;n++){const w=sin(t*2.45+n*.26);oval((n-1)*.43,2.38+.067*w,-3.011,.054+.035*w,.068,.059,'#f2c455',8,.96)}}
 else if(k===3||k===4){lit=lit.map(x=>x*(.956-.221*u));for(let j=0;j<24;j++){const y=mod(.764*j+u*2.24,3);box(sin(t*.765+j)*1.74,y,-1.412,.022,.057,.023,'#b4deff',.54)}}
 tr()
}