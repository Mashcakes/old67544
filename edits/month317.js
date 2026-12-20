 const fruit=paper317()||osOf43(u)==='fruit';
 const heading=`<strong>${months227[m]} <em>${y}</em></strong>`;
 const tools=`<div class="bar227">${heading}${arrow(-1)}${arrow(1)}</div>`;
 const toggle=key305(week?'calendar':'list','Show '+(week?'month':'week'),()=>change('week'));
 const nav=bar317(u,'Calendar',toggle+key305('search','Search calendar',()=>show('find317',{day:n}))+key305('gear','Calendar settings',()=>show('dateSettings227',{day:n})));
 const night=n===today?nightLedger():null;
 const bill=night?.costs?`<button class="night-link" ${action(()=>show('bank'))}>${ic('money',18)}<span><b>Tonight’s bills · ${money(night.costs)}</b><small>${night.net>=0?money(night.net)+' projected cash':money(-night.net)+' short'} after automatic payments</small></span>${ic('right',16)}</button>`:'';
 const dayLabel=(n===today?'Today':n===today+1?'Tomorrow':days[mod(n-1,7)])+', '+short227(n);
 const actionBar=n<today?'':`<div class="add317">${btn('Add event',()=>show('entry227',{day:n}),'',false,'plus')}${quick306(n)}</div>`;
 const targets=slots(n),empty=device?.data.hide317&&agenda227(n).length?'Events hidden by your calendar filters.':n<today?'No saved entries.':'No events scheduled.';
 const list=targets.map(t=>calendarRow(t,n)).join('')||`<p class="none317">${empty}</p>`;
 const later=n>today+7?'<p class="note317">The city schedule appears one week ahead.</p>':'';
 const dates=`<section class="month227">${tools}<div class="dates227">${grid}</div></section>`;
 const events=`<div class="agenda317"><div class="date317"><h2>${dayLabel}</h2><small>${targets.length} ${targets.length===1?'entry':'entries'}</small></div>${actionBar}${list}${later}${bill}${holidayLink297(n)}${G.flags.aging?`<small class="birth317">${ic('star',13)}Next birthday · ${short227(nextBirthday227(),true)}</small>`:''}</div>`;
 const filters=device?command317('Calendars','list',()=>show('sources317',{day:n}),u.data.hide317?'active317':''):command317('Settings','gear',()=>show('dateSettings227',{day:n}));
 const foot=command317('Today','calendar',()=>jump(today),'today317')+filters+command317('Planner','check',()=>openPlanning272(n))+command317('Pass time','clock',()=>show('wait'));
 return shell317(u,'cal317',nav+`<div class="scroll305 spread317 ${fruit?'':'arc317'}">${dates}${events}</div><footer class="dock317">${foot}</footer>`)
}
