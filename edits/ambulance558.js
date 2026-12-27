// Forde Rescue: the actual working cab and box, including when unoccupied.
const mercy558=c=>c?.type===11&&!c.engine289&&(!c.showroom||!!c.mercy557);
function body558(c){
 const onCall=active316(c);if(onCall)return onCall;
 const t=teams557.get(c);
 return {c,crew:t?.faces||[],q:{phase:-1,unit316:c.unit557||c.id}}
}
function seat558(v,side){
 const {c,q,crew,job}=v,driver=side<0;
 if(v.foot432)return inCab432(v,!driver)?crew[+!driver]:null;
 if(q.board557>.29)return null;
 if(driver){
  if(exchange?.c===c&&exchange.wheel284&&!exchange.walk)return null;
  if(c.id===p.ride)return p.f;
  return !job&&(c.ems201||occupiedCar(c))?crew[0]||driverOf(c):null
 }
 return q.phase===0&&(!job||c.id===p.ride)?crew[1]:null
}
function board558(v,i){
 const {c,q}=v;if(q.board557<=.29)return;
 const side=i?1:-1,t=1-q.board557/1.45,u=easeBody(portion(t,.397,.85));
 const at=localPoint(c,side*mix(1.78,.44,u),mix(.69,.81,u));
 return {...at,a:c.a-side*(1-u)*PI*.5,height:-.353*u,step:sin(PI*u)*.56}
}
function returnUnit558(c){
 if(!c.mercy557||!c.loan||c===car()||c.stolen||G.task?.ride===c.id||!teams557.has(c))return;
 const b=teams557.get(c).dock.here;
 if(dist(c,b)>2.56){toast('Mercy EMS · return Medic '+c.unit557+' to Bay '+c.mercy557+' after your shift.');return}
 if(blockedAt(c,b.x,b.z,b.a)||inCarBounds({...b,type:11},p.x,p.z,.37))return;
 Object.assign(c,b,{loan:false,s:0,ready557:now()+.12,vacant:true});saveTimer=39;toast('Medic '+c.unit557+' returned · restocking.')
}
function stalls558(l){
 const z=l.z+11.12;
 for(const [i,dx] of [5.24,-5.24,10.72].entries()){
  const x=l.x+dx;
  flat(x,.05,z,4.9,.32,'#a0413d');flat(x,.05,z+.974,4.9,.131,'#ede6cf');
  for(let j=-4;j<=4;j++){
   tr(x+j*.521,z+.545,.72);flat(0,.052,0,.107,.704,'#eee2c1')
  }
  tr();for(const side of [-1,1]){
   flat(x+side*2.294,.047,z-4,.125,7.9,'#b65045');flat(x+side*2.294,.055,z-1.04,.125,.53,'#fff2d1');
  }
  for(let j=0;j<=i;j++)flat(x+(j-i*.5)*.33,.052,z+.017,.204,.19,'#fff0cd')
 }
 tr();flat(l.x+5.62,.052,l.z+30.47,49.88,.133,'#ba4b3a')
}
function partition558(light,navy){
 // A pass-through with a clear view between the two forward headrests.
 box(0,.379,-.131,2.054,.827,.089,light);box(0,1.781,-.131,2.055,.118,.091,light);
 box(-.48,1.195,-.131,1.094,.606,.089,light);box(.836,1.195,-.131,.386,.606,.089,light);
 for(const i of [-1,1]){
  box(.355+i*.294,1.176,-.132,.041,.634,.103,navy);
  box(.355,1.472+i*.297,-.132,.604,.039,.105,navy)
 }
 box(.093,1.435,-.133,.044,.092,.115,'#8dabae')
}
function dashboard558(c,near){
 const black='#192738',dark='#314155';
 box(0,.429,-1.726,1.88,.479,.113,black);box(0,.793,-1.579,1.918,.171,.327,dark);
 box(0,.949,-1.611,1.93,.05,.397,black);
 if(!near)return;
 box(0,.418,-1.344,.365,.416,.219,black);box(.118,.592,-.972,.294,.054,.535,dark);
 box(.019,.793,-1.383,.477,.256,.113,black);box(.019,.822,-1.32,.401,.19,.032,'#163851');
 for(const sign of [-1,1]){
  box(.834*sign,.88,-1.416,.154,.081,.016,black);
  for(let i=0;i<4;i++)box(sign*.834,.891+.016*i,-1.403,.149,.006,.013,'#8898aa');
  box(.019+sign*.145,.84,-1.3,.058,.114,.009,sign>0?'#ffa96d':'#97e8e5',.34)
 }
 link([-.451,.796,-1.572],[-.451,1.023,-1.348],.049,black,.034,7);
 box(-.451,.937,-1.508,.48,.119,.141,black);
 for(let i=0;i<7;i++)box(-.649+i*.061,.969,-1.434,.037,.047,.009,i<5?'#83dccf':'#ffaa71',.43);
 box(0,1.829,-1.56,.04,.13,.036,black);box(0,1.755,-1.562,.409,.111,.049,black);box(0,1.768,-1.534,.371,.085,.012,'#8299a6');
 box(0,1.907,-.715,.505,.036,.199,'#c9dbda',c.ems201?.65:.07)
}
function trim558(v,s,close,lit,hot){
 const {c,q}=v,dark='#233745';
 const on=lit62(c,s),reverse=c.s<-.24;
 box(s*.945,.678,-2.809,.082,.158,.054,on?'#ffb52c':'#ad6531',on?1:.07);
 box(s*.877,.961,2.831,.225,.093,.107,on?'#ffbf34':'#9b5229',on?1:.12);
 box(s*.877,.601,2.836,.221,.074,.107,reverse?'#fffae2':'#afaeb1',reverse?1:.09);
 if(!close)return;
 box(s*.308,.607,-2.86,.181,.086,.069,hot?'#fff0c3':lit?'#d72732':'#5f353c',hot?1:.11);
 box(s*.799,.88,-2.809,.342,.026,.039,dark);
 box(s*.732,.327,-.933,.719,.065,1.471,dark);
 box(s*.994,.304,-.856,.176,.044,1.108,'#aebec1');
 box(s*.925,1.92,-.936,.089,.056,1.526,'#3b4d5c');
 for(let j=0;j<2;j++)link([s*.043+j*.69-.341,.993,-1.919],[s*.089+j*.69+.029,1.025,-1.901],.014,dark,.011,5);
 const side=Number(s>0),leader=q.board557&&board558(v,side);
 if(leader){const f=v.crew[side];humanoid(f,leader.x,leader.z,leader.a,worldTime*6,leader.step,leader.height,1,'',false,null);tr(c.x,c.z,c.a,-vehicleDrop(c))}
}
function bayTrim558(c,ink,metal){
 const dark='#193342',foam='#e0e4dd',amber='#f7b749',teal='#68e4ca';
 // Ceiling grab rail, LED strips and recirculation vents are above both
 // seated heights; the cot and attendant have separate floor space.
 for(const s of [-1,1]){
  box(.938*s,1.09,1.42,.044,.064,2.688,ink);box(.938*s,1.038,1.42,.04,.034,2.688,'#68aab2');
  box(.726*s,2.146,.474,.299,.055,.426,dark);
  for(let j=0;j<4;j++)box(.726*s,2.142,.328+j*.087,.287,.022,.024,metal)
 }
 link([0,2.096,.404],[0,2.096,2.272],.022,metal,.022,8);
 for(const z of [.41,2.27])box(0,2.085,z,.042,.147,.052,ink);
 for(let j=0;j<3;j++){
  const z=.351+j*.837;
  box(-.621,1.847,z,.016,.295,.022,foam);box(-.607,1.948,z+.078,.024,.083,.026,metal);
  box(-.621,1.896,z-.216,.014,.046,.164,j===2?amber:teal,.19);
  for(let i=0;i<3;i++)box(-.95,1.228+i*.03,z,.063,.016,.651,metal)
 }
 box(.875,1.353,.143,.122,.564,.289,dark);
 for(let i=0;i<4;i++)box(.801,1.443+i*.094,.149,.034,.046,.108,i===2?amber:'#b2d6d5',.19);
 box(.711,.637,.273,.378,.377,.381,'#bc5634');box(.709,.849,.273,.386,.05,.388,'#ffbe63');
 box(.71,.711,.468,.058,.156,.016,foam);box(.71,.761,.471,.163,.055,.019,foam);
 for(let i=0;i<2;i++){
  const z=1.97+i*.227,x=-.789;
  cylinder(x,1.106,z,.098,.422,foam,9);cylinder(x,1.503,z,.099,.073,'#259385',9);cylinder(x,1.573,z,.047,.062,metal,8)
 }
 box(-.747,1.257,2.095,.183,.044,.493,ink);
 box(-.347,1.959,-.072,.722,.108,.058,dark);
 for(let i=0;i<4;i++)box(-.595+.136*i,1.984,-.037,.098,.048,.021,i===3?amber:teal,.58);
 box(-.431,1.232,-.036,.536,.094,.08,ink);
 for(let i=0;i<3;i++)box(-.607+.152*i,1.247,.011,.081,.064,.016,'#a6c7c4');
 // Tubing is kept on the bulkhead, out of the patient's silhouette.
 link([-.752,1.798,.155],[-.84,1.419,.264],.009,teal,.009,5);link([-.84,1.419,.264],[-.678,1.283,.073],.009,teal,.009,5)
}
