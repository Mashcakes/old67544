// Taking the rubbish out is something the player does. "Sort & take out"
// was a four-second animation after which every bag was in its cart. Now a
// bag is picked up at home, carried in the hand through the door and down
// the path, and put in the cart with the matching lid. One bag holds up to
// four units. A bag is not counted out of the house until it is in a cart,
// so a save made while carrying one loses nothing.
let carry498=null;
const bags498={trash:['trash bag','#2f3439','#1f2327'],blue:['recycling bag','#69b4e4','#3f86bd'],food:['food-scrap caddy','#5fa873','#3f7f55']};
function take498(key){
 const w=trash373();if(carry498||p.ride||p.q.length||!residing246(p.lot)&&!atDoor214())return toast('Pick the bags up at home.');
 const n=Math.min(4,w.inside[key]||0);if(!n)return;
 carry498={key,n,home:homeId(),who:p};closeAll();hudTimer=0;Sound.play('action');
 toast('Carrying '+n+(n>1?' units':' unit')+' · '+bags498[key][0]+' · take it to the '+streams373.find(s=>s[0]===key)[1].toLowerCase()+' cart at the kerb')
}
function cart498(key){
 const v=spot373();if(!v)return null;
 // Same frame the carts are drawn in: a row along x, turned round when the house faces the other way.
 const i=streams373.findIndex(s=>s[0]===key),s=v.face<0?-1:1;return {x:v.x+s*(i-1)*.75,z:v.z}
}
function nearCart498(){
 if(!carry498||p.lot||p.ride||!spot373()||dist(spot373(),p)>4)return null;
 const mine=cart498(carry498.key),all=streams373.map(s=>({key:s[0],title:s[1],d:dist(p,cart498(s[0]))})).sort((a,b)=>a.d-b.d)[0];
 return all.d<1.2?{...all,right:all.key===carry498.key,d:dist(p,mine)}:null
}
function drop498(){
 const c=carry498,near=nearCart498();if(!c||!near)return;
 if(!near.right)return toast('That is the '+near.title.toLowerCase()+' cart. This is a '+bags498[c.key][0]+'.','var(--gold)');
 const w=trash373(),cap=streams373.find(s=>s[0]===c.key)[2],n=Math.min(c.n,w.inside[c.key],cap-w.out[c.key]);
 if(n<=0){toast(w.out[c.key]>=cap?'That cart is full. Wait for collection or book an extra pickup.':'Nothing left to put out.');if(w.out[c.key]<cap)carry498=null;return}
 w.inside[c.key]-=n;w.out[c.key]+=n;carry498=null;
 G.room.clean=cl(G.room.clean+Math.min(3,n),0,100);skill('cleaning',.018*n);changeNeed({hygiene:-1});advance(1/60);
 Sound.play('move');saveTimer=39;hudTimer=0;
 const left=w.inside[c.key];toast(n+(n>1?' units':' unit')+' in the '+near.title.toLowerCase()+' cart'+(left?' · '+left+' more inside':''),'var(--green)')
}
function putBack498(){if(carry498){carry498=null;hudTimer=0;toast('Bag put back.')}}
function carryTick498(){
 const c=carry498;if(!c)return;
 if(c.who!==p||c.home!==homeId()||p.ride||G.heat||!p.lot&&dist(p,homeLot())>130||p.lot&&!residing246(p.lot)){carry498=null;hudTimer=0;toast('You left the bag at home.')}
}
function prompts498(){
 if(!carry498)return null;
 const near=nearCart498(),rest=prompts0498().filter(x=>x[0]!=='e');
 return near?[['e',near.right?'Put it in the '+near.title.toLowerCase()+' cart':near.title+' cart · wrong lid',drop498],...rest]:p.lot&&residing246(p.lot)?[['e','Put the bag back',putBack498],...rest]:null
}
function bag498(x,z,a,y){
 const c=carry498;if(!c)return;const [,body,tie]=bags498[c.key],full=.6+.1*c.n;
 tr(x,z,a,y);
 if(c.key==='food'){box(.34,.5,-.02,.2,.24,.2,body);box(.34,.745,-.02,.22,.03,.22,tie);box(.34,.8,-.02,.03,.1,.16,tie)}
 else{oval(.34,.55-.04*full,-.02,.2*full,.27*full,.19*full,body,7);box(.34,.55+.2*full,-.02,.06,.09,.06,tie)}
 tr()
}
