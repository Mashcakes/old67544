# Carry-over from 437: leave room for the real rotation controls. Canvas
# width alone doesn't tell us what remains visible after object-fit: cover.
edit(2105,'const viewH=Math.min(H,W/ratio),sc=Math.min(1.38,viewH*ratio*.752/(r-l),viewH*.77/(b-t));', '''const arrow=bay.querySelector('button'),inset=arrow?arrow.offsetLeft+arrow.offsetWidth+7:42;
  const span=cl(1-2*inset/(bay.clientWidth||320),.54,.752);
  const viewH=Math.min(H,W/ratio),sc=Math.min(1.38,viewH*ratio*span/(r-l),viewH*.77/(b-t));''')
edit(2105," for(const d of [-1,1])$('view437'+d).onclick=()=>turn(yaw+d*PI/6);", " canvas.refit450=()=>{if(!raf)raf=requestAnimationFrame(draw)};\n for(const d of [-1,1])$('view437'+d).onclick=()=>turn(yaw+d*PI/6);")
edit(3091,"if(current()?.id==='map')mapDraw($('bigmap'),true)","if(current()?.id==='map')mapDraw($('bigmap'),true);else if(current()?.id==='inspect437')$('spin437')?.refit450?.()")
