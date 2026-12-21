// Shared low-poly food props. The catalog camera and the actual kitchen use
// the same colors, portions, serving dishes and garnishes. Local origin is
// the base of the plate; a single place setting is about 1.4 units across.
const veg239=['#729739','#c84427','#ecaf44','#89bd60','#de7126','#f7d8a7'];
function fruit239(x,y,z,r,c){
 oval(x,y,z,r,r*.93,r,c,7);
 link([x,y+.78*r,z],[x+.13*r,y+1.22*r,z],.073*r,'#72422b');
 link([x,y+r,z],[x-.65*r,y+r*1.22,z],.3*r,'#85ac42',.02*r,4)
}
function salmon239(x,y,z,r=1){
 tapered(x,y,z,.72*r,.19*r,.38*r,.61*r,.3*r,'#e07e55');
 for(let j=-2;j<=2;j++)link([x+(.106*j-.047)*r,y+.192*r,z-.137*r],[x+(.106*j+.041)*r,y+.192*r,z+.14*r],.014*r,'#ffd59b',.012*r,4)
}
function ware239(tall=false,col='#f9efd5'){
 const h=tall?.4:.104;
 cylinder(0,0,0,.393,.06,col,16);cylinder(0,.05,0,.426,h,col,16,.768);
 ring(0,.055+h,0,.754,.036,tall?'#94dfd0':'#387679',16,.01);
 return h+.055
}
function scatter239(x,y,z,n,r,size,colors,seed=1){
 const pick=rng(7356+seed);
 for(let j=0;j<n;j++){
  const a=j*2.39996+seed,t=r*Math.sqrt((j+.4)/n),u=x+cos(a)*t,b=z+sin(a)*t,s=size*pick(.64,1.04);
  const c=colors[j%colors.length];
  if(j%3===1)oval(u,y+s*.32,b,s*.83,s*.84,s*.83,c,5);
  else tapered(u,y-.01,b,s*1.17,s*pick(.6,1.44),s,s*1.34,s*.74,c,0,s*.15,-.029)
 }
}
function bowl239(i,pan=false){
 const h=ware239(true,pan?'#292f3b':i===0?'#a54535':'#246775');
 const soup=i===0,fruit=i===2;
 cylinder(0,h-.041,0,.682,.048,soup?'#ffd184':fruit?'#fbf1cd':'#efdfa9',16,.693);
 if(soup){scatter239(0,h+.01,0,16,.56,.106,['#e9f5bf','#e2904c','#fff3d5','#e3c381']);scatter239(.03,h+.09,0,7,.15,.048,['#7aa637','#437549']);return}
 if(fruit){scatter239(-.153,h+.01,-.118,25,.35,.09,['#ce382e','#404484','#e97964']);scatter239(.26,h+.017,.269,23,.245,.044,['#b78947','#edbf71']);fruit239(.28,h+.12,-.187,.15,'#ef5246');return}
 scatter239(0,h,0,40,.618,.087,i===8?['#fdd48d','#daa251','#76a633','#fff5bf']:veg239,i+4);
 if(i===8)salmon239(-.094,h+.105,.06,1.19);
 else if(i===5){for(let k=-1;k<=1;k++){const x=k*.196;tapered(x,h+.09,-.13,.16,.143,.53,.133,.5,'#b5683c');flat(x,h+.234,-.123,.11,.39,'#e69b51')}
  for(let j=0;j<4;j++)link([-.32+j*.089,h+.107,.31],[-.44+j*.096,h+.12,.076],.059,'#b7cc48',.05,6)
 }else{disc(0,h+.09,0,.303,.274,'#fff4db',9);oval(.006,h+.103,0,.142,.098,.152,'#ffb019',9)}
}
function plate239(i){
 if([0,1,2,5,8,-1].includes(i))return bowl239(i);
 if(i===7){const y=ware239(false);cylinder(0,y,0,.26,.86,'#eb9566',12,.365);disc(0,y+.869,0,.344,.344,'#ffdea0');scatter239(.01,y+.885,0,16,.248,.029,['#bd7446','#915438']);link([.15,y+.8,-.041],[.31,y+1.23,-.12],.032,'#e97853');return}
 const h=ware239();
 if(i===9){
  box(0,h,0,.94,.118,.75,'#bd6635');box(0,h+.12,0,.86,.09,.824,'#d18565');box(0,h+.21,0,.914,.046,.82,'#ffb624');
  tapered(.017,h+.253,-.02,1,.173,.776,.9,.726,'#d99342');
  for(let j=-2;j<=2;j++)link([j*.154-.064,h+.427,-.297],[j*.154+.049,h+.427,.3],.015,'#93532e');return
 }
 if(i===4){for(const z of [-.248,.216]){
  for(const s of [-1,1])link([-.286,h+.087,z+.074*s],[.306,h+.087,z+.074*s],.166,'#ecb957',.166,7);
  for(let j=-3;j<=3;j++)box(j*.11,h+.191,z,.106,.096,.18,veg239[mod(j+4,6)]);
  scatter239(0,h+.264,z,8,.127,.065,['#ffede0','#62973f','#e05d27'])
 }return}
 const sweet=i===6;
 cylinder(0,h,0,.55,.117,'#c87b36',12,.627);disc(0,h+.124,0,.548,.548,sweet?'#ab463e':'#f7cc7d');
 scatter239(.016,h+.127,.012,30,.483,.096,sweet?['#c83d51','#54376b','#e78d39']:veg239);
 if(sweet)for(let j=-2;j<=2;j++){
  const z=j*.171,w=1.11-.12*abs(j);box(0,h+.212,z,w,.038,.05,'#f5c471');box(z,h+.24,0,.054,.027,w,'#f6c577')
 }
}
function hob239(f,pos,q){
 const stove=f.k==='stove',b=q.live,i=b.dish239,progress=q.elapsed/q.total;
 if(!stove&&f.k!=='table'&&f.k!=='counter')return;
 const at=(x,y,z,scale)=>{const a=f.r*PI/2;tr(pos.x+x*cos(a)-z*sin(a),pos.z+x*sin(a)+z*cos(a),a,y,scale)};
 if(stove&&progress<.74){
  at(.223,.976,.227,.255);bowl239(i,true);link([.63,.293,0],[1.37,.44,.15],.082,'#1e2028',.102);
  if(progress>.29)for(let j=0;j<3;j++){
   const u=mod(q.elapsed*1.1+j/3,1);disc(.22*cos(j*3.6),.54+u*.73,.16*sin(7*u+2*j),.026+.046*u,.077,'#f9e8c2',5,.21)
  }
  at(-.26,.977,.202,.25);box(0,0,0,1.4,.06,1.13,'#b88054');scatter239(0,.061,0,9,.418,.17,veg239)
 }else{at(0,stove?.978:.844,.19,.283);plate239(i)}
 tr(pos.x,pos.z,f.r*PI/2)
}