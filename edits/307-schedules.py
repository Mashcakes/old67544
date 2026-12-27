# A repeating duty points at the roster, not an independently copied week.
after(941,part('roster307.js'))
edit(941,"'Custom weeks','Every other day'", "'Custom weeks','Every other day','Weekends','Every 2 weeks','Last day of month','Business days','First business day'")
edit(941,'...read306(t),id,name,day','...read306(t),...read307(t),id,name,day')
edit(941,'repeat:int(t.repeat,0,0,7)','repeat:int(t.repeat,0,0,repeat227.length-1)')
edit(941,'if(!t.repeat)return t.day===n;', '''if(t.roster307)return !!source307(t,n);
 if(t.repeat===8)return mod(n-1,7)>4;
 if(t.repeat===9)return mod(n-t.day,14)===0;
 if(t.repeat===10)return date227(n+1).getUTCDate()===1;
 if(t.repeat===11)return business307(n);
 if(t.repeat===12)return first307(n);
 if(!t.repeat)return t.day===n;''')
edit(941,'const phone=handUnit().data,stamp=', 'if(t.roster307)describe307(t,n);\n const phone=handUnit().data,stamp=')
edit(941,'alarm272:!!t.slot272', 'alarm272:!!(t.slot272||t.roster307)')
edit(941,'liveAlert272(v.t,v.at)', 'liveAlert272(v.t,v.at,v.n)')
edit(941,'if(t.task291&&!t.request273&&!t.slot272)', 'if(t.task291&&!t.request273&&!t.slot272&&!t.roster307)')
edit(1573,'filter(({t})=>!here306(t.bell306))', 'filter(({t})=>!here306(t.bell306)||!t.bell306.enabled)')
edit(1573,'${dateLabel237(forDay(at),u)}${t.repeat?', "${dateLabel237(forDay(at),u)}${t.roster307?' · '+duty307[t.roster307]:''}${t.repeat?")
edit(1576,'if(t.slot272||t.request273&&', 'if(t.slot272||t.roster307||t.request273&&')
edit(1576,'function nextDate227(t,from=G.day){', '''function nextDate227(t,from=G.day){
 if(t.roster307)return nextDuty307(t,from);''')
edit(1576,'(t.repeat===6?7*(t.every291||1):7)*', '(t.repeat===6?7*(t.every291||1):[10,12].includes(t.repeat)?36:t.repeat===9?14:7)*')
edit(1576,'const alarmFor272=(t,n)=>G.diary227.events.find(e=>e.slot272&&e.owner===p.id&&e.day===n&&e.slot272===stamp272(t));', '''const once307=(t,n)=>G.diary227.events.find(e=>e.slot272&&e.owner===p.id&&e.day===n&&e.slot272===stamp272(t));
const alarmFor272=(t,n)=>once307(t,n)||G.diary227.events.find(e=>compatible307(e,t)&&n>=e.day&&!e.omit.includes(n));''')
edit(1576,'function liveAlert272(e,at=now()){', '''function liveAlert272(e,at=now(),n=e.day){
 if(e.roster307)return !!source307(e,n);''')
edit(1576,'!liveAlert272(t))continue;', '!liveAlert272(t,now(),date))continue;')
edit(1576,"if(original?.slot272)return alarm272(o,original);", "if(original?.slot272||original?.roster307)return alarm272(o,original);")
edit(1576,'const day=e?.day||o.day,key=e?.slot272||o.slot,slot=source272(e||{day,slot272:key,owner:p.id}),book=G.diary227;', '''const reg=e?.roster307,day=reg?o.day||nextDuty307(e,G.day):e?.day||o.day,key=e?.slot272||o.slot,slot=reg?source307(e,day):source272(e||{day,slot272:key,owner:p.id}),book=G.diary227;''')
edit(1576,"const remove=e&&e.owner===p.id?btn('Turn off',off,'small bad') :'';", "const remove=e&&e.owner===p.id?btn(reg?'Turn off series':'Turn off',off,'small bad')+(reg&&slot?btn('Skip this date',()=>{if(skip232(e,day)){saveTimer=39;back()}},'small'):'') :'';")
edit(1576,'[start,reference-60,reference-30,reference-10,first+14]', '[start,reference-60,reference-30,reference-10,...(day===G.day?[first+14]:[])]')
edit(1576,"const selected=o.minute??=e?.minute??(slot.key.startsWith", "const selected=o.minute??=e?.minute??(slot.key==='parole'&&valid(540)?540:slot.key.startsWith")
edit(1576,'${presets}</div><section class="inputs227">${chime306', '${presets}</div>${scope307(o,e,slot,day)}<section class="inputs227">${chime306')
edit(1576,'<p>One alert for ${esc(shortName(p))} on ${short227(day)}. Messages keeps a copy if your phone is silent. Canceled appointments won’t ring.</p>', '<p>${esc(shortName(p))} · Messages keeps one receipt. Canceled appointments won’t ring.</p>')
section(1576,'  const current=source272({owner:p.id,slot272:key,day});',"  saveTimer=40;back();toast('Reminder set", '''  const current=reg?source307(e,day):source272({owner:p.id,slot272:key,day});
  if(!current||stamp272(current)!==stamp272(slot))return toast('Reopen your schedule.');
  const series=$('scope307')?.value==='all',separate=reg&&!series;
  const exists=separate?null:e||once307(slot,day);
  if(!exists&&book.events.length>=96)return toast('Delete an old event to make room.');
  if(separate&&!skip232(e,day))return;
  const item=exists||{id:++book.serial,clip:0},keep=reg&&series;
  Object.assign(item,{bell306:bellForm306(e,0,slot.label),roster307:series?slot.key:'',slot272:series?'':stamp272(slot),owner:p.id,day:keep?e.day:day,name:slot.label.slice(0,54),minute:m,span:1,lead:0,memo:[label,desc].filter(Boolean).join(' · ').slice(0,240),sent:keep?Math.min(e.sent,day-1):0,repeat:0,omit:keep?e.omit:[],end:0,place232:place?.id||''});
  if(!exists)book.events.push(item);''')
edit(1576,'const fields=`<div class="inputs227"><label>${task?', 'const fields=`<div class="inputs227">${task?types307(o,e,original):\'\'}<label>${task?')
edit(1576,'const entry={...custom,bell306:', "const entry={...custom,type307:$('type307')?.value||'',bell306:")
edit(1576,'if(repeat===6&&!occurs227(entry,next)', 'if(repeat>=8&&!occurs227(entry,next)&&!original)return err(\'No matching date. Extend the series or change Repeat.\');\n  if(repeat===6&&!occurs227(entry,next)')
edit(1576,'   if(el.id===\'alarm306\'&&el.checked', "   if(el.id==='type307')return apply307(el,draft,sync);\n   if(el.id==='alarm306'&&el.checked")
edit(1576,'const text=[listNames291[t.list291],where?.n', "const text=[templates307[t.type307]?.[0]||listNames291[t.list291],where?.n")
edit(1576,'${body||empty}${more}</div>`,btn(\'Back\',back)+btn(\'Planning\'', '${body||empty}${more}${!done?series307():\'\'}</div>`,btn(\'Back\',back)+btn(\'Planning\'')
# City contracts still live in Requests. Their one booking links to Clock too.
edit(1576,'Object.assign(item,{request273:r.key,owner:', 'Object.assign(item,{bell306:bellForm306(entry,alert,r.title),request273:r.key,owner:')
edit(1576,'</select></label></div><p id="warn273"', '</select></label>${chime306(entry||{},o)}</div><p id="warn273"')
edit(1441,"if($('alarm272')&&$('alarm306'))bindChime306(u.arg);", "if(($('alarm272')||$('lead273'))&&$('alarm306'))bindChime306(u.arg);")
edit(1573,"function bindChime306(o){", """function bindChime306(o){
 if($('lead273')){
  $('lead273').oninput=e=>{if(+e.target.value<0){o.ring306=$('alarm306').checked=false;sync306()}};
  $('alarm306').addEventListener('input',()=>{if($('alarm306').checked&&+$('lead273').value<0){$('lead273').value='0';o.lead=0}})
 }""")
edit(286,'</style>',part('roster307.css')+'\n</style>')
