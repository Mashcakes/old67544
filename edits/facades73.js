// Construction details use the fixed address number, never the street RNG.
// Add nothing to the walkway or the marked parking apron.
const living73=[
 ['Garden flat','bed2@0,0 lamp@2,0 desk@4,0 fridge@7,0 stove@8,0 sink@9,0 divider@2,2 sofa@4,4 tv@0,4 plant@0,7 shelf@3,7 table@7,3 shower@10,7 toilet@9,7 divider@8,6 plant@10,3'],
 ['Courtyard studio','bed@8,0 vanity@3,6 shelf@6,0 lamp@10,3 piano@4,0 fridge@0,0 sink@1,0 stove@2,0 table@1,3 sofa@6,4 tv@9,4 easel@9,6 shower@0,7 toilet@1,7 divider@2,6 plant@4,1'],
 ['Row house','bed@0,0 shelf@0,2 divider@3,1 toilet@5,0 shower@6,0 divider@4,1 fridge@10,0 stove@9,0 sink@8,0 washer@10,2 desk@0,4 sofa@3,5 tv@3,2 table@7,4 stereo@10,5 plant@1,7 bench@8,7'],
 ['Split studio','bed2@8,0 divider@7,0 stereo@6,0 shelf@4,0 fridge@0,0 stove@1,0 sink@2,0 table@2,3 sofa@6,3 tv@6,6 plant@10,3 desk@9,4 shower@0,7 toilet@1,7 lamp@9,7 chess@3,6']
];
const roomTone73=l=>[['#a5b9af',0],['#ba927f',4],['#a58c79',2],['#9e9fad',3]][l.code73];
const worksTint73=['#ad724f','#8b6661','#857971','#697677'];
const industrial73=n=>n==='Millhaven'||n==='Redwood Cut'||n==='West Yards'||n==='Cannery Point';
function localColor73(l,x,z){
 const n=district(x,z),m=l.seq%4;
 if(industrial73(n))return worksTint73[m];
 if(n==='Arroyo Heights'||n==='Meridian Heights')return ['#e6c5a7','#e5d6b3','#bdc3b1','#cab9bf'][m];
 if(n==='Cedar Hollow'||n==='Laurel Park')return ['#98afa7','#c5ae87','#c98f73','#b0bbbb'][m];
 return ''
}
function blockStyle73(l,x,z,w,d,h,k,face,c){
 if(l.villa||!l.extra&&l.id!=='home'&&k!=='I'||l.quick||l.court67||l.forecourt||isEstate67(l))return;
 const area=district(x,z),mill=industrial73(area),house=k==='R'&&l.extra;
 const trim='#f0d5b0',dark='#383743',rust='#935740',steel='#515a68',m=mod(l.seq*19+Math.floor(l.seq/4),4);
 const ref=l.id==='home';
 if(house){
  l.code73=mill?2:m;l.style73=living73[l.code73][0];
  if(!l.layout67)l.layout67=living73[l.code73][1];
 }
 tr(x,z+face*d*.5,face===1?0:PI);
 if(k==='I'||mill&&!house){
  const n=works73[l.id]?.[1];
  if(k==='I'||n||!(l.seq%3)){
   const j=l.seq%2?-1:1,r=k==='I'?2.6:1.53;
   for(let i=0;i<2;i++){
    const u=(i*2.4*r-w*.29)*j,t=h+4.3+1.85*i;
    cylinder(u,h+.1,-d*.62,r,t-h,steel,9);cylinder(u,t-.35,-d*.62,r+.05,.39,trim,9);cylinder(u,t,-d*.62,r,1.3,rust,9);
    link([u,h+.38,-d*.62],[u,h+.38,-2],.216,'#656371',.2,6)
   }
   box(w*.26,h+.39,-d*.21,w*.17,1.86,4.17,'#8e877c');
   for(const s of [-1,1])box(s*w*.472,.13,.09,.2,h-.18,.23,steel)
  }
  if(n){
   box(0,4.78,.18,13.5,1.12,.35,'#283b48');box(0,5.85,.23,13.6,.13,.42,'#f5bd62');facadeType(0,5.34,.37,n.toUpperCase(),12.4,.78,'#ffd373',.78)
  }
  if(k==='I')for(let s of [-1,1]){
   box(s*w*.27,4.7,.96,w*.236,.27,2.34,steel);box(s*w*.27,4.55,1.78,w*.19,.08,.24,'#ffe1a0',1);
   for(let i of [-1,1])for(let j=0;j<4;j++)box(s*w*.27+i*(w*.1+.22),.15+j*.72,.22,.25,.39,.08,j%2?dark:'#ffb036')
  }
 }else if(house||ref){
  const color=ref?'#855044':m===0?'#396158':m===1?'#935237':m===2?'#533c41':'#404f68';
  if(ref){
   for(const s of [-1,1]){
    const u=s*w*.36;
    box(u,3.7,.22,.57,h-3.42,.49,'#985647');
    for(let j=0;j<3;j++){
     const y=5.97+j*3.35;box(u,y,.6,w*.227,.19,1.62,trim);
     for(let i=0;i<5;i++)box(u+(i-2)*w*.051,y+.18,1.35,.059,1,.077,dark);
     box(u,y+1.16,1.35,w*.217,.068,.075,dark);
     box(u+s*.91,y+.18,.98,.55,.45,.54,rust);oval(u+s*.91,y+.66,.98,.52,.34,.43,'#4e7955',6)
    }
   }
   box(0,h-.24,.2,w+.43,.33,.42,trim)
  }else if(m===1||m===3){
   box(0,3.12,.73,5.4,.24,1.66,color);box(0,3.35,.12,5.1,.091,.366,trim);
   for(const s of [-1,1])box(2.31*s,.15,.32,.14,2.99,.24,color)
  }else{
   tapered(0,3,.46,5,.62,1.36,4.7,.48,color);box(0,2.95,1.086,5,.133,.113,trim)
  }
  if(!ref){
   const side=(x>center(l.i)?1:-1)*face,u=side*w*.262;
   box(u,1.08,.067,3.45,1.47,.1,'#3f5465',l.seq%3===0?2:0);
   box(u,.988,.16,3.84,.134,.36,trim);box(u,2.55,.125,3.85,.239,.35,color);
   box(u,1.08,.174,.082,1.5,.064,trim);
   if(m<2)for(const j of [-1,1])box(u+1.94*j,1.08,.11,.379,1.51,.16,color);
   if(m===0&&l.i!==-9&&l.j!==-9)box(-u,h-.5,-d*.35,.93,3.79,1.32,rust);
   if(m===3)box(0,h-.08,.21,w+.44,.21,.63,trim)
  }
 }else if(k==='S'&&m===2){
  for(const dir of [-1,1])for(let j=-3;j<=3;j++){
   const u=dir*w*.255+j*w*.05;link([u,3.39,.098],[u,2.79,1.33],.09,j%2?trim:l.col||'#497a81',w*.025,4)
  }
 }else if(k==='D'&&l.seq%3===1){
  for(const j of [-1,1]){box(j*w*.456,3.41,.28,.73,h-3,.61,steel);box(j*w*.457,h-2.2,.613,.335,2.25,.044,'#ffd394',1)}
  box(0,h+.19,-d*.5,w*.837,3.67,d*.707,steel)
 }
 tr()
}