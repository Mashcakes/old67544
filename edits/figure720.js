// Render actual geometry into the existing off-screen studio. No simulation
// or portrait rebuild while moving a tile; references remain the drop target.
let cache720=null;
function figure707(){return `<canvas width="224" height="414" aria-hidden="true" class="figure707" id="dressed720"></canvas>`}
function draw720(){
 const el=$('dressed720');if(!el||!p||!playing)return;
 const f=baseLayer706(p),sig=JSON.stringify([p.id,f,G.carry.wear,G.carry.colors,p.base706,!!base349(),p.rack96?.look?.find(t=>t.id===worn96(p))]);
 const out=el.getContext('2d');if(!out)return;
 if(cache720?.sig===sig){out.drawImage(cache720.img,0,0);return}
 if(activePreview||exposing209||stream68||glReady&&gl.isContextLost()){requestAnimationFrame(()=>{if(el.isConnected)draw720()});return}
 const lab=lab209??=darkroom209();
 const restore=[W,H,CAM,lit,fog,night,farPlane,soft,markers,faces,verts,attend142,write68,grade88,bodyEye108,sportRig68];
 exposing209=true;
 try{
  W=lab.width;H=lab.height;markers=[];faces=[];verts=[];attend142=0;grade88=null;bodyEye108=false;sportRig68=null;tr();
  if(glReady){gl.bindFramebuffer(gl.FRAMEBUFFER,lab.frame);stream68=pool68??=new Float32Array(700000);write68=0}
  else{soft=lab.color;soft.clearRect(0,0,W,H)}
  const height=f.height||1,rise=Math.max(0,hairRise(f)-.19),tall=1.888+rise+heelGain(f)/100;
  camera({x:0,y:height*tall*.49,z:0},0,.039,2.42*height*(tall/1.888),2.31);
  lit=[1.13,1.125,1.09];night=0;fog=[.32,.43,.6];farPlane=94;
  humanoid(f,0,0,PI+.135,0,0,0,1,'preview');renderMeshes([finishMesh(true)]);
  if(glReady){gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,lab.buffer);lab.color.putImageData(lab.pixels,0,0)}
  const w=H*el.width/el.height;
  out.save();if(glReady){out.translate(0,el.height);out.scale(1,-1)}out.drawImage(lab.color.canvas,(W-w)/2,0,w,H,0,0,el.width,el.height);out.restore();
  cache720={sig,img:el}
 }finally{
  [W,H,CAM,lit,fog,night,farPlane,soft,markers,faces,verts,attend142,write68,grade88,bodyEye108,sportRig68]=restore;
  if(glReady){gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,view.width,view.height)}
  stream68=null;tr();exposing209=false
 }
}
