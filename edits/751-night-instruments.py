# Keep each original dial, lamp condition, mode, speed and unit. Let the
# instrument LEDs follow the same city sun as the transparent HUD.
edit(286,'</style>',part('illumination751.css')+'\n</style>')
unique690('function sun703(){\n if(!opt.glass689)return;', 'function sun703(){')
unique690("hud.style.setProperty('--night703',v);", "hud.toggleAttribute('data-lit751',+v>0);hud.style.setProperty('--night703',v);")
unique690('function carPanel644(c){',part('energy751.js')+'\nfunction carPanel644(c){')
unique690("el.hud147=key;el.dataset.skin=skins656", "el.classList.toggle('digital751',digital751(c));el.hud147=key;el.dataset.skin=skins656")
unique690("<span>${footPowered(c)?'Energy':electric(c)?'Battery':'Fuel'}</span>", "${footPowered(c)?'<span>Energy</span>':store751(c)}")
unique690('data-lamp671="${k}">${lamp650(d,col,t)}', 'data-lamp671="${k}" style="color:${col}">${lamp650(d,col,t)}')
unique690('grip726(dash);dash.classList.toggle', "grip726(dash);dash.classList.toggle('digital751',digital751(c));dash.classList.toggle")
unique690('`<small>${G.rideJob?plate62(c):CAR[c.type].n} · ${gearText(c)}</small><div><b>${speed}</b>${speedUnit()}<span>', '`<small><i>${G.rideJob?plate62(c):CAR[c.type].n}</i> · <em class="range751">${gearText(c)}</em></small><div><b>${speed}</b><em class="unit751">${speedUnit()}</em><span>')
unique690("<div>${ic(ev?'bolt':'fuel',13)} ${value}% ${c.cargo?.air?", "<div><em class=\"supply751${c.fuel<15?' low645':''}\">${store751(c)} ${value}%</em> ${c.cargo?.air?")
unique690("group371('Phone readouts',esc(u.model.n)", "debug751(c)+group371('Phone readouts',esc(u.model.n)")
unique690('heads up transparent translucent lighting night neon day sun', 'heads up transparent translucent lighting instruments speedometer fuel gauge battery range warning lights gears night neon day sun')
