const lost744={phone:1,keys:2,gun:4};
const spareWallet744=a=>!(recordOf(a)?.bare662>now())&&cashOn(personKey(a))>0;
const carried744=a=>[...(!knownActor(a)||a.dead?['phone','keys']:[]),...(carries662(a)&&!a.gun662?['gun']:[])].filter(k=>!((recordOf(a)?.lost744||0)&lost744[k]));
function viewBody744(a){
 const key=personKey(a),at='person:'+key;if(!key||minor662(a)||!a.down||householdKey(key))return at;
 const state=things652();if(state.objs.length>1544||state.objs.some(q=>q.at===at))return at;
 // The wallet contains no cash until it actually changes hands. Views of
 // downed people aren't saved. The actual debit and the object both are.
 const add=q=>add652({...q,at,view744:key});
 if(spareWallet744(a))add({t:'wallet',n:a.f.name,cash:0,cards:['ID','Bank card']});
 for(const k of carried744(a))add(k==='gun'?{t:'gun',k:gunOf662(a),found:true}:{t:'junk',k});
 openViews744.add(key);return at
}
const openViews744=new Set();let checkViews744=0;
function expireViews744(){
 if(!openViews744.size||checkViews744>worldTime&&checkViews744-worldTime<1.4)return;
 checkViews744=worldTime+1;
 const inReach=bodies550().map(personKey);
 for(const key of openViews744)if(!inReach.includes(key)){
  for(const q of [...things652().objs])if(q.view744===key)drop652(q);
  openViews744.delete(key)
 }
}
function takeView744(q,m){
 const a=m?.a;if(!a||q.view744!==personKey(a)||!bodies550().includes(a)||q.at!==m.id)return false;
 const r=recordOf(a);if(!r)return false;
 if(q.t==='wallet'){
  if(!spareWallet744(a))return false;
  const key=personKey(a);q.cash=civilSpend(key,Math.min(cashOn(key),knownActor(a)?160:1e6));r.bare662=now()+96
 }else{
  const k=q.t==='gun'?'gun':q.k;if(!carried744(a).includes(k))return false;
  r.lost744=(r.lost744||0)|lost744[k];if(k==='gun')a.gun662=true
 }
 delete q.view744;saveTimer=40;return true
}
function pickable744(a){
 const m=pockets550(a);if(!m||m.home)return [];
 const rows=keys550(m).map(k=>({k,n:m.bin[k],label:ITEMS[k][0],icon:icon550(k),full:!spaceFor(k)}));
 if(spareWallet744(a))rows.unshift({k:'wallet',label:'Wallet',icon:'wallet',full:things652().objs.length>=1550});
 for(const k of carried744(a))if(k!=='gun')rows.push({k,label:k==='keys'?'Loose keys':'Phone',icon:k==='keys'?'key':'phone',full:things652().objs.length>=1550});
 return rows
}
function estimate744(a,k,score=0){
 const weight=k==='wallet'?.099:k==='keys'?.052:k==='phone'?.113:Math.min(.19,liters(k)*.037),load=cl((p.bio.stress-36)*.002,0,.13);
 return cl(lift662(a).v+.049-weight-load+score*.107+(p.headspace?.poise>65?.04:0),.05,.91)
}
function pocketView744(a,o,busy){
 const rows=pickable744(a),name=esc(a.f.name),key=personKey(a),body=rows.map(row=>{
  const odds=estimate744(a,row.k),label=row.full?'No room':odds>.61?'Better odds':odds>.35?'Uncertain':'High risk';
  return tile(row.icon,esc(row.label)+(row.n?' × '+row.n:''),row.k==='wallet'?'Contents hidden':row.k==='keys'||row.k==='phone'?'Personal item':'Take one',()=>attempt744(key,row.k),tag(label,odds>.61?'good':'gold'),busy||row.full)
 }).join('');
 return panel('Pickpocket',name+' · Illegal',`<article class="risk744"><div>${portrait(a)}<div><b>${name}</b><small>${esc(lift662(a).notes.join(' · ')||'Nearby')}</small></div></div><p>Pick one item. Match the rhythm to improve your odds. A slip can alert the owner or a witness.</p></article><div class="stack">${body||'<p>Nothing in reach.</p>'}</div>`,btn('Back',()=>{o.pockets744=false;redraw()})+btn('Walk away',closeAll,'grow'),'narrow','bag')
}
function attempt744(key,k){
 const who=p,a=passer52(key);if(!a)return back();
 const ok=()=>who===p&&quiet52&&streetReady52()&&passer52(key)===a&&!(G.cool['pick52_'+p.id]>now())&&pickable744(a).some(x=>x.k===k&&!x.full);
 if(!ok())return toast('Wait until you’re in reach with room to carry it.');
 const hard=k==='phone'||k==='wallet',sig=signal722(hard?1:0,hash652(key+k)+G.day,Math.min(7,p.skills.body));
 sig.title730='Sleight · '+shortName(a);sig.failed730='Missed the rhythm';sig.arc744=true;
 challenge713('Pickpocket · Illegal',ok,good=>{if(ok())nearAction52(key,false,k,good?1:-2)},sig)
}
function finish744(a,key,k,chance,score){
 const opt=pickable744(a).find(o=>o.k===k),r=citizen(a);if(!opt||opt.full||a.down||a.dead)return toast('Nothing taken.');
 const pass=score>0&&Math.random()<chance;
 let item=null;
 if(pass){
  if(k==='wallet')item=wallet662(a);
  else if(k==='keys'||k==='phone'){
   r.lost744=(r.lost744||0)|lost744[k];item=add652({t:'junk',k,at:me652(live651('pocket:1')?'pocket:1':'pocket:0')})
  }else{
   const m=pockets550(a);if(!(m.bin[k]>0)||!spaceFor(k))return toast('Nothing taken.');
   m.bin[k]--;giveItem(k);item={}
  }
 }
 const taken=!!item;G.cool['pick52_'+p.id]=now()+(taken?1.5:3);r.grace=now()+12;saveTimer=39;hudTimer=0;
 const sight=observeCrime(p,1,{victim:taken?undefined:a,odd594:()=>taken?.23:.8});
 if(!taken||sight.some(s=>s.call)){
  const e=changeHeat(1,taken?'Pickpocketing':'Attempted theft',{victim:taken?undefined:a,statements:sight});
  if(e){e.victimKey=key;if(taken)e.property52={who:key,store:'',name:a.f.name,item:ITEMS[k]?k:'',amount:item.cash||ITEMS[k]?.[1]||12,repaid:false}}
 }
 if(!taken){
  r.stress=cl(r.stress+14,0,100);personalFallout(p,a);caught662(a);G.rep=cl((G.rep||0)-2,-100,100);stress(6);return toast('They noticed · Nothing taken.','var(--red)')
 }
 practice51(p,0,.3);toast(opt.label+' · in your inventory','var(--gold)');
 after663.push({at:worldTime+8+Math.random()*14,run:()=>{
  if(!G||recordOf(key)!==r||a.dead)return;
  r.stress=cl(r.stress+7,0,100);if(a.gone||a.down||sceneLot(a)!==p.lot||dist(a,p)>28)return;
  a.react='talk';a.shout='Wait, something’s missing.';a.memory=a.shout;a.reactUntil=worldTime+3
 }})
}
function arc744(o,target,width){
 const x=target*.01*270+45,r=width*1.35;
 return `<div class="arc744" style="--begin:${x-r}deg;--end:${x+r}deg"><span></span><em id="signal700"></em><strong>${o.n+1} / ${beats722(o).length}</strong></div><p>Tap when the pointer crosses the mint arc.</p>`
}
function debug744(quick){
 const a=passer52(),down=bodies550().filter(a=>!minor662(a));
 return group371('Pocket access',a?esc(a.f.name)+' · '+pickable744(a).length+' pocket items':'No adult in reach.',timeFact('Down nearby',down.length)+action371(quick('Reset encounter wait',()=>{delete G.cool['pick52_'+p.id]},'clock'),btn('Practice arc',()=>{const signal=signal722(0,hash652('practice'));signal.arc744=true;signal.title730='Practice';signal.failed730='Try again';challenge713('Free practice',()=>!!p,ok=>{if(ok)toast('Matched the arc.')},signal)},'small',false,'key')))
}
