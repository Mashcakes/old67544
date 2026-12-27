function shape549(f,draw){
 // Overlapping distributions. Generate from the existing seeded body draw,
 // not the city RNG, so changing a fit never rerolls a route or a job.
 const wave=()=>draw(-22,22)+draw(-18,18)+draw(-14,14),size=(f.size??50)-50;
 const frame=buildProfiles48[f.body]?.[0]||0,shift=f.gender==='woman'?1:f.gender==='man'?-1:0;
 f.hipSpan=cl(Math.round(50+wave()+shift*6+size*.23+frame*29),0,100);
 f.seat549=cl(Math.round(49+wave()+size*.25+(f.hipSpan-50)*.24),0,100);
 f.rib549=cl(Math.round(50+wave()+((f.shoulders??50)-50)*.34),0,100);
 f.chest110=cl(Math.round((shift>0?3.04:shift<0?.48:1.9)+wave()*.078+size*.025),0,8)
}
function size549(f){const m=dimensions110(f);return `Chest ${m.chest} · waist ${m.waist} · hips ${m.hips} cm · ${sizes110[m.fit]}`}
function fit549(f){if($('size549'))$('size549').textContent=size549(f)}
function sliders549(f,refresh){
 return `<div class="cols keep fit-pair">${range('Seat depth',f.seat549,0,100,1,v=>{f.seat549=+v;fit549(f)})}${range('Rib cage',f.rib549,0,100,1,v=>{f.rib549=+v;fit549(f)})}</div>`+
 select('Bust / chest fullness',f.chest110,chestNames110,v=>{current().arg.shape549=true;f.chest110=+v;refresh()})+
 `<div class="fitting110"><b id="size549">${size549(f)}</b><small>Estimated fit at Coast Threads</small></div>`
}
