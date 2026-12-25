// A set that has been left on shows what is on it: a coarse, four-frames-a-
// second picture of the channel it was left on, not one fixed skyline.
// News is a studio, a presenter and a moving ticker; films are letterboxed
// and cut every few seconds; series are brighter and cut faster; a smart
// set left on its home screen shows its rows of apps. About a hundred flat
// cells per set, and only for sets in the room the player is in.
const rand496=n=>{const v=Math.sin(n*12.9898+78.233)*43758.5453;return v-Math.floor(v)};
const films496=[['#2b1d3a','#d98a4e'],['#10283a','#7fc4c9'],['#3a2a1c','#e7c98b'],['#1f2f22','#b5d08a'],['#33161b','#e06a5c'],['#1c2233','#c7b4e8']];
const tiles496=['#e2574c','#3f8bd8','#42b883','#f2b63d','#8f5bd6','#e8799b','#2fb7c4','#7d8a99'];
function watching496(f){
 const home=smart82.includes(f.k)&&G.cool[setKey482(f)+'h'];
 return home?-1:lastStation100(f)
}
function pixels496(f,face){
 const big=f.k==='vista82'||f.k==='tv',cols=big?16:12,rows=big?9:7,tube=f.k==='tube82';
 const ch=watching496(f),frame=Math.floor(worldTime*4),slot=ch<0?0:slot100(ch).slot;
 const cell=(i,j,color,glow=.7)=>{
  const u0=-.48+.96*i/cols,u1=-.48+.96*(i+1)/cols,v0=.05+.9*j/rows,v1=.05+.9*(j+1)/rows;
  quad(face(u0,v0,.004),face(u1,v0,.004),face(u1,v1,.004),face(u0,v1,.004),tube?blend(color,'#8f9a8a',.28):color,1,glow)
 };
 if(ch<0){
  // Home screen: a banner and two rows of app tiles. Nothing moves but the highlight.
  const pick=Math.floor(worldTime/6)%8;
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
   const top=j>=rows-3,tile=!top&&j>=1&&j<rows-3&&i>=1&&i<cols-1,n=tile?Math.floor((i-1)/((cols-2)/4))+(j<Math.ceil((rows-2)/2)?4:0):-1;
   cell(i,j,top?blend('#22314f','#5d7fb8',i/cols):tile?(i-1)%Math.round((cols-2)/4)===Math.round((cols-2)/4)-1?'#141a26':tint(tiles496[n%8],n===pick?1.2:.82):'#141a26',top?.5:.62)
  }
  return
 }
 if(ch===0){
  // News: studio wall, a presenter, a side graphic that changes, and a ticker that crawls.
  const story=Math.floor(worldTime/7)+slot,mid=Math.floor(cols*.36);
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
   let c=blend('#1b3a63','#2f6396',j/rows);
   if(j<2)c=j?mod(i+frame,5)<3?'#f4f1e8':'#c23a32':'#8e2019';
   else if(i>=cols-Math.ceil(cols*.3)&&j>=3&&j<rows-1)c=blend(films496[mod(story,6)][0],films496[mod(story,6)][1],rand496(i*7+j*13+story));
   else if(abs(i-mid)<=1&&j>=rows-3&&j<rows-1)c=j===rows-2&&mod(frame,9)===0?'#c98f6c':'#dba983';
   else if(abs(i-mid)<=2&&j>=2&&j<rows-3)c=abs(i-mid)<=1&&j===rows-4?'#e9e4d8':'#28324a';
   cell(i,j,c)
  }
  return
 }
 // Films and series: a scene of two tones, a subject that drifts, a cut every few seconds.
 const film=ch<3,every=film?4.5:2.6,scene=Math.floor(worldTime/every)+slot*31+ch*7,pal=films496[mod(scene*5+ch,6)];
 const sx=rand496(scene)*.6+.2+(rand496(scene+9)-.5)*.02*mod(frame,Math.round(every*4)),sy=.3+rand496(scene+3)*.3,wide=rand496(scene+5)>.5;
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
  if(film&&(j===0||j===rows-1)){cell(i,j,'#07080b',.1);continue}
  const u=(i+.5)/cols,v=(j+.5)/rows,grain=rand496(i*3+j*17+scene*5+(mod(frame,2)?.5:0));
  let c=blend(pal[0],pal[1],cl(v*.75+grain*.3+(wide?u*.2:0),0,1));
  const near=Math.hypot((u-sx)*(wide?1.1:1.7),(v-sy)*1.5);
  if(near<.2)c=blend(c,film?'#e2b48f':'#f0c7a4',.85);else if(near<.3&&v<sy)c=blend(c,'#20222b',.7);
  cell(i,j,film?c:tint(c,1.16),film?.6:.75)
 }
}
