// Cell edges belong to the viewport, never the cloth or the 3-D model.
// The room is opaque except for the clear background. Carry the transient
// coverage signal in an unused alpha interval until the final camera pass.
let block328=0,lens328,stamp328;
function level304(m){
 const depth=Math.max(.7,(m.x-CAM.eye[0])*CAM.F[0]+(m.y+1.04-CAM.eye[1])*CAM.F[1]+(m.z-CAM.eye[2])*CAM.F[2]);
 const size=CAM.scale*.121/depth;
 block328=Math.max(block328,cl(Math.round(size/3)*3,6,Math.round(cl(H*.042,14,36))));
 return -3-m.privacy304
}
function init328(sh){
 const program=gl.createProgram(),triangle=gl.createBuffer(),image=gl.createTexture();
 const vert='attribute vec2 pos;void main(){gl_Position=vec4(pos,0.,1.);}';
 const frag=`
 #ifdef GL_FRAGMENT_PRECISION_HIGH
 precision highp float;
 #else
 precision mediump float;
 #endif
 uniform sampler2D photo;
 uniform vec2 frame;
 uniform float pitch;
 float mark(vec4 c){return step(.78,c.a)*clamp((.859-c.a)*15.6,0.,1.);}
 void main(){
  vec2 pixel=gl_FragCoord.xy;
  vec4 original=texture2D(photo,pixel/frame);
  vec2 center=(floor(pixel/pitch)+.5)*pitch/frame;
  vec2 s=pitch/frame;
  vec4 mid=texture2D(photo,center);
  vec4 a=texture2D(photo,center-.29*s),b=texture2D(photo,center+.29*s);
  vec4 d=texture2D(photo,center+vec2(-.29,.29)*s),e=texture2D(photo,center+vec2(.29,-.29)*s);
  float mask=max(max(mark(mid),mark(original)),max(max(mark(a),mark(b)),max(mark(d),mark(e))));
  // Whole cells extend beyond the silhouette. An opaque foreground
  // object with no visible private samples cannot light up the filter.
  vec3 border=vec3(0.);
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++)if(i!=0||j!=0){
   vec4 sampleColor=texture2D(photo,center+vec2(float(i)*1.32,float(j)*.93)*s);
   mask=max(mask,mark(sampleColor));border+=sampleColor.rgb;
  }
  // Sample the room as well as the subject. Leave a wider margin at the
  // sides, but don't grow the mosaic upwards over faces or down to shoes.
  vec2 dx=vec2(1.89*s.x,0.);
  mask=max(mask,max(mark(texture2D(photo,center-dx)),mark(texture2D(photo,center+dx))));
  vec3 tile=.36*mid.rgb+.12*(a.rgb+b.rgb+d.rgb+e.rgb)+.02*border;
  tile=mix(tile,vec3(dot(tile,vec3(.26,.62,.12))),.24);
  gl_FragColor=vec4(mix(original.rgb,tile,mask),original.a>.77?1.:original.a);
 }`;
 for(const [type,src] of [[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,frag]]){
  const s=sh(type,src);gl.attachShader(program,s);gl.deleteShader(s)
 }
 gl.bindAttribLocation(program,loc.pos,'pos');gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Camera pass');
 gl.bindBuffer(gl.ARRAY_BUFFER,triangle);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 gl.bindTexture(gl.TEXTURE_2D,image);
 for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
 for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.NEAREST);
 gl.bindTexture(gl.TEXTURE_2D,null);
 lens328={program,triangle,image,frame:gl.getUniformLocation(program,'frame'),pitch:gl.getUniformLocation(program,'pitch')}
}
function develop328(){
 if(!glReady||!block328)return;
 const l=lens328,w=exposing209?W:view.width,h=exposing209?H:view.height;
 // Reuse one GPU copy. Never read back camera footage to JavaScript.
 gl.bindTexture(gl.TEXTURE_2D,l.image);
 if(w!==l.w||h!==l.h){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);l.w=w;l.h=h}
 gl.copyTexSubImage2D(gl.TEXTURE_2D,0,0,0,0,0,w,h);
 gl.useProgram(l.program);gl.uniform2f(l.frame,w,h);gl.uniform1f(l.pitch,Math.max(3,Math.round(block328*h/H)));
 gl.bindBuffer(gl.ARRAY_BUFFER,l.triangle);gl.vertexAttribPointer(loc.pos,2,gl.FLOAT,false,0,0);
 gl.disable(gl.DEPTH_TEST);gl.drawArrays(gl.TRIANGLES,0,3);gl.enable(gl.DEPTH_TEST);
 gl.bindBuffer(gl.ARRAY_BUFFER,dynamicBuffer);gl.vertexAttribPointer(loc.pos,3,gl.FLOAT,false,28,0);
 gl.bindTexture(gl.TEXTURE_2D,null);gl.useProgram(shader)
}
// Software renderer: replay the already depth-sorted outlines into a tiny
// visibility map. Only the *finished* image is downsampled and enlarged.
function paper328(g,all){
 const b=block328,w=Math.ceil(W/b),h=Math.ceil(H/b);
 const [mask,photo]=stamp328??=Array.from({length:2},()=>document.createElement('canvas').getContext('2d',{willReadFrequently:true}));
 for(const v of [mask,photo]){v.canvas.width=w;v.canvas.height=h}
 mask.scale(1/b,1/b);let active=false;
 for(const [,poly,,strength] of all){
  if(strength)active=true;if(!active)continue;
  mask.fillStyle=strength?'rgb('+Math.round(strength*255)+',0,0)':'black';
  mask.beginPath();for(const v of poly)mask.lineTo(v[0],v[1]);mask.closePath();mask.fill()
 }
 if(!active)return;
 const m=mask.getImageData(0,0,w,h).data;
 photo.drawImage(g.canvas,0,0,W/b,H/b);
 const p=photo.getImageData(0,0,w,h);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  let fade=0;
  for(let j=Math.max(y-1,0);j<=Math.min(y+1,h-1);j++){
   const r=j===y?2:1;
   for(let i=Math.max(0,x-r);i<=Math.min(x+r,w-1);i++)fade=Math.max(fade,m[(i+j*w)*4])
  }
  const n=(x+y*w)*4,v=p.data;
  if(fade){const grey=v[n]*.26+v[n+1]*.62+v[n+2]*.12;for(let i=0;i<3;i++)v[n+i]=mix(v[n+i],grey,.24)}
  v[n+3]*=Math.min(1,fade/112)
 }
 photo.putImageData(p,0,0);g.save();g.imageSmoothingEnabled=false;g.drawImage(photo.canvas,0,0,w*b,h*b);g.restore()
}
