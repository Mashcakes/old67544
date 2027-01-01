# Only the ordinary game notices wear HUD colours. Phone previews and alarm
# controls belong to the device. Use its native app rule for Auto as well.
edit(286,',#spectator,#alerts283 .preview272{background:var(--fill615)',',#spectator{background:var(--fill615)')
edit(286,'#alerts283 .preview272.droid272{border-radius:12px;background:#192930f7;color:#f2fbff;border-color:#59867e}', '')
edit(1580,"dark=u.pc?fern270(u):d.theme170==='dark'||d.theme170!=='light'&&(!fruit||G.h<6||G.h>=19);",'dark=u.pc?fern270(u):dark681(u);')
before(1580,"""function dark681(u){
 const theme=u.data.theme170;return theme==='dark'||theme!=='light'&&(osOf43(u)!=='fruit'||G.h<6||G.h>=19)
}
function alertStyle681(u){return (osOf43(u)==='fruit'?'fruit272':'droid272')+(dark681(u)?' dark681':'')}""")
# Use the phone's date order for the event, which can be on a later day.
edit(2423,'function day675(u){\n const d=date227(G.day),a=u.data.date238;', 'function day675(u,day=G.day){\n const d=date227(day),a=u.data.date238;')
edit(2423,"if(a==='iso')return iso227(G.day).slice(5);", "if(a==='iso')return iso227(day).slice(5);")
edit(2423,"return short227(G.day)\n}\nfunction where675", "return short227(day)\n}\nfunction where675")
# One phone surface, separate from ordinary receipts. Keep the existing
# timeout, per-contact mute and Focus checks. Replies don't expose the body.
section(1576,'function preview272(t,day,at){',' rail.replaceChildren(el);',"""function preview272(t,day,at){
 const u=handUnit(),place=place232(t.place232),when=day675(u,day)+' · '+deviceTime237(t.minute/60,u);
 preview681('Calendar',t.name,when+(place?' · '+place.n:''),at)
}
function preview681(app,title,detail,at=now()){
 if(watching||!phone361())return;
 const u=handUnit(),el=document.createElement('div'),rail=$('alerts283'),prior=rail.firstElementChild;
 el.className='preview272 '+alertStyle681(u);el.device681=u.data;el.dataset.app=app;
 if(prior?.dataset.app===app&&prior.device681===u.data)el.dataset.more=1+(Number(prior.dataset.more)||0);
 const label=app==='Settings'?'Battery':appTitle151(app),[top,base]=marks151[app];
 el.style.setProperty('--icon681',`linear-gradient(${top},${base})`);
 el.innerHTML=`${logo151(app)}<div><small>${esc(label)}${el.dataset.more?' +'+el.dataset.more:''} <time>${deviceTime237(at,u)}</time></small><strong>${esc(title)}</strong><span>${esc(detail)}</span></div>`;""")
edit(1580,"toast('Message · '+shortName(a),'var(--blue)')", "preview681('Messages',shortName(a),'New message')")
edit(1580,"if(was>12&&a.charge<=12&&!a.focus)toast('Low battery · Check charging options in Battery.');", "if(was>12&&a.charge<=12&&!a.focus&&a===mapUnit160())preview681('Settings','Low battery · '+Math.floor(a.charge)+'%','Charging options in Battery',t+h);")
edit(941,"const el=$('wake292'),r=ringing292();", """const el=$('wake292'),r=ringing292(),shown=$('alerts283').firstElementChild;
 if(shown&&(shown.device681!==mapUnit160()||!phone361()))shown.remove();""")
edit(941,'lastRing292={r,at:r.ring,play:0,count:0};el.hidden=false;', 'lastRing292={r,at:r.ring,play:0,count:0};el.className=alertStyle681(handUnit());el.hidden=false;')
# On foot the space under the bag is free. At the wheel use the tip's
# space instead of pushing the instruments down on top of the pedals.
for condition in ('#alerts283:not(:empty)','#wake292:not([hidden])'):
    edit(286,'.touching #hud:has('+condition+') #quick{', '.touching #hud:has('+condition+'):has(#speed[hidden]) #quick{')
edit(286,'.touching #hud:has(#alerts283:not(:empty)) #speed{padding-block:5px}', '')
edit(286,'.preview272 strong{margin:0}#hud:has(#alerts283:not(:empty)) #mood{display:none}', '.preview272 strong{margin:0}')
edit(286,'</style>',part('alerts681.css')+'\n</style>')
