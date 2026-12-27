function spring126(x){
 const r=rng(3674),edge=road(-8)+10.83,steps=24;
 tr();
 // A rounded spring fed by the same cross-section as the swimmer and
 // wheel probes. The shallow apron stops before the pedestrian clearway.
 const lip=(j,s,pad=0,y=.061,inner=false)=>{
  const t=PI*.5*j/steps,scale=inner?.77:1,X=Math.max(tip516,x-headRadius516*scale*cos(t));
  const w=inner?scale*width126(x)*sin(t):width126(X);
  return [X-pad*cos(t),y,riverZ87(X)+s*(w+pad*sin(t))]
 };
 const channel=(j,s)=>lip(j,s,0,.061,true);
 for(let j=0;j<steps;j++){
  const k=j+1;
  quad(channel(j,-1),channel(k,-1),channel(k,1),channel(j,1),'#267783',1,.17);
  for(const s of [-1,1]){
   quad(lip(j,s),lip(k,s),channel(k,s),channel(j,s),'#3e9189',1,.17);
   quad(lip(j,s,0,.07),lip(k,s,0,.07),lip(k,s,1.09,.07),lip(j,s,1.09,.07),'#887761',1,.17);
   quad(lip(j,s,0,.083),lip(k,s,0,.083),lip(k,s,.5,.083),lip(j,s,.5,.083),'#c2ac84',1,.17)
  }
 }
 // The two gravel paths meet the existing sidewalk, not a dead end in
 // the water. Keep the centre of each one clear of the rim stones.
 for(const s of [-1,1]){
  const z=riverZ87(x)+s*riverWidth87(x),walk=(u,k)=>[u,.091,z+s*k];
  quad(walk(edge,1.01),walk(x,1.01),walk(x,3.16),walk(edge,3.16),'#cca779',1,.17)
 }
 for(let k=-5;k<=5;k++){
  const [X,,Z]=lip(abs(k)*steps/5,k<0?-1:1,.1);
  oval(X,.08,Z,r(.41,1),r(.12,.54),r(.32,.94),'#898374',6)
 }
}
