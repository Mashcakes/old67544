// Line work follows a moving limb's local cross section. Nothing is attached
// to the shirt, accessory or camera, so covered designs stay on the person.
const sites778={right:'Right forearm',left:'Left forearm',rupper:'Right upper arm',lupper:'Left upper arm',rcalf:'Right calf',lcalf:'Left calf'};
const pigments778={'#26303b':'Blackwork','#374d68':'Indigo','#813c36':'Brick red','#185951':'Pine green','#604061':'Plum','#675240':'Sepia'};
const art778={
 compass:['North star','0,-5 1,-1 4,0 1,1 0,5 -1,1 -4,0 -1,-1 0,-5|0,-3 2,-2 3,0 2,2 0,3 -2,2 -3,0 -2,-2 0,-3'],
 sun:['Sunrise','-4,1 4,1|-3,0 -2,-2 0,-3 2,-2 3,0|-3,3 0,2 3,3|-2,4 2,4|0,-5 0,-4|-4,-3 -3,-2|4,-3 3,-2'],
 botanic:['Olive branch','-2,5 0,0 2,-5|0,1 3,0 4,-2 1,-1 0,1|-1,3 -3,2 -4,0 -2,0 -1,3|1,-2 -1,-2 -2,-4 0,-4 1,-2'],
 alpine:['Ridgeline','-4,2 0,-4 4,2 -4,2|-2,2 1,-1 2,0|-3,4 3,4|-1,-2 0,-1 1,-2'],
 heart:['Traditional heart','0,4 -4,0 -4,-2 -2,-4 0,-2 2,-4 4,-2 4,0 0,4|-3,-1 -2,-2'],
 petal:['Desert flower','0,1 -1,-1 0,-4 1,-1 0,1 -3,-2 -4,0 -3,2 0,1 3,-2 4,0 3,2 0,1 0,5|0,4 3,3|-2,3 0,4'],
 bolt:['Lightning','2,-5 -3,0 0,0 -2,5 3,-1 0,-1 2,-5'],
 wave:['Breaking wave','-4,2 -2,-1 -1,-3 1,-4 3,-3 1,-3 0,-1 2,1 4,1|-4,3 -1,2 2,3 4,2'],
 bee:['Moth','0,-3 0,4|0,0 -4,-3 -4,0 -2,1 -3,3 -1,4 0,0 4,-3 4,0 2,1 3,3 1,4 0,0|0,-3 -1,-5|0,-3 1,-5'],
 moon:['Crescent','2,-4 -1,-4 -3,-2 -3,1 -1,4 2,4 3,3 1,3 -1,1 -1,-2 2,-4|2,-1 4,-1|3,-2 3,0'],
 hex:['Geometric knot','-3,-2 0,-4 3,-2 3,2 0,4 -3,2 -3,-2 3,2|-3,2 3,-2|0,-4 0,4'],
 arrow:['Twin arrows','-3,4 3,-4 1,-4|3,-4 3,-2|-3,-4 3,4 3,2|3,4 1,4'],
 snake:['Serpent','-2,4 1,3 2,2 2,1 -2,-1 -2,-3 1,-4 3,-3 2,-2 1,-4|-2,4 3,3 3,1 -1,-2 -1,-3'],
 ribbon:['Interlocking bands','-4,-2 4,-2|-4,2 4,2|-4,-1 4,-1|-4,1 4,1'],
 palm:['Palm silhouette','-1,5 0,0 1,-2 4,-2|0,4 1,-1 4,0|1,-2 -1,-4 -4,-3|1,-2 -2,-2 -3,0|1,-2 1,-5 3,-4']
};
for(const motif of Object.values(art778))motif.push(motif[1].split('|').map(s=>s.split(' ').map(v=>v.split(',').map(Number))));
function readInk778(raw){
 const out={};if(raw)for(const k in sites778){const v=raw[k];if(v&&own(art778,v.art))out[k]={art:v.art,color:own(pigments778,v.color)?v.color:'#26303b',size:int(v.size,2,1,3),offset:int(v.offset,50,33,66),side:!!v.side}}
 return out
}
function editorInk778(o,f,update){
 const key=o.site778||'right',items=f.ink778??={},a=items[key],color=a?.color||'#26303b';
 const btns=Object.entries(art778).map(([id,[name,path]])=>`<button class="inkpiece778" aria-pressed="${a?.art===id}" ${action(()=>{items[key]={size:2,color,offset:50,...a,art:id};update()})}><svg viewBox="-6 -6 12 12" aria-hidden="true"><path d="M${path.replaceAll('|','M')}"/></svg>${name}</button>`).join('');
 const pos=select('Placement',key,Object.fromEntries(Object.entries(sites778).map(([k,n])=>[k,n+(items[k]?' · '+art778[items[k].art][0]:'')])),v=>{o.site778=v;ccAngle=PI+(['left','lupper','lcalf'].includes(v)?-.47:.47);update()});
 return `${pos}<div class="between">${btn(o.expose778?'Show outfit':'Check placement',()=>{o.expose778=!o.expose778;update()},'small')}${btn('Clear this spot',()=>{delete items[key];update()},'small',!a)}</div><div class="inks778">${btns}</div>`+(a?select('Ink',color,pigments778,v=>{a.color=v;update()})+select('Scale',a.size,{1:'Fine',2:'Medium',3:'Bold'},v=>{a.size=+v;update()})+select('Face of limb',a.side?'side':'front',{front:'Front',side:'Outside'},v=>{a.side=v==='side';ccAngle=PI+(a.side?1.38:.22)*(['left','lupper','lcalf'].includes(key)?-1:1);update()})+range('Position',a.offset,33,66,1,v=>a.offset=+v):'')+`<p class="style-copy">Choose one design per spot. Sleeves, long pants and socks cover ink. Check placement uses a tank and shorts for this preview only.</p>`
}
function ink778(f,k,a,b,r0,r1,side){
 const d=f.ink778?.[k];if(!d||!art778[d.art])return;
 const scale=[0,.61,.91,1.15][d.size],c=blend(f.pal.skin,d.color,.89),dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],len=Math.hypot(dx,dy,dz)||1;
 const up=[dx/len,dy/len,dz/len],vx=Math.hypot(dx,dy)||1,across=[-dy/vx,dx/vx,0],out=[up[2]*across[1],-up[2]*across[0],-vx/len];
 const dot=([x,y])=>{const t=d.offset*.01+scale*.047*y,u=(d.side?side*1.32:.19*side)+scale*x*.165,r=mix(r0,r1,t)*1.015;return up.map((_,i)=>mix(a[i],b[i],t)+r*(across[i]*sin(u)+out[i]*cos(u)))};
 for(const row of art778[d.art][2]){let last;for(const v of row){const next=dot(v);if(last)link(last,next,.0037*scale,c,.0037*scale,4);last=next}}
}
function variety778(f,r){
 if(f.age<18)return;
 if(r()<.28)f.hair=int(r(34,46),36,34,45);
 if(r()<.24)f.body=int(r(14,20),16,14,19);
 if(r()<.27){const one=()=>{const spot=pickSeed(r,Object.keys(sites778));(f.ink778??={})[spot]={art:pickSeed(r,Object.keys(art778)),size:r()<.48?1:2,color:pickSeed(r,Object.keys(pigments778)),side:r()<.45,offset:Math.floor(r(39,63))}};one();if(r()<.23)one()}
}
function tail778(f,y,simple){
 const h=f.hair;if(h<1)return;
 const c=f.pal.hair;
 if([7,20,26,31,43].includes(h)){
  const long=h===43||h===7||h===20;
  for(let i=0;i<(long?4:1);i++)oval(0,y+.096-i*.104,.189+i*.014,.085-i*.006,.092,.085,c,7);
  if(!simple)for(let i=0;i<(long?3:1);i++)cylinder(0,y+.036-i*.104,.186+i*.014,.075,.018,f.pal.accent,7)
 }else if([2,11,13,16,19,23,24,25,28,32,34,35,37,38,44].includes(h)){
  const braid=[13,19,23,28,35,37].includes(h),len=[11,32,35,44].includes(h)?.18:h===37?.486:.318;
  for(let i=-3;i<=3;i++)link([i*.051,y+.056,.141],[i*.058,y-len+.016*abs(i),.205],braid?.032:.062,c,braid?.021:.043,6)
 }
}
function cut778(f,y,sw,simple){
 const h=f.hair,c=f.pal.hair,light=tint(c,1.23),shadow=tint(c,.69);
 if(h===5||h===38||h===45){
  for(let j=-3;j<=3;j++){const x=j*.048;link([x*.74,y+.212,.06],[x,y+(h===5?.135:.103)+.016*cos(j*3),-.151],.057,j%3?c:light,.022,6)}
  if(h!==5){tail778(f,y,simple);for(let s of [-1,1])link([0,y+.238,-.101],[s*.163,y+.083,-.11],.057,c,.036,6)}
 }else if(h===34||h===44){
  tail778(f,y,simple);for(const s of [-1,1])for(let j=0;j<4;j++){
   const a=[.065*s,y+.207,-.092+j*.055],b=[s*(.156+j*.008),y+.091,-.131+j*.075],d=[s*(.173+(h===44?.026:0)),y-(h===44?.142:.198)-.03*j,.007+j*.048+sw*.014];
   link(a,b,.058,j===2?light:c,.044,7);link(b,d,.044,c,.032,6);link(d,[d[0]+s*.044,d[1]+.013,d[2]+.026],.034,c,.011,6)
  }
 }else if(h===35||h===37){
  for(let j=-4;j<=4;j++){
   const x=j*.038,turn=sin(j*2)*.009,z=.118-abs(j)*.025;
   let a=[x*.61,y+.205,-.09];for(let i=1;i<=(h===37?11:7);i++){
    const b=[x*(i===1?.93:1.13)+turn*(i%2?1:-1),y+.206-(i>2?(i-2)*(h===37?.073:.069):i*.021),i<2?z:.137+.011*i+.017*sw];
    link(a,b,.026,i%2?c:shadow,.024,6);a=b
   }if(!simple&&j%3===0)cylinder(a[0],a[1]+.044,a[2],.026,.019,'#cf9853',7)
  }
 }else if(h===36||h===41){
  for(let j=0;j<(simple?10:20);j++){
   const t=j*2.399,d=Math.sqrt(j/(simple?10:20));oval(.147*d*sin(t),y+.242-.047*d,.142*d*cos(t)+.022,.062,h===41?.057:.081,.064,j%4?c:light,6)
  }if(h===36)for(const s of [-1,1])oval(s*.106,y+.129,.117,.086,.133,.082,c,7)
 }else if(h===39){
  for(let j=-2;j<=2;j++)for(let i=0;i<6;i++)link([-.14+i*.047,y+.191+.014*sin(i*2),j*.053],[i*.047-.093,y+.191+.014*sin(2*i+2),j*.053],.027,j%2?light:c,.025,5)
 }else if(h===40){
  for(let i=0;i<18;i++){const t=i*PI/9;oval(.149*cos(t),y+.219+.021*sin(2*t),.138*sin(t),.056,.052,.058,i%2?light:c,6)}
 }else if(h===42){for(let s of [-1,1]){oval(s*.121,y+.251,.078,.086,.089,.088,c,8);cylinder(.121*s,y+.235,.078,.092,.019,light,8)}}else tail778(f,y,simple)
}
function shoe778(f,[x,y,z],w,c,a){
 const style=f.shoes,col=style===14?'#a68b62':style===13?'#c5a47e':a;
 if(style!==14&&style!==17)for(let j=0;j<3;j++)box(x,y+.007,z-.118+j*.033,.101*w,.012,.011,j%2?tint(c,1.34):col);
 if(style===14||style===17)box(x,y-.033,z-.085,.152*w,.022,.037,col);
 for(const s of [-1,1]){
  if(style===12||style===16)link([x+.088*w*s,y-.026,z+.052],[x+.088*w*s,y-.055,z-.103],.012,col,.018,4);
  if(style===15)oval(x+.066*w*s,y-.087,z+.046,.031,.029,.056,col,6);
  if(style===13)for(let j=0;j<4;j++)box(x+.077*w*s,y-.105,z-.152+.076*j,.05,.034,.039,tint(c,.64))
 }
}
