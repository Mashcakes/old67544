// Shared native chrome for the simulated communication apps. Desktop apps
// use the existing window manager, rather than putting a phone in a window.
const client305=o=>handUnit(!!(workspace83()||o.pc));
function glyph305(k,size=20){
 const shapes={write:'M15 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V10M11 14l-2 1 1-4L19 2l3 3-9 9zM17 4l3 3',up:'M12 20V4m-7 7 7-7 7 7',send:'m21 3-6 18-4-8-8-4 18-6zM11 13 21 3',pin:'M8 4h8m-7 0-.5 7L5 14v1h14v-1l-3.5-3L15 4m-3 11v6',book:'M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4V4z',image:'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM3 16l5-5 5 5 3-3 5 5M15 8a1.5 1.5 0 1 0 .01 0',swap:'M17 3l4 4-4 4m4-4H7l-3 3M7 21l-4-4 4-4m-4 4h14l3-3',dot:'M5 12h.1m6.9 0h.1m6.9 0h.1',heart:'M12 21C7 17 2 14 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 6-5 9-10 13Z',chat:'M20.8 10.9a8.8 8.8 0 0 1-9.1 8.6 12 12 0 0 1-4.1-1L3 20l1.6-4.4a8 8 0 0 1-1.8-4.8 9 9 0 0 1 18 .1Z',grid:'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z'};
 return own(shapes,k)?`<svg aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${k==='dot'?4:1.85}" stroke-linecap="round" stroke-linejoin="round"><path d="${shapes[k]}"/></svg>`:ic(k,size)
}
function key305(k,label,fn,style='',size=20,more=''){
 return `<button type="button" class="key305 ${style}" title="${esc(label)}" aria-label="${esc(label)}" ${action(fn)} ${more}>${glyph305(k,size)}</button>`
}
function home305(){
 const i=ui.findLastIndex(t=>t.id==='phone');if(i<0)return replace('phone');
 ui.splice(i+1);ui[i].arg={};redraw()
}
function frame305(u,app,content){
 const el=$('panel'),d=u.data,fruit=osOf43(u)==='fruit',dark=u.pc?fern270(u):d.theme170==='dark'||d.theme170!=='light'&&(!fruit||G.h<6||G.h>=19);
 const appearance=(fruit?'fruit305':'droid305')+(dark?' dark305':'');
 el.className=u.pc?'pc305 '+appearance:'phone native305 '+appearance+(fruit?' fruit-os':' clone-os');
 if(!u.pc){el.style.setProperty('--rim',d.shell||u.model.color);el.style.setProperty('--light170',.56+(d.light170??100)*.0044)}
 const core=`<section class="surface305 ${app}" aria-label="${app==='mail305'?'Messages':'Loop'}">${content}</section>`;
 return u.pc?core:mobileStatus()+core+`<button class="home305" aria-label="Home screen" ${action(home305)}><span></span></button>`
}
function power305(u){
 if(!u.pc&&u.data.found121>now())return missing121();
 if(!u.pc&&u.data.charge<1)return panel('Charge required',u.model.n,'<p>The phone is out of power. Your messages and drafts are still on file.</p>',btn('Back',back)+btn('Battery',()=>show('controlCenter'),'primary',false,'bolt'),'narrow','battery225');
 if(u.pc&&!usable300(u))return panel('Computer unavailable',u.model.n,'<p>Return to this computer or use a notebook in your bag.</p>',btn('Back',back)+btn('My devices',()=>show('devices',{pc:true}),'primary'),'narrow','desktop');
 return ''
}
function face305(a,name=a?.f.name||''){
 if(!a){
  const [color,icon]=name==='Calendar'?['#ef665e','calendar']:/apartments|landlord|housing|rent/i.test(name)?['#239c91','home']:/device|cloud|link|nimbus/i.test(name)?['#6777d6','cloud']:/trust|bank|cards/i.test(name)?['#16a079','money']:/Palmera|Services|City|Elena Vance/.test(name)?['#4377be','shield']:['#868fa9','mail'];
  return `<span class="person305" style="--a305:${color}" aria-hidden="true">${ic(icon,22)}</span>`
 }
 const f=a.f,color=(k,fallback)=>isColor(f.pal[k])?f.pal[k]:fallback,hair=color('hair','#402e2b'),skin=color('skin','#b87f61'),top=color('shirt','#396cb0');
 const cut=['M12 22Q8 5 23 5Q38 4 36 24L32 15Q26 20 17 15Z','M11 24Q7 10 20 6Q33 3 37 12L36 23 32 16Q22 20 15 14Z','M12 23Q6 8 18 6Q22 0 30 6Q40 7 36 22L32 17Q27 16 25 12Q22 17 15 18Z'][mod(f.hair,3)];
 const long=[2,4,5,10,12,15].includes(f.hair);
 return `<span class="person305" style="--a305:${top}" aria-hidden="true"><svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="24" fill="#f6ecf4" opacity=".58"/>${long?`<rect x="10" y="6" rx="11" width="28" height="34" fill="${hair}"/>`:''}<ellipse cx="24" cy="49" rx="20" ry="13" fill="${top}"/><rect x="20" y="29" width="8" height="11" rx="4" fill="${skin}"/><path d="M12 23Q9 8 24 8T36 23Q35 35 24 35Q13 35 12 23" fill="${skin}"/>${f.hair?`<path d="${cut}" fill="${hair}"/>`:''}<g fill="#281e23"><circle cx="19.5" cy="22.6" r="1.25"/><circle cx="28.5" cy="22.6" r="1.25"/></g><path d="M21 28q3 3 6 0" fill="none" stroke="#643e38" stroke-linecap="round" stroke-width="1.4"/>${f.frames?'<g stroke="#31354e" fill="none"><circle cx="19" cy="23" r="4"/><circle cx="29" cy="23" r="4"/><path d="M23 22h2"/></g>':''}</svg></span>`
}
