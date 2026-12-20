function using330(f){
 const here=q=>q?.elapsed&&q.station===f&&q.kind===f.k;
 const q=p?.q?.[0];if(here(q))return q.elapsed/q.total;
 for(const v of residentSteps.values())if(here(v))return v.elapsed/v.total;
 return 0
}
function bottle330(x,y,z,c,h=.16){
 cylinder(x,y,z,.048,h,c,9,.043);cylinder(x,y+h,z,.032,.024,'#f0e5d5',7);
 cylinder(x,y+.044,z,.049,.055,'#e5dbc4',9)
}
function bowl330(f,bath){
 const {cab,metal,trim,tile,accent}=finish303(),body=f.col||(bath?cab:'#936d56'),china=bath?'#f6f3ea':'#cdd8d9';
 box(0,.036,0,1.033,.138,.88,tint(body,.62));box(0,.138,-.012,1.131,.746,1.049,body);
 for(const s of [-1,1]){
  box(s*.278,.168,.523,.536,.677,.059,tint(body,1.14));box(s*.278,.222,.557,.439,.569,.017,body);
  box(s*.077,.638,.579,.034,.164,.053,metal)
 }
 // Inset bowl with a drain, not a slab of blue water above a cabinet.
 box(0,.866,0,1.183,.057,1.151,trim);
 for(const s of [-1,1]){
  box(s*.479,.921,0,.227,.049,1.15,tile);
  box(0,.921,s<0?-.404:.481,.746,.049,s<0?.343:.187,tile)
 }
 box(0,.922,.078,.727,.011,.621,china);disc(0,.937,.021,.047,.047,'#56646c',12);
 cylinder(0,.969,-.333,.043,.274,'#869299',9);link([0,1.242,-.333],[0,1.24,.073],.031,'#b8c4c7',.035,7);
 cylinder(0,1.191,.073,.033,.06,'#748087',7);
 for(const s of [-1,1]){cylinder(s*.19,.968,-.33,.05,.059,metal);box(.213*s,1.025,-.33,.13,.024,.042,'#aebbc4');box(s*.226,1.049,-.33,.039,.006,.029,s<0?'#b96655':'#397a9e')}
 bottle330(.473,.97,-.263,accent);box(.456,1.159,-.253,.087,.019,.023,metal);
 if(!bath)return;
 cylinder(-.445,.967,-.21,.066,.142,trim,10);
 for(const s of [-1,1])link([-.445,1.077,-.223],[-.44+s*.056,1.186,-.226],.012,s<0?'#548ea4':'#b8654e',.02,6);
 box(-.297,.742,.604,.37,.034,.048,metal);box(-.296,.319,.625,.28,.453,.051,accent);box(-.296,.377,.654,.281,.032,.008,trim);
 if(f.bare217)return;
 const bright=outage114()!==1&&f.condition>0&&(p.lot!==homeId()||output217()[+(f.j<4)]>.01);
 box(0,1.149,-.541,1.075,1.114,.151,body);box(0,1.206,-.46,1.004,1.002,.018,'#9aaeb5');
 for(const s of [-1,1]){
  box(.5*s,1.203,-.447,.036,1.006,.036,metal);box(0,1.706+.501*s,-.447,1.025,.037,.036,metal)
 }
 box(0,2.259,-.45,.78,.089,.183,metal);box(0,2.264,-.351,.715,.056,.023,bright?'#ffe5be':'#d2c9bd',bright?.79:0)
}
function commode330(f){
 const u=using330(f),ivory=f.col||'#f1eee6',edge=tint(ivory,.79),steel='#809199';
 const open=easeBody(portion(u,.008,.115))*easeBody(portion(1-u,.014,.108));
 const flushing=easeBody(portion(u,.721,.756))*easeBody(portion(1-u,.125,.2));
 box(0,.044,-.308,.388,.413,.336,edge);box(0,.434,-.367,.598,.424,.288,ivory);
 box(0,.855,-.368,.624,.05,.313,tint(ivory,1.06));box(.172,.9-.016*flushing,-.359,.133,.021,.084,steel);
 cylinder(0,.034,.069,.228,.135,edge,12,.172);cylinder(0,.169,.09,.173,.265,ivory,16,.329);
 disc(0,.442,.098,.246,.242,'#78a6b0',18);ring(0,.452,.092,.334,.097,ivory,20,.01);
 ring(0,.475,.092,.321,.09,tint(ivory,1.065),22,.001);
 if(flushing)for(let i=0;i<3;i++)ring(0,.45,.1,.032+mod(i*.063-u*2.1,.179),.016,'#d7f1f0',11,.14);
 // Hinge at the back of the seat, not the center of the bowl.
 const theta=open*1.607,h=sin(theta),d=cos(theta),discTop=[],discEdge=[];
 for(let i=0;i<20;i++){
  const a=i*TAU/20,x=.338*cos(a),z=.322*(1+sin(a));
  discTop.push(pt(x,.526+h*z,-.184+d*z));discEdge.push(pt(x,.526+h*z-d*.038,-.184+d*z+h*.038))
 }
 polygon(discTop,ivory);polygon(discEdge,tint(ivory,.93));
 for(let i=0;i<20;i++)quad(discEdge[i],discTop[i],discTop[(i+1)%20],discEdge[(i+1)%20],edge);
 box(-.292,.616,-.387,.174,.039,.068,steel);box(-.38,.609,-.292,.024,.036,.187,steel);
 link([-.402,.624,-.197],[-.525,.624,-.197],.083,'#fff3df',.083,10);
 box(-.46,.466,-.118,.113,.153,.013,'#f6e8d6')
}
function stall330(f,w,z,c){
 const u=using330(f),draw=easeBody(portion(u,.159,.214))*easeBody(portion(1-u,.146,.202));
 const {accent,metal,trim}=finish303();
 box(0,.029,0,w,.151,z,'#edece4');box(0,.18,-z*.43,w,2.176,.098,c);
 for(const side of [-1,1]){
  box(side*.521,.18,0,.058,2.018,z,tint(c,side<0?.9:.78));box(side*.521,2.196,0,.064,.033,z,metal)
 }
 box(0,.181,.526,1.07,.064,.081,trim);
 link([0,2.189,-.449],[0,2.189,.038],.028,'#768693',.032,7);cylinder(0,2.122,.038,.145,.056,'#a7b3b7',12,.082);
 disc(0,2.119,.038,.124,.124,'#506673',12);
 box(.478,1.3,-.025,.044,.045,.663,metal);
 if(u<.79||u>.95){box(.45,.738,-.03,.04,.588,.359,'#f1d8ad');box(.425,.841,-.03,.015,.028,.359,accent)}
 box(-.333,.835,-.343,.312,.052,.212,trim);bottle330(-.402,.891,-.3,'#305966',.21);bottle330(-.256,.891,-.31,'#c77b47');
 // One curtain stays on its track when open. The folds gather at the side.
 link([-.51,1.896,.482],[.51,1.896,.482],.021,metal,.021,8);
 const dx=.015+draw*.068,head=1.767;
 for(let i=0;i<12;i++){
  const x=.489-(i+.5)*dx,front=.48+(i%2?.023:0);
  box(x,.253,front,dx+.004,head-.253,.033,tint(accent,i%2?1.1:.86));
  for(const h of [.38,1.619,1.672])box(x,h,front+.021,dx+.006,h<1?.047:.019,.012,tint(trim,i%2?1:.87));
  link([x,head,front],[x,1.91,.48],.01,'#b7c6c7',.01,5)
 }
}
function tub330(f,c){
 const {metal,tile,accent,trim}=finish303(),china='#f1f0e8',oak=f.col||c;
 box(0,.034,0,2.234,.131,.966,tint(oak,.68));box(0,.157,0,2.406,.051,1.083,china);
 // Hollow tub: only the rim and apron are solid up to the lip.
 for(const s of [-1,1]){
  box(0,.133,s*.505,2.431,.416,.099,china);box(s*1.161,.133,0,.121,.416,1.016,china);
  box(s*1.161,.54,0,.146,.065,1.14,china);box(0,.54,s*.512,2.18,.065,.118,china)
 }
 box(0,.117,.559,2.404,.426,.023,oak);
 for(let i=-4;i<=4;i++)box(.264*i,.14,.575,.248,.381,.014,tint(oak,i%2?.99:1.12));
 disc(-.881,.211,0,.051,.051,metal);ring(-.881,.213,0,.046,.011,'#414c50',12,0);
 const backed=[f.j===0,f.i===10,f.j===7,f.i===0][f.r];
 if(backed){
  box(0,.216,-.59,2.47,1.51,.042,'#bdb3a3');
  for(let j=0;j<5;j++)for(let i=-4;i<=4;i++)box(i*.272,.614+j*.217,-.556,.265,.209,.02,j===3?tint(accent,1.09):tint(tile,.96+.018*mod(3*i+j,5)));
  box(.617,1.286,-.411,.806,.027,.03,metal);
  for(let s of [-1,1])box(.617+s*.386,1.266,-.483,.032,.05,.156,metal);
  const u=using330(f);if(u<.795||u>.96){box(.526,.797,-.387,.389,.502,.045,trim);box(.526,.873,-.356,.39,.041,.018,accent)}
 }
 cylinder(-.858,.606,-.518,.04,.312,metal);link([-.858,.918,-.518],[-.858,.905,-.191],.039,'#b3c0c4',.033,8);cylinder(-.858,.856,-.192,.04,.069,'#8499a2');
 for(const s of [-1,1]){cylinder(-.858+s*.143,.605,-.509,.046,.079,metal,8);box(-.858+s*.143,.678,-.51,.112,.034,.05,'#c5cbcc')}
 bottle330(1.147,.607,-.312,accent);bottle330(1.147,.607,-.149,'#af8556',.209)
}
