const poses121=['Still','Smile','Wave','Peace','Vogue','Sway'];
const modes121={rear:'Photo',self:'Selfie',mirror:'Mirror',stand:'Tripod',duo:'Together',by:'Portrait'};
const room121=()=>planOn('vault')?10:4;
function lensIssue121(){
 if(handUnit().data.found121>now())return 'Your phone is at Lost & Found.';
 if(p.ride||p.ward||G.surrender||inFacility()||G.heat||G.accident||G.rideJob||exchange||p.q.length||inSurf()||surf.rescue||p.armed||scene?.target||jump>.06)return 'Find a quiet spot on foot and finish your current activity first.';
 if(handUnit().data.charge<2)return 'Charge your phone to use the camera.';
 return ''
}
function finder121(){const u=current();return playing&&!watching&&u?.id==='cityCamera'&&u.arg.open121&&$('finder121')?u.arg:null}
const lensHint121=(t,seconds=2.45)=>{const e=$('hint121');if(e){e.textContent=t;e.until121=performance.now()+seconds*1000}};
const photographer121=o=>o.mode==='duo'||o.mode==='by';
function reset121(o,mode){
 if(!['by','duo'].includes(mode))o.other=null;
 if(mode!=='mirror')o.mirror=null;
 Object.assign(o,{mode,yaw:mode==='rear'?camYaw:p.a,pitch:mode==='rear'?cl(camPitch-.21,-.56,.78):0,zoom:1,pan:0,tilt:0,exposure:0,count121:null,settled:0,clear:true,pose:mode==='rear'?'Still':'Smile'});
 if(mode==='stand')o.timer=3;
 o.stick=!!handUnit().data.stick121;o.timer??=0;o.ratio??=.8
}
function switch121(o,mode){
 if(o.count121)return cancel121(o);
 if(mode==='mirror')return mirrorMenu122();
 if(mode==='stand'&&!handUnit().data.stand121)return show('cameraKit121',{o});
 reset121(o,mode);redraw()
}
// Field of view is specified for the actual crop. Portrait and landscape
// devices see the same framing of a subject at the same focal length.
function lensPoint121(eye,at,focal,o){
 const d=Math.max(.02,dist(eye,at)),yaw=angle(eye,at)+o.pan,pitch=Math.atan2(eye.y-at.y,d)+o.tilt;
 camera(eye,yaw,cl(pitch,-1.07,1.228),0,focal*o.zoom*Math.min(1,(W/H)/o.ratio));CAM.len=.012
}
function line121(a,b,high=false){
 const n=Math.ceil(dist(a,b)/.146);for(let i=1;i<=n;i++){
  const x=mix(a.x,b.x,i/n),z=mix(a.z,b.z,i/n);
  if(p.lot){if(abs(x)>COLS*TILE/2-.15||abs(z)>ROWS*TILE/2-.15)return false;
   for(const f of roomFurniture())if(high?objectHeight(f)>1.12:!['rug','door'].includes(f.k)){
    const q=furnPos(f),[w,d]=furnSize(f);if(abs(q.x-x)<w*TILE/2-.02&&abs(q.z-z)<d*TILE/2-.02)return false
   }
  }else if(solid(x,z,.083,high?1.36:0)||footCar(x,z,.08))return false
 }return true
}
function angle121(o){
 const h=p.f.height,lift=heelGain(p.f)*.01+(!p.lot&&onPier(p)?.163:0),sway=!calm95.matches&&opt.shake?.0052*sin(realTime*2.37):0;
 const dir=o.yaw,me={x:p.x,z:p.z,a:dir},at=(side,depth,y)=>({...localPoint(me,side*h,depth*h),y:y*h+lift});
 o.clear=true;o.heading=dir;
 if(o.mode==='rear'){
  const eye=at(.069,.238,1.55+sway);if(!line121(p,eye,true)){eye.x=p.x;eye.z=p.z}
  camera(eye,dir,o.pitch+sway,0,1.61*o.zoom*Math.min(1,W/H/o.ratio));CAM.len=.012;return
 }
 if(o.mode==='mirror')return mirrorAngle122(o,h,lift);
 if(o.mode==='by'){
  const a=o.other;const eye={...localPoint({...a,a:angle(a,p)},0,.23),y:1.49*a.f.height+heelGain(a.f)*.01+(!p.lot&&onPier(a)?.163:0)+sway};
  const d=dist(eye,p);o.heading=angle(p,eye);o.clear=line121(p,eye,true)&&d>.66;
  lensPoint121(eye,{...p,y:(d>1.52?.967:1.35)*h+lift},cl(d*.838/h,1.14,2.61),o);return
 }
 if(o.mode==='stand'){
  let d=3.24;for(;d>1.16;d-=.163){const spot=at(0,d,1.12);if(canStand(spot,.25,p.lot)&&line121(p,spot,false))break}
  const eye=at(0,d,1.12);o.clear=d>1.16;o.reach=d*h;lensPoint121(eye,at(0,0,.944),d*.868,o);return
 }
 const pair=o.mode==='duo',reach=o.stick?1.41:pair?.785:.728;
 const target=at(0,0,o.stick?1.16:1.435);
 if(pair){const b=o.other;target.x=mix(p.x,b.x,.5);target.z=mix(p.z,b.z,.5);target.y=mix(target.y,b.f.height*(o.stick?1.17:1.47)+lift,.5)}
 const eye=at(pair?.264:.149,reach,1.706+sway);o.clear=line121(p,eye,true);
 const fit=pair?cl(.814*h/(.682+.235*(o.other.f.height-h)),.85,1)*Math.min(1,o.ratio/.83):1;
 const posing=o.pose==='Peace'||o.pose==='Wave';
 lensPoint121(eye,target,pair?(o.stick?1.236:.689)*fit:o.stick?1.568:posing?.974:1.258,o)
}
function model121(a,o){
 const model=careLook(a),f={...model,photo121:{pose:o.pose,mode:a===p?o.mode:'friend',stick:o.stick,turn:a===p?0:1,skin:model.pal.skin}};
 return rememberActor(a,f)
}
function portrait121(o){
 if(o.mode==='rear'||o.mode==='mirror')return;
 const shoot=(a,yaw)=>a!==p&&o.joining?humanoid(careLook(a),a.x,a.z,a.a,a.ph,.68):humanoid(model121(a,o),a.x,a.z,yaw+(o.pose==='Vogue'?.258:0),realTime*5.32,0,!a.lot&&onPier(a)?.163:0,1,o.pose==='Sway'?'dance':'');
 shoot(p,o.heading);if(o.mode==='duo')shoot(o.other,angle(o.other,{x:CAM.eye[0],z:CAM.eye[2]}));tr()
}
function hands121(o,s,e,h,b,w){
 const lent=o.mode==='self'||o.mode==='duo',t=realTime;
 if(s>0&&lent){const pair=o.mode==='duo';e.splice(0,3,(pair?.209:.397)*w,b+(pair?1.18:1.309),-.315);h.splice(0,3,pair?.19:.264,b+(o.stick?1.273:1.527),o.stick?-.579:pair?-.802:-.751);
  if(o.stick)link(h,[pair?.259:.151,b+1.689,-1.392],.014,'#3b4650',.012,6);return}
 if(s>0&&o.mode==='mirror'){
  e.splice(0,3,.377*w,b+1.016,-.13);h.splice(0,3,.286,b+1.226,-.285);
  box(.251,b+1.183,-.321,.117,.219,.026,handUnit().data.shell||'#2d3340');box(.251,b+1.19,-.303,.103,.201,.006,'#b9fcfa',.34);
  for(let j=0;j<2;j++)oval(.22+j*.038,b+1.369,-.34,.016,.016,.009,'#10141d',7);return
 }
 if(o.pose==='Vogue'||o.pose==='Smile'&&!lent&&s===1){e.splice(0,3,s*.491*w,b+1.24,-.009);h.splice(0,3,s*.248*w,b+.993,-.115)}
 if((o.pose==='Wave'||o.pose==='Peace')&&s===(o.turn?1:-1)){
  const u=o.pose==='Wave'?.072*sin(t*7.3):.003;e.splice(0,3,s*.435*w,b+1.244,-.043);h.splice(0,3,s*(.342+u)*w,b+1.562+.027*sin(t*3.16),-.128);
  if(o.pose==='Peace')for(const side of [-1,1])link([h[0]+side*.021,h[1]+.039,h[2]],[h[0]+side*.054,h[1]+.134,h[2]-.04],.016,o.skin,.014,6)
 }
}
function expose121(o){
 const c=$('finder121');if(!c)return;
 const gx=c.getContext('2d'),w=c.width,h=c.height;
 gx.fillStyle='#181d27';gx.fillRect(0,0,w,h);gx.save();
 if(o.mode==='self'||o.mode==='duo'){gx.translate(w,0);gx.scale(-1,1)}
 const bright=2**(o.exposure*.67)*(o.flash&&o.firing?1.47:1);gx.filter='brightness('+bright+')';
 for(const layer of [sky,renderCanvas()]){const dw=Math.min(layer.width,layer.height*o.ratio),dh=dw/o.ratio;gx.drawImage(layer,(layer.width-dw)*.5,(layer.height-dh)*.5,dw,dh,0,0,w,h)}
 gx.restore();o.ready121=true;
 const n=$('hint121');if(n&&(!n.until121||performance.now()>n.until121)){
  const label=!o.clear?'Not enough room · turn or move':o.joining?'Getting into position…':o.mode==='by'?shortName(o.other)+' · '+dist(o.other,p).toFixed(1)+' m':o.mode==='stand'?o.reach.toFixed(1)+' m · Remote':o.mode==='duo'?'With '+shortName(o.other):'';if(n.textContent!==label)n.textContent=label
 }
}
function meter121(o,x,y){
 const c=$('finder121'),d=$('focus121'),k=c.getContext('2d').getImageData(cl(Math.floor(x*c.width)-5,0,c.width-10),cl(Math.floor(y*c.height)-5,0,c.height-10),10,10).data;
 let lum=0;for(let i=0;i<k.length;i+=4)lum+=.2126*k[i]+.7152*k[i+1]+.0722*k[i+2];
 o.exposure=cl(o.exposure*.66+(118-lum/100)/141,-.73,.79);d.style.cssText=`left:${100*x}%;top:${100*y}%`;d.getAnimations().forEach(a=>a.cancel());d.animate([{opacity:1,transform:'scale(1.2)'},{opacity:1,transform:'scale(1)',offset:.56},{opacity:0}],{duration:1100});Sound.play('countdown');renderDelay=0
}
function pan121(o,dx,dy){
 if(o.mode==='rear'){o.yaw-=dx;o.pitch=cl(o.pitch-dy,-1,1.21)}
 else if(['mirror','by','duo'].includes(o.mode)){o.pan=cl(o.pan-dx,-.396,.396);o.tilt=cl(o.tilt-dy,-.407,.427)}
 else{o.yaw+=dx;o.tilt=cl(o.tilt-dy,-.431,.428)}
 renderDelay=0
}
function bindFinder121(o){
 const c=$('finder121');if(!c)return;
 renderDelay=0;let drag=null;
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,m:0}};
 c.onpointermove=e=>{if(!drag||!c.hasPointerCapture(e.pointerId))return;const x=e.clientX-drag.x,y=e.clientY-drag.y;drag.m+=Math.hypot(x,y);drag.x=e.clientX;drag.y=e.clientY;if(drag.m>3)pan121(o,x*.0081/o.zoom,y*.0058/o.zoom)};
 c.onpointerup=e=>{if(drag&&drag.m<5){const r=c.getBoundingClientRect();meter121(o,(e.clientX-r.x)/r.width,(e.clientY-r.y)/r.height)}drag=null};
 c.onlostpointercapture=()=>{drag=null};
 if(o.hint){lensHint121(o.hint);o.hint=''}else if(!o.seen){lensHint121('Drag to frame  ·  Tap for light',2.22);o.seen=true}
}
function keys121(e,k){
 const a={arrowup:[0,.066],arrowdown:[0,-.066],arrowleft:[.096,0],arrowright:[-.096,0]}[k];if(!a&&k!==' ')return false;
 e.preventDefault();if(a)pan121(finder121(),...a);else if(!e.repeat)snapCity();return true
}
function cancel121(o){o.count121=null;const v=$('time121');if(v)v.textContent='';$('shoot121')?.classList.remove('counting121')}
function snapCity(){
 const o=finder121();if(!o)return;
 if(o.count121)return cancel121(o);
 if(o.joining)return lensHint121('One second…');
 if(net36().album.length>=room121())return lensHint121('Camera roll full · open thumbnail');
 if(o.timer){o.count121={last:0,time:performance.now()+o.timer*1000};$('shoot121').classList.add('counting121');return}
 shoot121(o)
}
function shoot121(o){
 if(finder121()!==o)return;
 const issue=lensIssue121();if(issue)return lensHint121(issue);
 const u=handUnit(),n=net36();if(n.album.length>=room121())return lensHint121('Camera roll full · open thumbnail');
 if(o.other&&(!eligible121(o.other)||o.joining))return lensHint121('Wait for your companion.');
 o.firing=true;drawWorld();o.firing=false;
 if(!o.ready121||!o.clear)return lensHint121('Turn to find space for the lens.');
 const c=$('finder121'),shot=document.createElement('canvas');let photo='';
 for(const [s,q] of [[1,.887],[.9,.8],[.77,.733],[.62,.65],[.48,.57]]){
  shot.width=Math.round(c.width*s);shot.height=Math.round(c.height*s);shot.getContext('2d').drawImage(c,0,0,shot.width,shot.height);photo=shot.toDataURL('image/jpeg',q);if(photo.length<66000)break
 }
 if(photo.length>=66000||!photo.startsWith('data:image/jpeg;'))return lensHint121('Unable to save this frame.');
 const at=outside(),when='Day '+G.day+' · '+clock(G.h),place=(L[p.lot]?.n||district(at.x,at.z)).slice(0,34),base=place+' · '+when+' · '+modes121[o.mode];let caption=base,k=1;
 while(n.album.some(e=>e.caption===caption))caption=base+' '+(++k);
 n.album.unshift({photo,caption});useCharge(u,o.pro?.62:o.flash?1.72:1.23);skill('art',.04);saveTimer=38;
 Sound.play('shutter');if(o.other)memory121(o);
 if(u.data.charge<2){redraw();return}
 const thumb=$('thumb121');if(thumb)thumb.innerHTML=`<img alt="" src="${photo}">`;
 $('finderStatus121').textContent=`${n.album.length}/${room121()}  ·  ${Math.floor(u.data.charge)}%`;
 if(!calm95.matches)c.animate([{opacity:.17},{opacity:1}],{duration:197});lensHint121('Saved to camera roll',1.1)
}
function tickLens121(dt){
 const o=finder121();if(!o)return;
 if(rate&&!o.other){simulate(dt);if(finder121()!==o)return}
 if(lensIssue121()){closeAll();return}
 if(o.other)join121(o,dt);
 if(o.count121){const v=Math.ceil((o.count121.time-performance.now())*.001);if(v<=0){cancel121(o);shoot121(o)}else if(v!==o.count121.last){$('time121').textContent=v;o.count121.last=v;Sound.play('countdown')}}
}
function control121(n,icon,fn,on=false){return `<button type="button" title="${n}" aria-label="${n}" class="icon121 ${on?'on121':''}" ${action(fn)}>${icon}</button>`}
V.cityCamera=o=>{
 const u=handUnit(),n=net36(),a=u.data,issue=lensIssue121(),limit=room121();
 o.open121=!issue;if(issue)return panel('Camera',esc(u.model.n),`<p>${issue}</p>`+(!a.found121||a.found121<=now()?tile('folder','Camera roll',n.album.length+' of '+limit+' pictures',()=>show('album121')):''),btn('Back',back),'narrow','camera');
 if(!o.mode){reset121(o,'rear');walkTarget=null}
 o.ready121=false;o.count121=null;
 const pro=o.pro&&a.optic121,side=pro?778:u.speed>1.95?654:548,w=Math.round(side*Math.min(1,o.ratio)),h=Math.round(w/o.ratio);
 const button=(name,icon,fn,on=false)=>control121(name,icon,()=>{if(o.count121)cancel121(o);fn()},on);
 const group=photographer121(o),self=o.mode==='self'||o.mode==='duo',sideTabs=['rear','self','mirror','stand',...(group?[o.mode]:[])];
 const labels={rear:pro?'Mini':'Photo',self:'Selfie',stand:'Tripod',mirror:'Mirror',by:'Portrait',duo:'Duo'};
 const modes=sideTabs.map(k=>`<button aria-pressed="${o.mode===k}" ${action(()=>k!==o.mode&&switch121(o,k))}>${labels[k]}</button>`).join('');
 const stops=(pro&&['rear','stand','by'].includes(o.mode)?[.7,1,2,4]:[.75,1,2]).map(k=>`<button aria-label="${k}× zoom" aria-pressed="${o.zoom===k}" ${action(()=>{o.zoom=k;redraw()})}>${k===.75?'.75':k}${o.zoom===k?'×':''}</button>`).join('');
 const svg=(p,size)=>`<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${p}"/></svg>`;
 const trio=button('Camera roll',n.album.length?`<img alt="" src="${n.album[0].photo}">`:ic('folder',21),()=>show('album121')).replace('type="button"','type="button" id="thumb121"')+`<button type="button" aria-label="Take photo" id="shoot121" ${action(snapCity)}><i></i></button>`+button('Flip camera',svg('M3 12a9 9 0 0 1 16-5l2 2M21 4v5h-5m5 3a9 9 0 0 1-16 5l-2-2m0 5v-5h5',25),()=>switch121(o,o.mode==='rear'?'self':'rear'));
 const item=button('Exposure flash',svg('M14 2 4 14h7l-1 8 10-12h-7Z',18),()=>{o.flash=!o.flash;redraw()},o.flash)+button('Change format',o.ratio===1?'1:1':o.ratio>1?'4:3':'4:5',()=>{o.ratio=o.ratio===1?4/3:o.ratio>1?.8:1;redraw()})+button('Timer',o.timer?o.timer+'s':ic('clock',18),()=>{o.timer=o.timer===3?8:o.timer?0:3;redraw()},!!o.timer)+button('Grid',`<svg width="18" height="18" viewBox="0 0 18 18" stroke="currentColor"><path d="M6 1V17M12 1V17M1 6H17M1 12H17"/></svg>`,()=>{a.grid121=!a.grid121;saveTimer=38;redraw()},a.grid121);
 $('panel').className='optic121';
 return `<div class="shell121"><header>${button('Exit camera',ic('back',20),back)}${item}<b id="finderStatus121">${n.album.length}/${limit}  ·  ${Math.floor(a.charge)}%</b></header><div class="view121" style="--ratio:${o.ratio}"><div><canvas id="finder121" width="${w}" height="${h}" aria-label="Live ${modes121[o.mode]} view"></canvas>${a.grid121?'<i class="grid121"></i>':''}<i id="focus121"></i><div id="time121"></div><span id="hint121"></span><nav>${stops}</nav></div></div><div class="tabs121">${modes}</div><div class="shutters121">${trio}</div><footer>${button('Camera kit',ic('gear',17)+' Gear',()=>show('cameraKit121',{o}),!!pro)}${o.mode==='rear'?button('Selfie poses',ic('user',17)+' Poses',()=>switch121(o,'self')):button('Change pose',ic('user',17)+o.pose,()=>{o.pose=poses121[(poses121.indexOf(o.pose)+1)%poses121.length];redraw()},o.pose!=='Still')}${self&&a.stick121?button('Extend selfie stick',o.stick?'Long':'Short',()=>{o.stick=!o.stick;redraw()},o.stick):''}${button('Ask someone',ic('people',17)+(group?'Change':'Ask'),()=>show('cameraPeople121',{o}),group)}</footer></div>`
};
V.album121=o=>{
 const album=net36().album,limit=room121(),item=album[o.i];
 const download=()=>{const a=document.createElement('a');a.href=item.photo;a.download='Palmera-'+item.caption.replace(/[^a-z0-9]/gi,'-')+'.jpg';a.click()};
 const remove=()=>confirmBox('Delete photo?',item.caption+'. This also removes it from posts.',()=>{const i=album.indexOf(item);if(i>=0)album.splice(i,1);for(const t of web43().posts)if(t.photo===item.caption)t.photo='';delete o.i;saveTimer=38;back()},'Delete');
 let content=item?`<figure class="print121"><img src="${item.photo}" alt="${esc(item.caption)}"><figcaption>${esc(item.caption)}</figcaption></figure><div class="actions">${btn('Download',download,'small',false,'download')}${btn('Delete',remove,'small bad')}</div>`:album.length?`<div class="roll121">${album.map((m,i)=>`<button ${action(()=>{o.i=i;redraw()})}><img alt="${esc(m.caption)}" src="${m.photo}"></button>`).join('')}</div><p>Open a photo to download or delete it. Attach your pictures when posting to Loop.</p>`:'<div class="box">Your camera roll is empty. Tap the shutter to take a picture.</div>';
 return panel('Camera roll',album.length+' / '+limit+' photos · '+(limit===4?'Local library':'Nimbus Vault'),content,btn(item?'All photos':'Camera',()=>{if(!item)back();else{delete o.i;redraw()}},'primary grow'),'phone','camera')
};
V.cameraKit121=({o})=>{
 const u=handUnit(),a=u.data,b=[['stick121','self'],['stand121','stand'],['optic121','rear']];
 return panel('Camera kit',esc(u.model.n)+' · '+money(G.cash),`<div class="stack">${tile('phone','Phone lenses','Selfie and rear · up to 2×',()=>{o.pro=false;reset121(o,'rear');back()},!o.pro?tag('In use','good'):'')}${b.map(([key,mode])=>{const [name,cost,desc,icon]=accessoryList[key];return tile(icon,name,desc,()=>{if(!a[key])return buyAddon(key,u);o.pro=key==='optic121';reset121(o,mode);back()},tag(a[key]?'Use':money(cost),a[key]?'good':''),!a[key]&&techAt()&&G.cash<cost)}).join('')}</div><p>${techAt()?'An associate can set up a new accessory here.':'Choose an accessory to find Tech Row. Visit the store to buy and pair it with this phone.'}</p>`,btn('Back',back),'phone','camera')
};