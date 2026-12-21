// Short field records use the same flags as the old guide. Legacy badges
// remain useful even if their visit predated the detailed notebook.
function note259(t){
 let site=t.k?2:Math.floor(t.range258/3);
 if(t.k)for(const i of [3,4])if(dist(park259(i),t)<dist(park259(site),t))site=i;
 const act=t.k===2?t.alert?6:5:t.k?t.alert?4:3:t.alert?2:t.pace>.17?1:0;
 return {site,act,at:now(),sky:G.weather,n:t.k===2?2+Math.floor(6*bay86().fish):1+Number(t.young)*(1+t.k)}
}
const notebook259=()=>[...species127,...parkPins87.map(x=>x[8])];
const counted259=(g,k)=>k<3?!!g.observed127[k]:!!(g.seen&(1<<(k-3)));
const total259=g=>notebook259().filter((_,k)=>counted259(g,k)).length;
// Ranger prompts are about the field marks on the actual park animals.
// Both observations count; the notebook remembers which detail was seen.
const marks259=[
 ['What caught your eye at the edge of the clearing?',['White tail tip','Pointed ears'],['There’s our red fox. See that flash of white as it turns?','It heard us first. Let’s give it some room.']],
 ['Look up through the pines. What stands out?',['Red crown','Pale wingtips'],['I saw that patch of red too. Mark down a woodpecker.','Watch the tips when it banks. That’s our woodpecker.']],
 ['Watch the otter when it comes up. What can you see?',['Dark muzzle','Long tail'],['Just its nose above the water. Good spot.','Look how the tail sweeps from side to side.']],
 ['The bird above the water just turned. What did you notice?',['Blue wings','Long bill'],['A blue flash right over the creek. That’s our kingfisher.','That pointed bill is hard to miss in profile.']],
 ['Check the silhouette over the marsh. What can you make out?',['Trailing legs','Broad wings'],['The feet stick out past the tail. Put down a heron.','I see it too. Long glides between those slow wingbeats.']]
];
function survey259(i){
 const [detail,choice,replies]=marks259[i];
 return {detail,choice,replies}
}
function look259(i){
 const time=worldTime+green87().epoch258,q=subject258(i,park259(i),time*(.57+.067*i)+i*4.1);
 p.a=angle(p,q);camHold=5.9;camYaw=p.a+(camMode===0?.22:0);camPitch=i===1?-.14:i===2?.42:.124
}
function view259(i,t){
 const forest=i<2,night=t.height<0,sun=night?'#cce4ed':G.weather==='Rain'?'#b4cfca':'#fed37e';
 const pines=(v,tone)=>`<path fill="${tone}" d="${v.map(([x,y,s])=>`M${x} ${y}l${-s*.3} ${s*.54}h${s*.12}l${-s*.26} ${s*.42}h${s*.88}l${-s*.26} ${-s*.42}h${s*.12}Z`).join('')}"/>`;
 return `<svg viewBox="0 0 206 134" aria-hidden="true" preserveAspectRatio="xMaxYMax slice"><rect width="206" height="134" fill="${night?'#234460':forest?'#6eb0a5':'#68aab9'}"/><circle cx="144" cy="40" r="21" fill="${sun}"/><path fill="#c8e3d3" opacity=".4" d="M31 41h103l-10-3H99l-8-5H70L62 37H44ZM129 28h72l-9-3h-9l-8-4h-21l-8 5Z"/><path fill="#517d78" d="M0 78l82-45 45 29 38-18 41 23v67H0Z"/><path fill="#2c655d" d="M0 67l64-10 47 20 59-9 36-13v79H0Z"/>${forest?pines([[58,24,68],[102,43,48],[77,54,31],[184,35,52],[156,56,27]],'#194c47'):''}<path fill="${forest?'#548651':'#63aca8'}" d="M0 84h206v50H0Z"/>${forest?'<path fill="#d8bd78" d="M126 84q38 2 13 10l-24 7q-30 10 38 33h33q-80-25-68-31l26-7q24-9-18-12"/>':'<path fill="#b9dfc9" d="M107 88h60l-22 2h-19zm33 8h52l-32 2zm-43 7h65l-17 2z"/><path fill="#1d483e" d="M180 94l-1-34 6 21 3-18 4 26 11-17v34Z"/>'}<path fill="#113c37" d="M0 134V76l44 7 37 12 41 39Zm206 0h-59l26-22 33-16Z"/>${pines([[184,21,97],[207,9,114],[98,63,43]],'#113c37')}<path stroke="#143a3b" stroke-linecap="round" stroke-width="1.7" fill="none" d="m119 19 5 3 5-4m-27 11 6 3 4-4m49 24 6 2 5-4"/></svg>`
}
function reserveCard259(l,i,t,biome){
 const unit=handUnit();
 return `<section class="hero259">${view259(i,t)}<div><small>${esc(biome)} · ${fieldStatus87()}</small><strong>${esc(l.n)}</strong><span>${esc(l.desc)}</span><b>${ic('sun',15)} ${deviceTime237(t.rise,unit)} – ${deviceTime237(t.set,unit)}</b></div></section><button class="entry259" aria-label="Field book" ${action(()=>show('field259',{site:i}))}>${ic('book',19)}<b>Field book</b><span>${total259(green87())} of 8 species</span>${ic('right',15)}</button>`
}
const notes259=['Grazing at the tree line','Walking in the clearing','Alert in the clearing','Paddling near the bank','Retreating from the bank','School near the surface','School scattering'];
function specimen259(k){
 const ink=['#eaac71','#55ba95','#80bad8','#f7884a','#eb7467','#be9165','#6ec3ec','#acced4'][k];
 const eye=(x,y)=>`<circle cx="${x}" cy="${y}" r="1.55" fill="#121f2b"/>`;
 const art=[
  '<path d="M12 41l6-23L6 9l12 1 4 5 5-8-2 11 9 4 5 7-6 3-7-3-1 12Z"/><path fill="#f4d49b" d="m25 29 10-4 4 4-5 3-8-3-3 12h-5Z"/>',
  '<path d="M6 25l14 2 4-2-2-8 4-6h8l4 6-3 10 3 5-9 6H13Z"/><path d="m35 19 9 3-9 2Z" fill="#fbc066"/><path d="M7 25l14 3 6-3 8 1-4 9-8 3H14Z" fill="#c79462"/><path d="m21 29 3-4 11 1-1 3Z" fill="#ece6d1"/>',
  '<path d="m4 14 10 6 9-6 13 2 8 8-7 7-12 3-12-6-9 6 3-11Z"/><path d="m15 25 12 4 14-3-7 6-9 2Z" fill="#caf0e9"/>',
  '<path d="m9 6 13 9 4 1L40 6l-4 16 4 5-15 14-16-14 4-6Z"/><path fill="#ffeed3" d="m9 27 11 2 5 9 5-10 10-1-15 15Z"/>',
  '<path d="M11 42l2-25 5-8 15 1 2 8-8 7 4 17Z" fill="#a6bab8"/><path d="M13 18 8 6l10 4 9-3 6 2 2 6-9-2Z"/><path fill="#142135" d="M33 15 46 18l-15 2-12 5 8 17H11l8-18Z"/>',
  '<path d="M10 42 8 24l5-10 7-3 8 1 9 5 4 10-5 9-1 6Z"/><circle cx="12" cy="18" r="6"/><ellipse cx="30" cy="29" rx="12" ry="7" fill="#f4d7a9"/>',
  '<path d="M8 42l9-21-10-6 16-7 11 2 4 7-12 5 7 14-6 6Z"/><path fill="#fcb55f" d="M21 19 46 16l-17 6 6 11-7 9-5-15Z"/>',
  '<path d="M9 36q0-7 16-6l-5-13 6-7 9 1v6l-8 2 6 12-10 8H8Z"/><path d="M35 12 46 17H32Z" fill="#ffb458"/><path d="m7 13 23-5 4 3-13 1Z" fill="#233844"/>'
 ];
 const [x,y]=[[26,21],[32,16],[35,21],[18,23],[30,15],[26,21],[31,14],[31,13]][k];
 return `<svg class="spec259" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="${ink}" opacity=".14"/><g fill="${ink}">${art[k]}${eye(x,y)}${k===3?eye(30,23)+eye(25,37):k===5?eye(36,21)+eye(32,27):''}</g></svg>`
}
function placeButtons259(i){
 const l=park259(i);
 return `<div class="actions">${btn('Open site',()=>show('place',{id:l.id}),'small grow',false,'sun')}${btn('Map',()=>openMap(l.id),'small grow',false,'pin')}</div>`
}
function sighting259(k,i){
 const g=green87(),name=notebook259()[k],counted=counted259(g,k),rec=counted&&g.notes259[k];
 const at=rec?rec.site:k>=3?k-3:k?i>1?i:3:i<2?i:0;
 const hint=k>=3?'Join the daytime count at '+park259(at).n+'.':k?'Watch the river from a low bank during daylight. Use Observe when the group comes close.':'Walk quietly at Cedar Run or North Laurel. Use Observe when a deer comes into view.';
 const status=rec?stamp232(rec.at):counted?k<3?short227(g.observed127[k]):'Logged':park259(at).n;
 const detail=rec&&(k<3?(notes259[rec.act]||'Observed')+' · '+rec.n+' seen':'Ranger count · '+marks259[at][1][Number(rec.act===8)]);
 const text=rec?`${park259(at).n} · ${rec.sky}<br>${detail}`:hint;
 return `<details class="row259"><summary>${specimen259(k)}<span><b>${name}</b><small>${status}</small></span>${counted?ic('check',17):''}${ic('right',15)}</summary><div><p>${text}</p>${placeButtons259(at)}</div></details>`
}
function garden259(i){
 const g=green87(),r=g.plots259[i],[name,c]=plants259[i],status=status259(i);
 const note=r?'Planted '+short227(r.day)+' · Tended '+short227(r.care):'Help restore ground cover to keep sediment out of the bay.';
 return `<details class="row259"><summary><svg viewBox="0 0 44 44" class="spec259" aria-hidden="true"><circle cx="22" cy="22" r="22" fill="#20423f"/><path fill="#86cba5" d="M21 38V23h2v9q1-9 12-9-2 11-12 11v4Zm-1-2q-10-1-11-11 11 1 11 11"/>${[0,60,120,180,240,300].map(a=>`<ellipse cx="22" cy="10" rx="3.7" ry="6" fill="${c}" transform="rotate(${a} 22 16)"/>`).join('')}<circle cx="22" cy="16" r="4" fill="#7a4c2e"/></svg><span><b>${name}</b><small>${park259(i).n}</small></span>${ic('right',15)}</summary><div><strong>${status}</strong><p>${note}</p>${r?bar('Ground cover',r.vigor*100,'#8cd9ac'):''}${placeButtons259(i)}</div></details>`
}
V.field259=o=>{
 const g=green87(),tab=o.tab||'fauna',plants=tab==='plants',i=o.site;
 const top=tabs({fauna:'Wildlife · '+total259(g)+'/8',plants:'Planting · '+g.plots259.filter(Boolean).length+'/5'},tab,k=>{o.tab=k;redraw()});
 const section=(title,keys,draw)=>`<h3>${title}</h3><div class="records259">${keys.map(k=>draw(k,i)).join('')}</div>`;
 const rows=plants?`<p>Tend one site a day in dry daylight. Check back after rain or a dry spell to see how the plants respond.</p>`+section('Native plants',[i,...[0,1,2,3,4].filter(k=>k!==i)],garden259):section('Your observations',[0,1,2],sighting259)+section('Ranger counts',[3,4,5,6,7],sighting259);
 return panel('Field book','Palmera Parks · '+short227(G.day,true),top+rows,btn('Back',back,'grow')+btn('Bay health',()=>show('bay86',{id:'beach',tab:'health'}),'grow',false,'water'),'narrow journal259','book')
};
