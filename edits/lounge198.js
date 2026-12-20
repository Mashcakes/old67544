const chairs198=['sofa','bed','bed2','table'];
function seatLink198(f){
 if(!chairs198.includes(f.k)||f.prop)return '';
 return btn(f.k==='sofa'?'Sit':f.k==='table'?'Sit at table':'Sit on edge',()=>startSeat198(f),'primary fill',f.condition<=0,'home')
}
const pause198={
 nap:['Power nap','moon',.3333333333,8.8,['Get comfortable','Doze off','Wake up']],
 book:['Read a book','book',.5,14,['Find your page','Read a chapter','Mark your place']],
 journal:['Write in journal','file',.25,9.6,['Think it over','Write about today','Close the journal']],
 breathe:['Unwind','heart',.167,10.8,['Settle back','Slow breaths','Take a moment']],
 clean:['Straighten up','spark',.18,6.3,['Check the cushions','Straighten up','Smooth the fabric']]
};
function breaks198(f){
 const k=f.k;if(f.prop||!chairs198.includes(k)&&!['shelf','lamp','desk'].includes(k))return '';
 const keys=k==='table'?['book','journal']:k==='desk'?['journal']:['shelf','lamp'].includes(k)?['book']:['nap','book','breathe','journal'];
 if(k==='sofa'||k==='bed'||k==='bed2')keys.push('clean');
 return `<div class="seat198">${keys.map(key=>{const [name,icon,h]=pause198[key];return btn(`<span>${key==='clean'?(k==='sofa'?'Fluff cushions':'Make bed'):name}<small>${Math.round(h*60)} min</small></span>`,()=>startSeat198(f,key),'',f.condition<=0,icon)}).join('')}</div>`
}
function stand198(){
 if(!p.q[0]?.idle198)return;
 const q=p.q.shift();p.a=q.station.r*PI/2+(q.station.k==='table'?0:PI);runAnim=0;hudTimer=0
}
function startSeat198(f,action='sit'){
 let place=f;
 if(action==='book'&&['lamp','shelf'].includes(f.k))place=roomFurniture().filter(v=>!v.prop&&v.condition>0&&chairs198.includes(v.k)).sort((a,b)=>dist(furnPos(a),p)-dist(furnPos(b),p))[0]||f;
 if(!place||!roomFurniture().includes(place)||place.condition<=0||f.condition<=0)return toast('Choose an available piece of furniture.');
 if(p.q[0]?.idle198&&p.q[0].station===f)stand198();
 if(inFacility()||p.q.length||G.heat||p.ride)return toast('Finish your current activity first.');
 const seat=chairs198.includes(place.k);
 if(action==='sit'){
  const q={kind:'lounge198',label:'Sit',index:-1,fee:0,duration:0,idle198:true,option:'rest198',day:G.day};
  prepareStep(q,place,p);q.total=40;startStep(q);return
 }
 const [title,,h,seconds,parts]=pause198[action],sleep=action==='nap';
 const kind=sleep?place.k:action==='clean'?'clean':seat?'lounge198':action==='book'?'shelf':'notes';
 const start=()=>livedStep(kind,title,h,0,place,{seconds,parts,sleep,lounge198:action,category:'solo'},()=>{
  if(action==='book'){skill('logic',.17);moodlet('content','Lost in a good book.',2,31)}
  if(action==='journal'){logMemory('Took some time to write about my day.','calm');moodlet('calm','Cleared my head.',2,36)}
  if(action==='clean'){if(p.lot===homeId())G.room.clean=Math.min(100,G.room.clean+6);changeNeed({room:15});Sound.play('cloth123')}
  if(sleep)moodlet('energized','A quick nap.',2,31)
 });
 if(h>=.3)guardTime(h,start);else start()
}
function recover198(h,what,f,q){
 if(!h)return;
 if(q)q.live.received198=q.elapsed/q.total;
 const c=1+(f.upgrade||0)*.12,nap=what==='nap';
 if(nap||what==='sit')p.bio.stamina=Math.min(100,p.bio.stamina+h*(nap?25:10));
 if(what!=='clean'){
  changeNeed({comfort:(nap?56:what==='sit'?19:26)*h*c,fun:(what==='book'?31:what==='journal'?19:0)*h,energy:nap?22*h*c:0});
  stress(-h*(what==='breathe'?54:what==='journal'?27:7))
 }
}
function loungePrompts198(){
 const f=p.q[0].station;
 return [['e','Stand up',stand198],['r','Read a book',()=>startSeat198(f,'book')],['v',f.k==='table'?'Write in journal':'Power nap',()=>startSeat198(f,f.k==='table'?'journal':'nap')]]
}
function throw198(m){
 const t=easeBody(portion(m.sit,.65,.96));if(t<.05)return;
 const c='#c0cfc9',stripe='#45696a';
 oval(-.717,.603,.096,.289,.081*t,.281,'#efdbbf',9);
 const edge=.929-1.19*t;
 // Cloth drapes down the front of the cushion, away from the face.
 for(let i=0;i<10;i++){
  const x=mix(.94,edge,i/10),b=mix(.94,edge,(i+1)/10),height=j=>.981+.015*sin(j*2.9)-.023*sin(j*.3),color=i===8||!i?stripe:i%2?c:'#b9cac2';
  const shape=(v,z,h)=>pt(v,.57+(h-.57)*t,z);
  const strip=(n,v)=>[[-.24,.61],[-.156,height(n)-.031],[.076,height(n)+.01],[.382,height(n)],[.566,.576],[.599,.235+.026*cos(2*n)]].map(([z,h])=>shape(v,z,h));
  const a=strip(i,x),d=strip(i+1,b);
  for(let n=1;n<a.length;n++)quad(a[n-1],d[n-1],d[n],a[n],color,.86)
 }
}