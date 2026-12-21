const jawNames96=['Classic','Tapered','Square','Round','Heart'],salonOpen96=()=>L[p.lot]?.template==='salon'&&counterOpen(L[p.lot]);
function personal96(f,choice,item,refresh){
 let html='';const salon=salonOpen96();
 if(salon){
  html+=select('Hair style',f.hair,Object.fromEntries(hairNames.map((n,i)=>[i-1,n])),v=>{f.hair=+v;refresh()})+choice('Hair finish','streak',['Solid','Honey lights','Silver at temples','Copper streak','Outfit accent'])+colorRows(f,['hair'],refresh);
  html+=p.f.beard||p.f.shadow>=65?choice('Facial hair','beard',['None','Mustache','Short beard','Goatee']):'<small>Grow more facial hair before shaping it.</small>';
  html+='<p class="style-copy">Cut, color and styling together · $40</p>'
 }
 html+=`<div class="cols keep fit-pair">${item('Eyewear','glasses')}${choice('Brows','brows',['Natural','Soft arch','Full','Straight'])}${choice('Eye makeup','makeup',['None','Soft liner','Winged','Smoky plum','Copper'])}${choice('Lip color','lip',['Natural','Rose','Berry','Brick red','Warm nude','Plum'])}</div>`;
 html+='<div class="stack services96">'+groomLink()+(salon?tile('spark','Hair removal','Face and body waxing',()=>show('care96')):tile('pin','Find a stylist','Cuts, color, beard styling and waxing',()=>openMap('salon')))+tile('care','Plastic surgery & laser','Specialist services · Mercy General',()=>openMap('clinic'))+'</div>';
 return html
}
function growth96(a,face){
 const effect=a.rack96?.skin?.[face?'face':'body'],rate=growthDaily[face?a.f.faceRate:a.f.bodyRate];
 if(!effect)return rate;if(effect.until>now())return 0;
 return rate*[1,.79,.57,.35,.17][effect.sessions]
}
function growthCard96(){
 const b=rack96();return `<div class="sheen96"><h3>Natural regrowth</h3>${['face','body'].map((area,i)=>{const v=b.skin[area];return timeFact(cap(area),v.until>now()?'Smooth until '+dayStamp(v.until):v.sessions?Math.round(growth96(p,!i)*10)/10+'% per day · '+v.sessions+' laser visits':growthNames[i?p.f.bodyRate:p.f.faceRate])}).join('')}<small>Shaving changes coverage, not your growth rate. Waxing lasts several days. Laser sessions at Mercy reduce regrowth over time.</small></div>`
}
const consultLink96=()=>tile('care','Plastic surgery & laser','Cosmetic consultations · Mercy General',()=>show('care96'));
const mercy96=()=>p.lot==='clinic'&&counterOpen(L.clinic);
function appointment96(title,h,cost,done,detail,keys){
 const a=p,where=p.lot;if(!floorReady(L[where],h)||(!mercy96()&&!salonOpen96())||G.cash<cost)return;
 confirmBox(title,detail+' '+spanLabel(h)+' · '+money(cost)+' due at completion.',()=>{
  back();if(p!==a||p.lot!==where)return;
  guardTime(h,()=>{
   const station=closestFixture(keys);if(!station||!floorReady(L[where],h))return toast('No appointment available right now.');
   perform(mercy96()?'notes':'vanity',title,h,cost,()=>{
    if(p!==a||p.lot!==where||G.access?.forced||!spend(cost,title))return;
    advance(h);done();saveTimer=38;toast(title+' · complete','var(--green)')
   },station)
  })
 },'Take appointment')
}
function hairVisit96(area){
 const v=rack96().skin[area],face=area==='face',laser=mercy96(),price=laser?face?128:210:face?24:58,h=(laser?face?28:55:face?15:39)/60;
 const title=(face?'Face':'Body')+(laser?' · laser hair removal':' · wax'),until=laser?7:4;
 const issue=!growthDaily[face?p.f.faceRate:p.f.bodyRate]?'No natural regrowth here':laser&&v.sessions>=4?'Course complete':laser&&v.next>now()?'Next session '+dayStamp(v.next):v.until>now()?'Smooth until '+dayStamp(v.until):G.cash<price?'Not enough cash':!floorReady(L[p.lot],h)?'Not available right now':'';
 const line=laser?'Session '+(v.sessions+1)+' of 4 · less regrowth · '+spanLabel(h):'Smooth for '+until+' days · '+spanLabel(h);
 return tile('spark',title,issue||line,()=>{if(issue)return;appointment96(title,h,price,()=>{
  if(face){p.f.beard=0;p.f.shadow=0}else p.f.forearms=p.f.calves=0;
  v.until=now()+until*24;if(laser){v.next=now()+14*24;v.sessions++}
  changeNeed({comfort:-4});moodlet('calm','Some time to myself.',2,24)
 },line+'.',laser?['counter','cot']:['stylist','vanity'])},tag(money(price)),!!issue)
}
V.care96=()=>{
 const clinic=mercy96();if(!clinic&&!salonOpen96())return panel('Specialist services','Appointments are in person','Visit Mercy General or an open salon.',btn('Back',back));
 let b=clinic?tile('user','Plastic surgeon','Face contour consultation · preview before booking',()=>{editModel=clone(p.f);ccAngle=PI+.16;show('consult96',{closeUp:true})}):'';
 b+=`<h3 style="margin-top:20px">${clinic?'Laser course':'Wax appointments'}</h3><div class="stack">${hairVisit96('face')+hairVisit96('body')}</div>${growthCard96()}`;
 return panel(clinic?'Cosmetic clinic':'Hair removal',L[p.lot].n+' · '+money(G.cash),b,btn('Back',back,'fill'),'narrow','spark')
};
V.consult96=()=>{
 const fee=3950,h=3.25,v=rack96(),shape=editModel.jaw,why=!mercy96()?'Visit Mercy General':v.jawAt>now()?'Recovering until '+dayStamp(v.jawAt):p.hp<80||p.ward?'Come back when you feel better':shape===p.f.jaw?'Choose a different contour':G.cash<fee?'Not enough cash':!floorReady(L.clinic,h)?'Appointment unavailable':'';
 const body=`<div class="cols create-cols"><div><h3>Face contour</h3><p>Current · ${jawNames96[p.f.jaw]}</p>${select('Preview',shape,jawNames96,v=>{editModel.jaw=+v;redraw(true)})}<div class="sheen96">${timeFact('Appointment',spanLabel(h))}${timeFact('Recovery','7 days')}${timeFact('Procedure',money(fee))}</div><p>${why||'A permanent change. Expect lower energy and some soreness afterward.'}</p></div><div id="preview"></div></div>`;
 return panel('Plastic surgery','Mercy General · Consultation',body,btn('Cancel',back)+btn('Book · '+money(fee),()=>{if(!why)appointment96('Face contour',h,fee,()=>{p.f.jaw=shape;v.jawAt=now()+168;changeNeed({energy:-24,comfort:-26});moodlet('tired','Recovering after a procedure.',14,58)},'Change to '+jawNames96[shape]+'. Allow a week before another procedure.',['cot','counter'])},'primary',!!why),'','care')
};