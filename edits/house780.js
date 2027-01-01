const stage780={0:'Infant',4:'Toddler',10:'Child',19:'Teen'};
function settings780(o,f){
 const h=o.house780??={partner:'',kids:[],name:'',job:'cafe',age:int(f.age,27,18,99)},age=int(f.age,27,18,99);
 if(f.orientation==='none')h.partner='';
 if(h.partner&&['woman','man'].includes(f.orientation))h.partner=f.orientation;
 if(!draftFlags.family||f.family==='no')h.kids=[];
 const limit=age<20?0:age<23?4:age<31?10:19;
 for(const kid of h.kids)kid.age=Math.min(kid.age,limit);
 return h
}
function file780(o,f){
 const h=settings780(o,f),age=int(f.age,27,18,99),change=()=>redraw(true);
 const partners={'':'No partner at home'};
 if(f.orientation!=='none'){
  if(f.orientation!=='woman')partners.man='Married · Husband';
  if(f.orientation!=='man')partners.woman='Married · Wife';
  if(f.orientation==='any')partners.other='Married · Spouse';
 }
 const kidOpts=Object.fromEntries(Object.entries(stage780).filter(([k])=>+k<=(age<20?0:age<23?4:age<31?10:19)));
 let html=`<div class="house780"><h3>Who lives with you?</h3>${select('Relationship',h.partner,partners,v=>{h.partner=v;change()})}`;
 if(h.partner){
  const jobs=Object.fromEntries(['cafe','depot','outfit','clinic','studio','bank','publicWorks','dealer','junctionCare','forge'].filter(k=>careers[k]&&L[k]).map(k=>[k,careers[k][0]]));
  html+=`<div class="cols">${input('Partner name',h.name||'Alex Rivera',v=>h.name=v,34)}${input('Age · 18–99',h.age,v=>h.age=v,2,'number')}</div>`+select('Their work',h.job,jobs,v=>h.job=v)+`<p>You'll share a home and household funds. Switch between both adults in Household.</p>`
 }else html+='<p>Partner choices follow Romantic interest in Identity.</p>';
 if(!draftFlags.family||f.family==='no')return html+'<p>Choose a parenting preference other than Childfree and enable Family in simulation rules to start with children.</p></div>';
 html+=select('Children at home',h.kids.length,['None','1 child','2 children','3 children','4 children','5 children'],v=>{
  const names=['Avery','Cameron','Charlie','Riley','Nico'];while(h.kids.length<+v)h.kids.push({name:names[h.kids.length],age:0});h.kids.length=+v;change()
 });
 for(const [i,k] of h.kids.entries())html+=`<div class="cols">${input('Child '+(i+1),k.name,v=>k.name=v,18)}${select('Life stage',k.age,kidOpts,v=>k.age=+v)}</div>`;
 return html+'<p>These children need daily care. Children living elsewhere stay in Family history.</p></div>'
}
function summary780(o,f){
 const h=settings780(o,f);return timeFact('Household',(h.partner?'Married · '+esc(text(h.name||'Alex Rivera','Alex Rivera',34)):'Single')+(h.kids.length?' · '+h.kids.length+(h.kids.length===1?' child':' children')+' at home':''))
}
function house780(g,o){
 if(!o.house780||o.join667||o.branch551)return;
 const me=g.people.me,h=settings780(o,me.f);
 if(g.flags.family)g.children=h.kids.map((k,i)=>({name:text(k.name.trim()||'Child '+(i+1),'Alex',18),age:+k.age,registered:1,care:85,bond:80,grade:74}));
 if(!h.partner||g.house.length>=4||g.intros.length>=16)return;
 const k=g.intros.length,id='local'+k,gender=h.partner,age=int(h.age,27,18,99),r=rng(g.seed+780);
 const f=profile({name:text((h.name||'').trim()||'Alex Rivera','Alex Rivera',34),age,gender:gender==='other'?'nonbinary':gender,pronoun:gender==='man'?'he':gender==='woman'?'she':'they',orientation:'any',body:Math.floor(r(0,11)),trait:pickSeed(r,Object.keys(traits)),look:gender==='woman'?2:1,likes:['Music','Cooking','Travel'],family:g.children.length?'yes':'open'});
 varyAppearance(f,r,false);finishLook697(f,r);f.age=age;f.orientation='any';
 const work=careers[h.job]&&L[h.job]?h.job:'cafe',d=careers[work],a=g.people[id]=actor(id,f,1,true);
 a.closet=readCloset(a);a.job={id:work,level:1,perf:56,last:0,days:6,vac:2,miss:0};a.skills[d[1]]=3;
 const bio=introData({id,work,home:g.property.home,hang:'market',start:d[2],end:Math.min(d[3],d[2]+8),from250:true,source:'family780:'+g.seed,wid:-1},k,g,true);
 g.intros.push(bio);g.house.push(id);a.where='';a.lot=g.property.home;Object.assign(a,door);a.visit=0;
 g.rels[[id,'me'].sort().join(':')]={trust:86,daily:80,love:88,status:'Married',wedding742:1,together742:1,since65:1,met:true,last:0,lastType:'',repeat:0,dates:6,favor:0,known:f.likes.slice(),gifts:3,respect:82,attraction:88,tension:0,memories:12,romanceDay:-9999};
 if(g.kin661)g.kin661.tie={id,as:'partner'}
}
