// Visible artwork is made from the real cast, episode and sets, not a new
// production. Roll the same city's negative again on another device.
let exposing209=false,lab209=null,observer209=null,request209=0;
const cache209=new WeakMap();
function bill209(f,kind){
 const news=kind==='news',still=kind==='still',lead=kind==='cover'||kind==='guide';
 // The old art remains as a fallback for a lost graphics context.
 const base=news?'<span class="art190" aria-hidden="true"></span>':art190(still?still190(f):picture189(f),lead);
 return base.replace('<span ',`<span data-key209="${esc(f.key)}" data-cut209="${kind}" `)
}
function negative209(key,kind){
 if(kind==='news'){
  const m=airTake100(0,0);m.spot208=null;m.at=.024;return m
 }
 const f=program43(key),m={...f,actors:cast54(f),...score99(f),alternate:ending56(f,false),picks:production54(key)?.picks,art209:kind,angle:false,at:0};
 cut192(m);
 // A frame from the first two acts; never advertise a last-minute reveal.
 const roll=m.roll209=mix69(G.seed,f.seed,f.ep,kind.length,kind.charCodeAt(1),209);
 const [a,b]=m.cut189,last=Math.max(1,Math.min(m.at69,b)-1);
 let mark=kind==='still'?mod(f.ep+season189(f),3)===1?Math.min(last,a+1):1+roll%last:1+roll%Math.max(1,a-1);
 if(!f.series&&kind==='card'&&roll%3===0)mark=Math.min(last,a+1);
 const progress=.247+((roll>>>7)%444)*.001;
 m.at=mix(m.clock192[mark],m.clock192[mark+1],progress);
 return m
}
// A unit photographer can move the lens but not the marks. Compose toward
// negative space under the title and leave room for the episode controls.
function compose209(m,c,marks,place){
 const [a,b]=marks,seed=m.roll209,hero=m.art209==='cover'||m.art209==='guide',still=m.art209==='still';
 const axis=place.yaw||0,frame=(x,y,z,yaw,pitch,len,focal,bias)=>{
  const side=bias*len*W/H/focal;
  const aim=rotate200(place,x-cos(yaw)*side,z-sin(yaw)*side);
  camera({...aim,y:y+(place.y||0)},yaw+axis,pitch,len,focal);m.zoom=1
 };
 const group=hero?m.id===1&&!m.lines||seed%4===1:still?(m.ep+season189(m))%2===0:seed%3===0;
 const roll=(seed>>>14)%1001/1000;
 if(group){
  const yaw=(hero?.27:.48)*(seed%2?1:-1)+.13*(roll-.5),focal=2.19;
  const len=cl((abs(a.x-b.x)+.68)*(hero?1.36:1.14),2.48,3.99);
  const high=Math.max(a.height,b.height),y=high-len*(hero?.346:.326);
  frame((a.x+b.x)/2,y,(a.z+b.z)/2,yaw,.042+.073*roll,len,focal,hero?.257:0)
 }else{
  const side=hero?1:seed%2,actor=marks[side],focal=2.18,len=(hero?1.86:still?2.41:1.969)+.32*roll;
  const yaw=(side?1:-1)*(m.vault189===3||!m.lines&&m.id===4?.175:.48+.449*roll);
  frame(actor.x,actor.height-len*.354,actor.z,yaw,.04+.043*roll,len,focal,hero?.276:(side?1:-1)*.16)
 }
}
function darkroom209(){
 const width=glReady?736:432,height=width*9/16;
 const canvas=()=>{const c=document.createElement('canvas');c.width=width;c.height=height;return c.getContext('2d')};
 const lab={width,height,sky:canvas(),ink:canvas(),color:canvas(),print:canvas()};
 if(!glReady)return lab;
 const g=gl,fb=lab.frame=g.createFramebuffer(),rgb=g.createTexture(),z=g.createRenderbuffer();
 g.bindTexture(g.TEXTURE_2D,rgb);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);
 for(const axis of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,axis,g.CLAMP_TO_EDGE);
 g.texImage2D(g.TEXTURE_2D,0,g.RGBA,width,height,0,g.RGBA,g.UNSIGNED_BYTE,null);
 g.bindRenderbuffer(g.RENDERBUFFER,z);g.renderbufferStorage(g.RENDERBUFFER,g.DEPTH_COMPONENT16,width,height);
 g.bindFramebuffer(g.FRAMEBUFFER,fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,rgb,0);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,z);
 const ok=g.checkFramebufferStatus(g.FRAMEBUFFER)===g.FRAMEBUFFER_COMPLETE;
 g.bindTexture(g.TEXTURE_2D,null);g.bindRenderbuffer(g.RENDERBUFFER,null);g.bindFramebuffer(g.FRAMEBUFFER,null);
 if(!ok){g.deleteFramebuffer(fb);g.deleteRenderbuffer(z);g.deleteTexture(rgb);throw Error('No offscreen framebuffer')}
 lab.pixels=new ImageData(width,height);lab.buffer=new Uint8Array(lab.pixels.data.buffer);return lab
}
function expose209(m){
 if(exposing209||activePreview||!playing||stream68||glReady&&gl.isContextLost())return '';
 const lab=lab209??=darkroom209(),out=lab.print;
 const restore=[W,H,CAM,lit,fog,night,farPlane,sky,sky2,ink,ink2,soft,markers,faces,verts,attend142,write68];
 exposing209=true;
 try{
  W=lab.width;H=lab.height;markers=[];faces=[];verts=[];attend142=0;tr();
  sky2=lab.sky;sky=sky2.canvas;ink2=lab.ink;ink=ink2.canvas;
  if(glReady){gl.bindFramebuffer(gl.FRAMEBUFFER,lab.frame);stream68=pool68??=new Float32Array(700000);write68=0}
  else soft=lab.color;
  renderFilm43({live:{beacon:m}});
  out.setTransform(1,0,0,1,0,0);out.drawImage(sky,0,0);
  if(glReady){
   gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,lab.buffer);lab.color.putImageData(lab.pixels,0,0);
   out.setTransform(1,0,0,-1,0,H)
  }
  out.drawImage(lab.color.canvas,0,0);out.setTransform(1,0,0,1,0,0);
  // Deliberately exclude ink (HUD, interactables and navigation marks).
  const tone=out.createRadialGradient(.57*W,.38*H,.08*H,.5*W,.47*H,.56*W);
  tone.addColorStop(0,'#ffe3be0b');tone.addColorStop(.61,'#10092305');tone.addColorStop(1,'#06081984');out.fillStyle=tone;out.fillRect(0,0,W,H);
  return out.canvas.toDataURL('image/jpeg',.908)
 }finally{
  [W,H,CAM,lit,fog,night,farPlane,sky,sky2,ink,ink2,soft,markers,faces,verts,attend142,write68]=restore;
  if(glReady){gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,view.width,view.height)}
  stream68=null;tr();exposing209=false
 }
}
function mount209(root){
 observer209?.disconnect();cancelAnimationFrame(request209);
 const game=G,store=cache209.get(game)||new Map(),pending=new Map();cache209.set(game,store);
 const active=()=>game===G&&playing&&!root.closest('[hidden]')&&(root!==$('broadcast43')||stream191()?.menu191==='episodes');
 const paint=(el,url)=>{el.style.setProperty('--shot209',`url("${url}")`);el.classList.add('printed209')};
 // At most one capture per frame, and only for visible cards. Duplicate
 // titles in other rails reuse the finished negative, not their own render.
 function develop(){
  request209=0;if(!active()){observer209?.disconnect();return}
  for(const [id,group] of pending){
   pending.delete(id);const items=[...group].filter(el=>el.isConnected&&el.getClientRects().length);
   if(!items.length)continue;
   try{
    const {key209,cut209}=items[0].dataset,src=expose209(negative209(key209,cut209));
    if(src){
     if(store.size>=42)store.delete(store.keys().next().value);store.set(id,src);
     for(const el of items)paint(el,src)
    }
   }catch(e){console.warn('Beacon camera unavailable',e.message)}
   break
  }
  if(pending.size)request209=requestAnimationFrame(develop)
 }
 function add(el,on){
  const {key209:key,cut209:cut}=el.dataset;
  const id=[G.seed,key,cut,cut==='news'?G.weather:key[0]==='b'?(production54(pilot57(key))?.owner||''):''].join('/');
  if(!on){pending.get(id)?.delete(el);return}
  if(store.has(id)){paint(el,store.get(id));return}
  if(!pending.has(id))pending.set(id,new Set());pending.get(id).add(el);
  if(!request209)request209=requestAnimationFrame(develop)
 }
 const nodes=root.querySelectorAll('[data-key209]');
 if(window.IntersectionObserver){
  observer209=new IntersectionObserver((entries,ob)=>{if(ob===observer209&&active())for(const entry of entries)add(entry.target,entry.isIntersecting)},{rootMargin:'30px'});
  for(const el of nodes)observer209.observe(el)
 }else for(const el of nodes)add(el,true)
}