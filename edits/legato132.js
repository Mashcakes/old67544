function soundWord103(ac,word,voice,hz,sec){
 const sr=24000,frames=Math.max(2650,Math.round(sr*sec)),key=word+'/'+voice+'/'+hz.toFixed(1)+'/'+frames;
 if(notes103.has(key))return notes103.get(key);
 const out=ac.createBuffer(1,frames,sr),wave=out.getChannelData(0),sum=new Float32Array(frames),data=samples103;
 const start=syllables103[word][voice]+1105,period=sr/(440*2**(((voice?49:61)-69)/12)),length=13920;
 const sharp=/^(ch|sh|s|th|t|k|p|h|f|b|d)/.test(word),release=/(s|ck|p|t|ch|th|sh|ce|f|d)$/.test(word);
 const left=Math.min(sharp?2730:2110,frames*.272),right=Math.min(release?2950:2350,frames*.279);
 const jump=sr/cl(hz,74,452),radius=Math.round(Math.max(period,jump)*1.219);
 // Compress or stretch the sustained nucleus only. Never stretch a stop
 // consonant across half a bar. Balance overlapping grains at the seams.
 for(let center=0;center<frames+radius;center+=jump){
  const x=center<left?center:center>=frames-right?length-frames+center:left+(center-left)/(frames-left-right)*(length-left-right);
  const src=Math.round(Math.round(x/period)*period),t=Math.round(center);
  const lo=Math.max(-radius,-t,-src),hi=Math.min(radius,frames-t,length-src);
  for(let j=lo;j<hi;j++){
   const w=.5+.5*cos(PI*j/radius);sum[t+j]+=w;wave[t+j]+=data[start+src+j]*w
  }
 }
 let rms=0;
 for(let i=0;i<frames;i++){
  let s=wave[i]/Math.max(.3,sum[i]);
  if(sharp&&i<left)s=mix(data[start+i],s,easeBody(portion(i,left*.27,left)));
  if(release&&i>frames-right)s=mix(data[start+length-frames+i],s,easeBody(portion(frames-i,right*.36,right)));
  const value=s*(.982+.033*sin(i*PI/frames));wave[i]=value;rms+=value*value
 }
 const trim=cl(.172/Math.sqrt(rms/frames+.00001),.794,1.33);
 for(let i=0;i<frames;i++)wave[i]*=trim;
 if(notes103.size>=108)notes103.delete(notes103.keys().next().value);notes103.set(key,out);return out
}