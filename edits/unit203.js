function schedule203(d){
 const h=G.h,[key,hint]=h<6?['rest','Quiet hours']:h<8?['meal','Breakfast']:h<10?['class','Morning study']:h<12?['exercise','Recreation']:h<13.5?['meal','Lunch']:h<16?['laundry','Work detail']:h<18?['plan','Release planning']:h<19?['meal','Supper']:h<21?['call','Phone hour']:['rest','Quiet hours'];
 return {key,hint}
}
function promptsUnit203(d){
 const a=blockPrompts(d),slot=schedule203(d),status=prisonReason(d,slot.key);
 if(!status&&a[1][1]!==unitPrograms[slot.key][1])a.push(['v',unitPrograms[slot.key][1],()=>unitActivity(d,slot.key)]);
 else if((recordOf(p)?.mind202?.visit??-30)<=now()-3&&d.until-now()>.56)a.push(['v','Counseling',()=>counsel202(d)]);
 else if(!d.clinic&&d.until-now()>.56)a.push(['v','Reentry clinic',()=>meetCounsel(d)]);
 return a
}
function unitDialogue203(d,k,v,a){
 if(k==='call'){
  const close=a&&relation(a.id).trust>30;
  Object.assign(v,{seconds:13,lines:[close?'There you are. I’ve been waiting for this call.':'Hey, can you hear me okay?','What’s been happening?','Let’s talk again soon.'],detail:'What would you like to talk about?',choice:['Ask about home','My release date'],replies:[a?'I’ve been busy. I’ll tell you all about it when you’re back.':'I can put you in touch with Housing Services.','I’ll make a note. '+dayStamp(d.until)+', right?']})
 }
 if(k==='class')Object.assign(v,{speaker:'Instructor',lines:['We’re working on a first-week budget today.','Let’s add this up together.','Keep the worksheet. It’s yours.'],seconds:16,choice:['Work it out','Ask a classmate'],detail:'You have $60. A transit pass costs $18. How will you plan the rest?',replies:['Right, that leaves $42 to work with.','A good idea. We’ll work through this together.']});
 if(k==='laundry')Object.assign(v,{parts:['Sorting uniforms','Wash and dry','Folding uniforms'],speaker:'Shift lead',lines:['This cart is for clean linen. We’ll do the towels separately.','The next load’s in the dryer.','Twelve dollars went into your account.'],seconds:20});
 if(k==='meal')Object.assign(v,{parts:['Collect a tray','Eating together','Return the tray'],seconds:10});
 if(k==='exercise')v.parts=['Stretch','Circuit training','Cool down']
}
function unitAnswer203(k,v){if(k==='class'){if(v.answer===0)skill('logic',.15);else changeNeed({social:9})}if(k==='call'&&v.answer===0)stress(-3)}
function civicRoom203(t){
 const d=courtFor(p),q=p.q[0],active=q?.elapsed&&q.live?.judge203;
 if(t==='benchHall'){
  const walnut='#754631',brass='#e4b467';
  // Paneled courtroom, gallery chairs, field clerk and appellant’s advocate.
  for(let j=-6;j<=6;j++){
   box(j,0,-5.026,.987,1.18,.108,walnut);box(j,.15,-4.94,.841,.83,.052,'#915f45')
  }
  box(0,1.171,-4.93,13.55,.08,.216,'#522f2b');
  for(const s of [-1,1]){
   for(let v=0;v<2;v++){
    const x=s*(2.6+v*1.31);for(let r=0;r<2;r++){
     const z=2.25-r*2.62;box(x,.43,z,1.21,.139,.473,'#485865');box(x,.37,z+.21,1.21,.756,.104,walnut);box(x,1.11,z+.21,1.26,.066,.15,'#40292a')
    }
   }
   box(s*5.63,1.36,-4.91,.23,.72,.15,brass);cylinder(s*5.63,2.06,-4.91,.21,.34,'#ffe5be',9,.28,.65);
   if(d?.stage==='court'&&Math.hypot(p.x-s*3.32,p.z-1.99)>1.1)humanoid(extra136(8+(s+1)*3),s*3.32,1.97,0,worldTime,0,.053,1,'seat');tr()
  }
  if(d?.stage==='court'){
   if(q?.live?.category!=='counsel'){
    const model=extra136(2+d.id%12),suit={...model,look:16,pal:{...model.pal,shirt:'#414e62',pants:'#273241'}};
    humanoid(suit,1.31,-.86,active&&q.elapsed/q.total>.24?-1.43:-.21,worldTime,0,0,1,active?'talk':'');tr()
   }
   humanoid(extra136(23),4.58,-2.11,0,worldTime,0,.08,1,'seat');tr()
  }
  flat(0,.032,-.249,2.25,4.33,'#456165');flat(-1.072,.034,-.249,.046,4.29,brass);flat(1.072,.034,-.249,.046,4.29,brass);
  box(0,1.205,-2.833,1.69,.28,.06,'#283544');facadeType(0,1.39,-2.792,'COURT',1.08,.131,brass,.49)
 }else if(t==='county'){
  const slot=schedule203(d);box(-4.72,1.141,-5.01,2.79,1.29,.16,'#947359');
  for(let j=0;j<4;j++)box(-5.659+j*.637,1.411+.039*cos(j),-4.92,.494,.701,.013,j===2?'#b8cbd8':'#e5e3d0');
  for(let i=0;i<3;i++){
   const x=-3.98+i*1.49;box(x,.065,-4.901,.192,2.69,.213,'#8c8b85');box(x,1.681,-4.761,.165,.147,.077,'#e9d2a5')
  }
  if(d?.stage==='prison'&&slot.key!=='rest'){
   for(let j=0;j<2;j++){
    const x=-4.52+j*3.94,z=.68;if(Math.hypot(p.x-x,p.z-z)<1.1)continue;
    const f=extra136(29+j);humanoid(custodyUniform({...f,pal:{...f.pal}}),x,z,slot.key==='meal'?PI:0,worldTime,0,0,1,'seat');tr()
   }
  }
 }else{
  for(const x of [3.5,5.48]){box(x,1.56,-5.01,1.58,1.072,.126,'#869fab');for(let i=0;i<5;i++)box(x-.746+i*.372,1.56,-4.936,.048,1.082,.052,'#4f5b67')}
  box(4.49,2.72,-4.97,3.732,.173,.165,'#ddd9c5');
  for(const x of [-3.6,-1.5]){box(x,.79,-2.55,.73,.481,.137,'#282f3f');box(x,.834,-2.467,.631,.393,.033,'#638291',.35)}
 }
}
