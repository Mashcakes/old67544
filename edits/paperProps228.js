// A tiny colour sample of the actual photo. Never decode an album on each
// render, and do not retain prints once their entry has been deleted.
const thumbs228=new WeakMap();
function printPixels228(c){
 const old=thumbs228.get(c);if(old?.source===c.photo)return old.pixels;
 const entry={source:c.photo};thumbs228.set(c,entry);
 const img=new Image();img.onload=()=>{
  const a=document.createElement('canvas');a.width=8;a.height=6;const ctx=a.getContext('2d');
  ctx.drawImage(img,0,0,8,6);const pixels=ctx.getImageData(0,0,8,6).data;
  entry.pixels=Array.from({length:48},(_,i)=>'#'+(0x1000000+pixels[i*4]*65536+pixels[i*4+1]*256+pixels[i*4+2]).toString(16).slice(1));renderDelay=0
 };img.src=c.photo
}
function drawPaper228(f,z){
 const desk=f.k==='desk';
 for(const card of papers228(f)){
  const col=card.slot%3,row=Math.floor(card.slot/3),base=card.photo?'#fcf4e0':sheets228[card.color];
  const x=desk?-1.049+col*.248:-.164+col*.258,y=desk?-.36+row*.672:1.598-row*.371;
  const face=(u,v,w,h,off,color)=>desk?flat(x+u,.842+off,y-v,w,h,color):box(x+u,y+v-h*.5,z+off,w,h,.004,color);
  face(.006,-.009,.22,.223,.001,'#645a52');face(0,0,.218,.217,.004,base);
  if(card.photo){
   const pixels=printPixels228(card);if(pixels)for(let j=0;j<48;j++)face((j%8-3.5)*.0235,.071-(j/8|0)*.024,.0237,.0242,.009,pixels[j]);
   else face(0,.015,.18,.14,.009,'#60979e')
  }else{
   const text=lines228(card.body);if(card.title)face(-.018,.057,.135,.013,.008,'#534b46');
   for(let j=0;j<Math.min(4,text.length);j++){
    const width=Math.min(.129,.044+text[j].length*.007),v=.022-j*.031;
    if(card.list)face(-.079,v,.015,.015,.008,card.checks[j]?'#508560':'#a07b55');
    face(-.055+width*.5,v,width,.007,.008,'#6f6258');if(card.checks[j])face(.003,v,.147,.004,.013,'#925145')
   }
  }
  if(!desk)box(x,y+.077,z+.017,.05,.042,.038,magnets228[card.color]);else face(0,.092,.096,.036,.011,'#ecd8ad')
 }
}
function deskDate228(){
 box(.692,.839,-.327,.31,.286,.063,'#fbefdb');box(.692,1.066,-.293,.31,.06,.024,'#c8453f');
 const d=String(date227(G.day).getUTCDate()).padStart(2,'0');
 const seg=[126,48,109,121,51,91,95,112,127,123];
 for(let i=0;i<2;i++)for(let k=0;k<7;k++)if(seg[Number(d[i])]&(64>>k)){
  const x=.638+i*.106+[0,.03,.03,0,-.03,-.03,0][k],z=.979+[.05,.025,-.025,-.05,-.025,.025,0][k],h=k===0||k===3||k===6;
  box(x,z-(h?.007:.026),-.286,h?.061:.013,h?.013:.052,.01,'#2e3437')
 }
}
