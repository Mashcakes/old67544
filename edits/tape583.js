// Coast Threads uses US body measurements, in inches. Standard, unisex
// and shaped patterns use different ease. Extended grades are store cuts.
const straight583=[
 [31.5,35,37.5,41,44,48.5,53.5,58,63,68,73],
 [25.5,29,32,35,38,43,47.5,52.5,57,62,67],
 [31.5,35,37.5,41,44,47,50.5,53.5,58.5,63,68]
],shaped583=[
 [29.5,32.5,35.5,38,41,44.5,48.5,52,56,60,65],
 [23.5,26,29,31.5,34.5,38.5,42.5,46.5,51,56,61],
 [33,35.5,38.5,41,44,47,50,54,58,62,67]
];
const chart583=model=>wardrobe[model]?.[1]==='Female'?shaped583:straight583;
const band583=(list,n)=>{let i=0;while(i<list.length-1&&n>list[i])i++;return i};
const inch583=cm=>Math.round(cm*2/2.54)/2;
function stature583(cm){
 const n=inch583(cm);return Math.floor(n/12)+'′ '+n%12+'″'
}
function height583(f){
 const cm=Math.round(175*f.height),title=v=>stature583(v)+' · '+v+' cm';
 return `<label class="field height583"><span class="between">Height <b class="gold">${title(cm)}</b></span><input type="range" min="148" max="206" step="1" value="${cm}" aria-valuetext="${title(cm)}" ${change((v,el)=>{
  f.height=v/175;el.setAttribute('aria-valuetext',title(v));el.closest('label').querySelector('b').textContent=title(v);
  if($('fit-height'))$('fit-height').textContent=stature583(standingCm(f));fit549(f)
 })}></label>`
}
function label583(model,i){
 const n=chart583(model)===shaped583&&['0','0–2','4–6','8–10','12–14','16–18','20–22'][i];
 return sizes110[i]+(n?' · US '+n:'')
}
function tape583(f,m,body=false){
 const cut=wardrobe[f.look]?.[1],type=cut==='Female'?'Women’s':cut==='Male'?'Men’s':'Unisex';
 const labels=[cut==='Female'?'Bust':'Chest','Waist','Hips','Inseam'];
 const tape=`<div class="tape583">${[m.c,m.w,m.h,m.inseam].map((n,i)=>`<span>${labels[i]}<strong>${n}″</strong></span>`).join('')}</div>`;
 const sizes=`<span>Top <b>${sizes110[m.top]}</b></span><span>Bottom <b>${sizes110[m.lower]}</b></span>`;
 if(body)return `<div class="between"><b>Body measurements</b><small>${type} · ${sizes110[m.fit]}</small></div>${tape}<div class="tags583">${sizes}<span>W${Math.round(m.w)} L${Math.round(m.inseam)}</span></div>`;
 const guide=chart583(f.look),cols=[m.top,band583(guide[1],m.w),band583(guide[2],m.h)];
 const rows=sizes110.map((size,n)=>`<tr${m.fit===n?' class="best583"':''}><th scope="row">${size}</th>${guide.map((row,j)=>`<td${cols[j]===n?' class="limit583"':''}>${row[n]}″</td>`).join('')}</tr>`).join('');
 return `${tape}<details class="guide583"><summary>${type} size guide</summary><div class="tags583">${sizes}<span>W${Math.round(m.w)} L${Math.round(m.inseam)}</span></div><small>Coast Threads · body limits in inches. For a matching set, use the larger of your two sizes.</small><table><thead><tr><th>US</th>${labels.slice(0,3).map(s=>`<th>${s}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table><small>Measure around the fullest part of the ${labels[0].toLowerCase()} and hips, and the natural waist. Inseam runs along the inside leg to the ankle. W and L are estimated waist and length, not a second purchase.</small></details>`
}
