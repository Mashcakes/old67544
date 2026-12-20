function bayCamera316(c){
 const pos=localPoint(c,.056,-2.647);
 camera({...pos,y:1.99-vehicleDrop(c)},c.a+.03,.396,.012,cl(W/H*.787,.562,1.28))
}
function bay316(v){
 const {c,a,q,crew}=v,deck=-vehicleDrop(c),ink='#20485c',metal='#9cb7bd';
 const reset=()=>tr(c.x,c.z,c.a,deck);
 const aboard=q.phase===3||v.job&&(q.phase===4||q.phase===2&&q.age>3);
 reset();box(0,.514,1.35,1.98,.067,2.89,'#4d6572');
 for(const x of [-.746,.714])box(x,.581,1.413,.372,.268,1.211,ink);
 box(.68,.854,1.413,.42,.092,1.244,'#597e88');box(.904,.913,1.432,.107,.53,1.17,ink);
 for(let j=0;j<3;j++){
  box(-.782,.612,-.094+.63*j,.365,.46,.61,'#90adb0');
  box(-.589,.917,-.094+.63*j,.021,.029,.286,'#c0d1d2');
  box(-.822,1.84,.081+.863*j,.349,.39,.832,'#b3c5bd');box(-.646,1.862,.081+.863*j,.028,.334,.773,'#68868d');
 }
 box(-.762,1.076,.508,.433,.05,1.816,'#dbdfd7');
 for(let i=0;i<2;i++)box(i?.359:-.366,2.185,1.436,.147,.044,2.18,'#ebf9fe',1);
 box(-.352,1.435,-.058,.771,.5,.122,ink);box(-.352,1.48,.008,.687,.397,.02,'#132433');
 if(aboard){
  for(let j=0;j<21;j++){
   const at=mod(j-Math.floor(worldTime*8),13),y=at===0?.114:at===1?-.069:at===3?.046:0;
   box(-.653+.029*j,1.69+y,.022,.032,.022,.016,'#67e6a5',1)
  }
  for(const i of [-1,1])box(-.352+i*.139,1.529,.026,.209,.025,.015,i===1?'#ffcd69':'#85cee8',.81);
  const couch=localPoint(c,-.186,-1.37);
  cot316(a.f||a.driver||v.r?.face||extra136(6),{...couch,a:c.a},deck+.401,1,worldTime,true,false);
  const seat=localPoint(c,.681,-1.042),f=crew[1];
  humanoid(f,seat.x,seat.z,c.a-1.35,worldTime,0,.902+deck-.82*f.height*.86,.86,'reach',false,{tilt:.163+.028*sin(worldTime*2),bend:1,roll:0,drop:0,sit:1,t:worldTime,ease:1,u:.5,action:'reach'});
  reset();link([.892,1.736,1.201],[.493,1.018,.894],.025,'#203344',.024,5)
 }
}
function ambulance316(v,simple){
 const {c,q,crew}=v,light='#f2efe2',navy='#213c54',blue='#216688',red='#cb3940',steel='#98aaaf';
 const deck=-vehicleDrop(c),reset=()=>tr(c.x,c.z,c.a,deck),cab=-.66;
 const inside=q.phase===3&&v.side,close=!simple&&(inside||dist(c,p)<30||v.a===p),opened=q.phase===2||q.phase===4;
 const drive=q.phase===0||q.phase===3,flash=!calm95.matches&&sin(realTime*7.57)>0;
 reset();flat(0,.024,0,2.21,5.92,'#3d404c');box(0,.305,0,2.016,.305,5.639,navy);
 box(0,.485,-1.391,2.032,.459,2.808,light);box(0,.876,-2.247,1.947,.128,1.082,light);
 box(0,.5,-2.802,1.109,.377,.047,navy);box(0,.33,-2.827,2.087,.142,.139,steel);
 box(0,.906,-.109,2.025,1.326,.072,light);box(0,1.943,-.96,2.051,.109,1.823,light);
 box(0,2.221,1.32,2.154,.086,3.018,light);box(0,1.62,-.153,2.14,.629,.123,light);
 box(0,2.016,2.779,1.984,.219,.118,light);box(0,2.028,2.846,.384,.063,.029,c.braking?'#ff5647':red,c.braking?1:.25);
 box(0,.573,-1.371,1.842,.382,.476,navy);
 if(close){
  for(let i=0;i<4;i++)box(0,.559+i*.086,-2.835,.981,.033,.027,steel);
  for(let s of [-1,1]){
   chair62(c,s,cab,navy,true);
   const face=s<0?v.job?(p.ride===c.id?p.f:null):drive?crew[0]:null:q.phase===0?crew[1]:null;
   if(s<0){const a=sitting62(c,face||crew[0],-1,cab);steering62(c,a.x,a.eye-.301,a.z-.478,'#19232e',true)}
   if(face)occupant62(c,face,s,cab,true)
  }
  if(inside||opened||q.phase===3)bay316(v);
  reset()
 }else box(0,.927,-.967,1.914,1.018,1.546,'#344856');
 for(const s of [-1,1]){
  const hot=flash===(s>0),lamp=hot?'#ffedc8':red;
  for(const z of [-1.826,1.773]){
   const q=localPoint(c,.983*s,-z);tr(q.x,q.z,c.a+(z<0?c.steer||0:0),deck);
   if(simple)box(0,0,0,.258,.684,.685,'#23252f');else wheel251(c,s,2.14,true);reset()
  }
  box(.778*s,.669,-2.795,.349,.221,.052,'#ffedbb',.89);
  box(.949*s,.914,-.198,.113,1.1,.209,light);
  link([.953*s,.918,-1.946],[.894*s,1.946,-1.699],.065,light,.059,6);
  box(.985*s,.591,-.914,.064,.406,1.637,light);box(.987*s,.945,-.976,.072,.04,1.51,navy);
  box(.514*s,2.053,-1.411,.839,.156,.297,lamp,hot?1:.55);
  box(1.007*s,.55,1.331,.1,1.721,2.963,light);
  box(1.065*s,1.306,1.321,.032,.269,2.96,red);box(1.067*s,1.244,1.321,.032,.043,2.96,blue);
  box(1.054*s,.787,-.98,.08,.144,1.62,red);
  box(1.045*s,.381,1.367,.102,.193,2.916,steel);
  for(const z of [.103,2.521])box(1.074*s,2.016,z,.055,.147,.329,lamp,hot?1:.42);
  box(.877*s,.493,2.824,.226,.527,.107,c.braking?'#ff564a':red,c.braking?1:.51);
  box(.744*s,2.047,2.83,.421,.152,.075,lamp,hot?1:.45);
  if(!simple){
   box(1.102*s,1.114,-1.618,.135,.283,.137,navy);box(1.047*s,.94,-1.611,.173,.22,.05,navy);
   box(1.061*s,.869,-.404,.054,.047,.172,navy);
   for(const z of [.452,1.302,2.15]){box(1.059*s,.64,z,.028,.557,.799,'#cad5d4');box(1.078*s,1.081,z,.035,.041,.28,navy)}
   tr(c.x,c.z,c.a-s*PI/2,deck);facadeType(-1.42*s,1.799,1.068,'MERCY EMS',1.956,.218,navy,.25);reset()
  }
  // Each rear leaf swings around its own hinge.
  const hinge=localPoint(c,s*.942,-2.807);tr(hinge.x,hinge.z,c.a-(opened?s*1.64:0),deck);
  const x=-.464*s;
  box(x,.513,0,.932,.767,.08,light);box(x,1.802,0,.932,.219,.08,light);box(x,1.264,0,.925,.553,.057,navy);
  for(const k of [-1,1])box(x+k*.395,1.265,0,.123,.57,.08,light);
  box(x,1.143,.055,.921,.106,.037,blue);box(x*1.734,.862,.056,.067,.182,.05,navy);
  if(!simple)for(let i=0;i<3;i++)for(let j=0;j<3;j++){
   const y=.561+.157*j+.074*i;box(x+s*(i-1)*.286,y,.044,.29,.091,.021,j%2?'#ffbd4c':red)
  }
  reset()
 }
 box(0,.369,2.839,2.083,.134,.266,steel);
 if(close){facadeType(0,1.918,2.874,'MEDIC '+q.unit316,1.13,.122,navy,.3);tr(c.x,c.z,c.a+PI,deck);facadeType(0,2.109,.233,'MERCY EMS',1.742,.176,navy,.34)}
 tr()
}
