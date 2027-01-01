// Each axial wall meets the face of the perpendicular member, never its far
// edge. If a perpendicular piece terminates on this tile, stop the open end
// at the outside of the elbow. A through member stays intact at a T.
function joint774(f,fs,gauge=.16){
 const dir=f.r%2,g=gauge*.5,step=(s,axis)=>fs.find(t=>t.i===f.i+(axis?0:s)&&t.j===f.j+(axis?s:0)&&structure257(t)&&!t.prop);
 const left=step(-1,dir),right=step(1,dir);
 const joins=s=>{const t=step(s,1-dir);return t&&t.r%2!==dir};
 const turn=joins(-1)||joins(1),edge=dir?f.j:f.i,last=dir?ROWS-1:COLS-1;
 const end=(a,b,u)=>{
  if(a)return a.r%2===dir||a.k==='door'?TILE/2:TILE-g;
  if(f.k!=='door'&&turn&&(b||edge===(u>0?0:last)))return g;
  return TILE/2-((u>0?edge===last:!edge)&&f.k!=='door'?.075:0)
 };
 const lo=end(left,right,-1),hi=end(right,left,1),shift=(hi-lo)*.5;
 return {x:shift*(f.r>=2?-1:1),shift,w:lo+hi,lo,hi,turn:!!turn}
}
function plaster774(f,h,c,t,base=t){
 const fs=roomFurniture(),band=(y,height,gauge,color)=>{
  const v=joint774(f,fs,gauge);box(v.x,y,0,v.w,height,gauge,color)
 };
 band(.014,h-.018,.16,c);band(.017,.151,.202,base);band(h-.055,.089,.22,t)
}
// A door keeps the full clear opening. A stationary nib fills any deep
// reveal on the side of the jamb, independently of the moving panels.
function reveal774(f,h,c,t){
 const fs=roomFurniture();
 for(const [y,height,gauge,color] of [[.014,h-.018,.16,c],[.017,.151,.202,t],[h-.055,.089,.22,t]]){
  const v=joint774(f,fs,gauge);
  for(const sign of [-1,1]){
   const n=(sign<0?v.lo:v.hi)-TILE/2;if(n<.001)continue;
   box(sign*(f.r>=2?-1:1)*(TILE+n)/2,y,0,n,height,gauge,color)
  }
 }
}
function divider774(f,c){
 const fs=roomFurniture(),v=joint774(f,fs),cap=joint774(f,fs,.22),foot=joint774(f,fs,.202);
 box(v.x,.018,0,v.w,1.69,.16,c);box(cap.x,1.702,0,cap.w,.091,.22,tint(c,1.25));box(foot.x,.023,0,foot.w,.16,.202,tint(c,.67));
 const count=Math.max(1,Math.round(v.w/.217)),step=v.w/count;
 for(const s of [-1,1])for(let i=0;i<count;i++)panel185(v.x+step*(i+.5-count/2),.228,s*.085,step-.025,1.428,tint(c,1.09+i%2*.095));
 if(f.jot228&&residing246(p.lot)&&v.w>1.1)cork267(f)
}
function rim774(w,d,s,side,col){
 const x=s*w/2;box(x,0,0,.15,side?3.02:.22,d-.15,col);if(!side)return;
 const a=wall104(-1),b=wall104(1);
 for(const k of [-1,1])if(!(k>0?b:a))box(x,.22,k*d/2,.15,2.8,.15,col);
 const left=-d/2+(a?.135:-.135),right=d/2+(b?-.135:.135);
 box(x,2.95,(left+right)*.5,.28,.13,right-left,tint(col,.75))
}
function symbol774(f,fs,rect){
 const t=joint774(f,fs,.25),color=f.k==='wall'?'#ede3d0':f.k==='door'?'#68d6ac':'#b78c70',s=26/TILE;
 return f.r%2?rect(10.5,13-t.lo*s,5,t.w*s,color,0):rect(13-t.lo*s,10.5,t.w*s,5,color,0)
}
function inspection774(fs){
 const parts=fs.filter(f=>structure257(f)&&!f.prop);if(!parts.length)return '';
 const edges=parts.map(f=>joint774(f,fs));
 return group371('Wall connections',parts.length+' sections · '+edges.filter(v=>v.turn).length+' corners and returns',timeFact('Door openings',parts.filter(f=>f.k==='door').length)+action371(btn('View joined plan',()=>show('joints774'), 'small',false,'build')))
}
V.joints774=()=>{const l=L[p.lot],site=l.front185?l:{...l,front185:{n:0}};return panel('Wall connections',esc(l.n),planView246(site,roomFurniture())+'<p>Ivory: walls · Green: doorways · Oak: dividers</p>',btn('Back',back,'fill'),'narrow','build')};
