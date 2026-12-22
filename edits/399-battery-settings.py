# Native battery controls read the same per-device counter as the charger.
# Normalize once, before separating hours from minutes (e.g. 11.999999999).
edit(534,"const clock=h=>String(Math.floor(mod(h,24))).padStart(2,'0')+':'+String(Math.floor(mod(h,1)*60+.00001)).padStart(2,'0');", """const minute399=h=>mod(Math.floor(h*60+.00001),1440);
const clock=h=>{const m=minute399(h);return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};""")
section(2105,'function usClock44(h){','\n',"function usClock44(h){const m=minute399(h),hour=Math.floor(m/60);return (hour%12||12)+':'+String(m%60).padStart(2,'0')+(hour<12?' AM':' PM')}")
after(1580,part('battery399.js'))
edit(286,'</style>',part('battery399.css')+'\n</style>')
section(1580," }else if(data==='Battery'){", " }else if(data==='Notifications'){", """ }else if(data==='Battery'){
  const cell=a.cell397;
  const option=(k,label,i,c)=>{
   const tap=()=>{cell[k]=!cell[k];saveTimer=39;hudTimer=0;redraw(true)};
   return `<button class="row170" role="switch" aria-checked="${cell[k]}" ${action(tap)}>${symbol(i,c)}<span>${label}</span><u></u></button>`
  };
  body=level399(u)+group(row('Charging options','bolt',green,'',()=>open398())+(a.power?row('SnapPack','battery225',teal,packLabel397(a),()=>open398(u.id,true)):''))+phoneCable(u)+graph399(u,o)+
   group(toggle('save',d?'Battery saver':'Low Power Mode','bolt',orange)+toggle('limit225','Limit charging to 80%','bolt',green,()=>{if(!a.limit225&&a.charge>=80)cell.portable=false;set('limit225',!a.limit225)}),'Power settings')+
   notes('Power saving slows downloads. The charge limit pauses charging at 80% without draining a fuller battery.')+
   group(option('bed','Charge while sleeping','moon',violet)+option('autoUSB','Charge from car & desk','desktop',blue),'Automatic charging')+
   notes('Use a bedside outlet at home or in your dorm, a working computer at your desk or a fitted cable in a running car.')+
   group(detail('Battery capacity',cells397[u.id][0]+' Wh')+detail('Maximum input',cells397[u.id][1]+' W')+detail('Wall adapter',a.adapter397?'Boost · 30 W':'Standard · 10 W')+row('Accessories','bag',blue,'',()=>show('mobileExtras')),'Hardware');""")
edit(1580,'Math.round(a.charge)', 'Math.floor(a.charge+.00001)')
edit(1551,'All equipment uses city time.', 'All equipment uses city time. Settings → Battery shows this device’s recorded levels and use. Select a time range to inspect demand, or change the automatic charging switches. Battery history and fitted hardware stay on the phone, not in a cloud restore.')
