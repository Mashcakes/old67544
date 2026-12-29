// 659 · Treating an injury takes something to treat it with. A bandage is an
// item in your pocket or bag, goes on one place, and lasts a day. An open
// injury without one heals slowly. Pain relief is a packet, not a cure.
const worst659=()=>{const b=recordOf(p)?.body120;if(!b)return -1;const l=b.parts.map((v,i)=>[v,i]).filter(([v])=>!v.loss&&v.pain>4&&!(v.dress>now())).sort((a,b)=>b[0].pain-a[0].pain);return l.length?l[0][1]:-1};
function wrap659(i){const v=recordOf(p)?.body120?.parts[i];if(!v)return false;v.dress=now()+24;v.pain=Math.max(0,v.pain-3);p.hp=cl(p.hp+5,0,100);hudTimer=0;saveTimer=39;return true}
// Used from the inventory. Returns false when it would be wasted.
function treat659(k){
 if(careOf(p)?.stay)return toast('The ward team is looking after this.'),false;
 if(k==='pills'){
  const key='pills659_'+p.id;if(G.cool[key]>now())return toast('Wait until the last dose wears off · '+dayStamp(G.cool[key])),false;
  G.cool[key]=now()+6;changeNeed({comfort:6});toast('Pain relief · works for about 6 hours');return true
 }
 const first=worst659();
 if(k==='bandage'){if(first<0)return toast('Nothing needs a bandage.'),false;wrap659(first);toast(areas120[first]+' bandaged · change it within a day');return true}
 if(first<0&&p.hp>=95&&p.bio.injury<1)return toast('You don’t need first aid.'),false;
 if(first>=0)wrap659(first);const next=worst659();if(next>=0)wrap659(next);
 p.bio.injury=Math.max(0,p.bio.injury-2);p.hp=cl(p.hp+15,0,100);toast('First aid done'+(first>=0?' · '+areas120[first].toLowerCase()+(next>=0?' and '+areas120[next].toLowerCase():''):''));return true
}
const eased659=a=>G.cool['pills659_'+a?.id]>now()?.5:1;
// How fast one place heals. Residents you do not play look after themselves
// once they are in care.
function mend659(a,v,r){
 if(a!==p){if(r.care&&v.pain>4&&!(v.dress>now()))v.dress=now()+24;return 1}
 if(v.pain<=12||v.loss)return 1;if(r.care?.stay){v.dress=now()+24;return 1}
 return v.dress>now()?1.5:.6
}
function row659(i,v){
 if(v.loss||v.pain<=4)return '';const on=v.dress>now(),n=G.inv.bandage||0;
 return `<p>${on?'Bandaged. Change it by '+dayStamp(v.dress)+'.':'Not bandaged. It will heal slowly.'}</p>`+(on?'':btn(n?'Use a bandage · '+n+' left':'No bandage on you',()=>{if(!(G.inv.bandage>0))return;G.inv.bandage--;useHands('firstAid',2);wrap659(i);redraw(true)},'small',!n,'heart'))+(n||on?'':btn('Buy at a pharmacy',()=>openMap('clinic'),'small',false,'pin'))
}
function supply659(){
 giveItem('bandage',3);giveItem('pills',1);
 line421(p.id,'Mercy General','Your take-home bandages and pain relief are with your things. Change the dressing once a day.')
}
