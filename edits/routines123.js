const bath123=k=>k==='shower'||k==='shower2';
function bathLabel123(q,u){
 if(q.wash123)return u<.39?'Cleanse':u<.76?'Apply balm':'Check in mirror';
 if(q.kind==='toilet')return u<.18?'Adjust clothing':u<.715?'Use bathroom':u<.856?'Flush':'Straighten clothes';
 return u<.119?'Change & set clothes aside':u<.79?q.kind==='shower2'?'Soak':u<.434?'Wash hair':u<.65?'Lather up':'Rinse':u<.906?'Dry off':'Get dressed'
}
function routineCue123(q,u,v){
 if(ui.length||rate>2||v>=1||q.live)return;
 const crossed=n=>u<n&&v>=n;
 if(bath123(q.kind)){
  if(crossed(.114)||crossed(.91))Sound.play('cloth123');
  if(crossed(.179)||crossed(.785))Sound.play('tap123')
 }else if(q.kind==='toilet'&&crossed(.751))Sound.play('flush123');
 else if(q.kind==='sink'&&(crossed(.156)||crossed(.781)))Sound.play('tap123');
 else if(q.wash123&&(crossed(.133)||crossed(.427)))Sound.play('jar123')
}
function dress123(a,f,m,q){
 const wc=q.kind==='toilet',bath=bath123(q.kind);
 if(!wc&&!bath&&!q.wash123)return;
 // Only drawStep's render copy is touched. Interruption and fast-forward
 // cannot equip temporary textiles, recolor a purchased outfit or lose gear.
 if(f===a.f)return;
 const u=m.u;f.private123=true;f.pal={...f.pal};
 if(wc){
  f.shoes=a.f.shoes;
  if(u>.134&&u<.866&&[0,2,3,6,8,14,20,21,23,25,38,43,46,52].includes(f.look)){
   f.look=1
  }return
 }
 if(!bath||u<.116||u>.915)return;
 f.look=31;f.spa123=true;f.wrist=f.jewel=f.makeup=f.frames=0;f.shades=false;
 const dry=m.kind==='dry',cloth=dry?'#f3dbb2':'#d5eae3';f.pal.shirt=f.pal.pants=cloth;f.pal.accent=dry?'#a86657':'#529397';
 if(a.f.hair===5)f.hair=4
}
function wrap123(f,hip,waist,w,should,b,seated){
 const {shirt,accent}=f.pal,trim=tint(shirt,.79);
 if(!seated){const bottom=hip-.358;
  clothBand(bottom,waist+.042,.349*w,.249,.246*w,.196,shirt);
  clothBand(bottom+.028,bottom+.062,.347*w,.25,.344*w,.248,accent);
  link([-.182*w,waist,-.158],[-.149*w,bottom,-.23],.016,trim,.018,6)
 }
 for(const s of [-1,1])link([s*b*.45,should+.039,-.139],[-s*.059,waist+.039,-.19],.036,trim,.036,6);
 clothBand(waist-.024,waist+.041,.269*w,.213,.264*w,.205,accent);
 box(-.128*w,waist-.152,-.209,.058,.17,.039,accent)
}
function privacy123(m){
 const amount=easeBody(portion(m.u,0,.141))*easeBody(portion(1-m.u,0,.147));
 if(amount<.061)return;
 const front=m.bend>.5?.717:1.109;
 // Freestanding folded privacy screen, kept within the approach to the fixture.
 for(const s of [-1,1]){
  const x=.534*s;box(x,.042,front,.039,1.508,.041,'#6a5d4b');box(x,.036,front,.064,.048,.239,'#50464a');
  for(let i=0;i<5;i++){
   const u=x*(1-(i+.5)*amount/5),z=front+.041*(i%2);
   box(u,.165,z,.078+.038*amount,1.308,.053,i%2?'#d4b995':'#bba480');box(u,1.327,z+.031,.111,.068,.025,'#486668')
  }
 }
}
function towelRack123(m){
 box(.485,1.284,.012,.058,.065,.719,'#778d90');
 if(m.u<.79){box(.523,.684,.052,.079,.648,.393,'#f1d8a5');box(.565,.759,.052,.012,.037,.397,'#ae755e')}
 box(-.32,.683,-.339,.259,.055,.236,'#edf0e3');
 for(let s of [-1,1]){cylinder(-.321+s*.061,.737,-.309,.041,.131,s<0?'#216a78':'#a26446',7);cylinder(-.321+s*.061,.869,-.309,.021,.036,'#f1dbba',7)}
}
function vanityLinks123(f){
 const soap=G.inv.cleanser||0,balm=G.inv.balm||0,needed=['cleanser','balm'].filter(k=>!G.inv[k]);
 const price=needed.reduce((v,k)=>v+careGoods[k][1],0);
 const fits=()=>usedSpace(G.inv)+needed.reduce((v,k)=>v+liters(k),0)<=bagLimit();
 const fill=()=>{
  if(p.q.length||f.condition<=0||!roomFurniture().includes(f))return;
  perform('unbox','Restock vanity',.08,price,()=>{
   if(!fits())return toast('Free up space for the supplies.');
   if(!spend(price,'Vanity supplies'))return;
   for(const k of needed)addItem(k);advance(.08);toast('Vanity restocked.');saveTimer=38
  },f)
 };
 const start=()=>{
  if(p.q.length||!G.inv.cleanser||!G.inv.balm||!roomFurniture().includes(f))return;
  perform('vanity','Skincare routine',.15,0,()=>{
   if(!G.inv.cleanser||!G.inv.balm)return toast('Check your supplies.');
   take('cleanser');take('balm');changeNeed({comfort:17,hygiene:34});stress(-7);advance(.15);moodlet('calm','Took time for a skincare routine.',3,34);saveTimer=38
  },f);
  const q=p.q[0];if(q?.station===f&&q.kind==='vanity'){q.wash123=true;q.total=6.5*(1+handEffort120(p))}
 };
 return `<div class="box"><strong>Skincare tray</strong><p>Cleanser × ${soap} · Balm × ${balm}${needed.length&&!fits()?' · Make room in your bag.':''}</p>${needed.length?btn('Restock · '+money(price),fill,'small fill',f.condition<=0||G.cash<price||!!p.q.length||!fits(),'bag'):btn('Cleanse & moisturize · 9 min',start,'small fill',f.condition<=0||!!p.q.length,'spark')}</div>`
}