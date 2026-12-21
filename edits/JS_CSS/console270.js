// This is a command palette over existing game actions, not a system shell.
// Only installed app keys, the city directory, and the active resident's
// Jotpad are addressable. History belongs to the open window, not the save.
const heavy270=k=>['artroom','soundcut','racing','Plumbline'].includes(k);
const cost270=k=>({shell270:64,monitor270:72,files:155,system:148,net:505,loop:320,cloud:184,tv:780,fm:211,store:392,calendar:128,jotpad:148,shop214:350,artroom:2480,soundcut:1920,racing:2770,Plumbline:1150,Tally:72,Satchel:190,Playbay:380,contracts:695}[k]||355);
function memory270(u,o){
 const total=fit269(u,u.data).mem*1000,system=fern270(u)?1110:osOf43(u)==='fruit'?2020:u.model.line==='Chroma OS'?1350:1960;
 const processes=Object.keys(o.windows83),used=processes.reduce((v,k)=>v+cost270(k),system);
 return {system,used,total,free:Math.max(0,total-used),processes}
}
V.monitor270=()=>{
 const u=handUnit(true),o=workspace83().arg,m=memory270(u,o),apps=desktopApps83(u),rate=fit269(u,u.data);
 const stat=(name,detail,n)=>`<div class="stat270"><small>${name}</small><b>${detail}</b>${meter(cl(n,0,100),n>89?'#ef986c':'#60c7b4')}</div>`;
 const used=m.used/1000,storage=u.used+held235(u),top=stat('Memory',used.toFixed(2)+' / '+rate.mem+' GB',100*m.used/m.total)+stat('Disk & reserved',size230(storage)+' / '+u.space+' GB',100*storage/u.space);
 const end=k=>confirmBox('Close '+apps[k][1]+'?', 'Unsaved edits in this window will be discarded. Installed programs, completed saves and your download queue will not change.',()=>{forget270(o,k);back()},'End task');
 const lines=m.processes.filter(k=>own(apps,k)).sort((a,b)=>cost270(b)-cost270(a)).map(k=>{
  const [symbol,name,tint]=apps[k],active=k===o.fore83;
  const where=active?'Active':(fern270(u)?'Desk '+(1+o.windows83[k].space270)+' · ':'')+'Suspended';
  return `<div class="proc270"><button title="Switch to ${name}" ${active?'disabled':''} ${action(()=>openApp83(o,k))}><i style="background:${tint}">${ic(symbol,18)}</i><span>${name}<small>${where}</small></span></button><b>${cost270(k)} MB</b><button title="End task" aria-label="End ${name}" ${active?'disabled':''} ${action(()=>end(k))}>${ic('close',16)}</button></div>`
 }).join('');
 const sys=timeFact('System & services',size230(m.system/1000)),machine=specLine269(u)+' · '+net269(u);
 const status=`<div class="pulseHead270"><div>${ic('pulse270',25)}<strong>${u.model.n}</strong></div><small>${machine}</small></div><div class="stats270">${top}</div>`;
 const pending=pending235(u).length?manage235(u):'';
 return panel(monitorName270(u),u.model.line,status+pending+`<h3>Windows · ${m.processes.length}</h3>`+lines+sys+'<p>Memory estimates include suspended windows. Close a task to free its memory before opening a large project.</p>',btn('Hardware',()=>openRig269(u),'grow',false,'tool')+btn('Files',()=>openApp83(o,'files'),'grow',false,'folder'),'monitor270','pulse270')
};
const prompt270=()=>foldText(shortName(p)).replace(/[^a-z0-9]/g,'').slice(0,14)||'player';
const help270=`sys                 system, RAM and storage
net                 power and connection
date                city date and time
apps                installed applications
open NAME           launch an app or city site
pkg find WORD       search the Seed Depot
pkg add NAME        queue a package
ls                  list Jotpad notes
read NUMBER         open a note
jot TEXT            draft a note
desk 1 / desk 2     change workspace
clear / exit        clear history or close`;
function runShell270(o,command){
 const line=command.trim().slice(0,100),[first,...rest]=line.split(/\s+/);if(!line)return;
 const cmd=first.toLowerCase(),arg=rest.join(' '),u=handUnit(true),root=workspace83()?.arg;
 if(!root||!fern270(u)||root.fore83!=='shell270')return;
 const apps=desktopApps83(u),a=Object.keys(apps),cards=G.paper228.cards,t=o.log270??=[];
 o.line270='';o.cursor270=null;const field=$('cmd270');if(field)field.value='';
 if(cmd==='clear'){o.log270=[];return redraw()}
 const match=(key,name,q)=>key.toLowerCase()===q.toLowerCase()||foldText(name)===foldText(q);
 const entry={cmd:line,out:''};t.push(entry);if(t.length>28)t.shift();
 const echo=s=>{entry.out=String(s).slice(0,3500);redraw()};
 if(cmd==='help')return echo(help270);
 if(cmd==='date')return echo(dateLabel237(G.day,u,true)+' · '+time170(u));
 if(cmd==='sys'){
  const m=memory270(u,root);return echo(u.model.line+' / '+u.model.n+'\n'+specLine269(u)+'\n'+m.used+' MB in use · '+m.free+' MB available\n'+size230(available235(u))+' disk free · '+pending235(u).length+' queued')
 }
 if(cmd==='net')return echo(net269(u)+' · '+(socket269()?'AC power':Math.floor(u.data.cell269)+'% battery')+'\n'+(net269(u)==='Offline'?'Open Settings to share a 5G+ hotspot.':'PalmeraNet is available.'));
 if(cmd==='apps')return echo(a.map(k=>apps[k][1]).join(' · '));
 if(cmd==='ls')return echo(cards.map(c=>String(c.id).padStart(3,'0')+'  '+label228(c)+'  ['+paperPlace228(c)+']').join('\n')||'No household notes.');
 if(cmd==='read'){
  const c=/^\d+$/.test(arg)&&jot228(+arg);if(!c)return echo('Note not found. Use ls to see note numbers.');
  entry.out=label228(c);return show('jotView228',{id:c.id,pc:true})
 }
 if(cmd==='jot'){
  if(!arg)return echo('Type jot followed by the text of your note.');
  if(cards.length>=60)return echo('Jotpad is full.');entry.out='Jotpad editor';return editor228(null,0,{body:arg,color:1})
 }
 if(cmd==='open'){
  const key=a.find(k=>match(k,apps[k][1],arg));
  if(key){if(key==='shell270')return echo('Terminal is already active.');entry.out=apps[key][1];return openApp83(root,key)}
  const site=resolve266(arg);if(!site)return echo('No matching local app or site. Use apps or open palmera.hub.');
  entry.out=address266(site.site,site.section);return follow266(token266(site),true)
 }
 if(cmd==='pkg'){
  const query=rest.slice(1).join(' '),mode=rest[0]?.toLowerCase(),keys=Object.keys(pcTitles);
  if(mode==='find')return echo(keys.filter(k=>foldText(k+' '+pcTitles[k][1]+' '+pcTitles[k][3]).includes(foldText(query))).map(k=>k+' · '+pcTitles[k][1]+' · '+size230(appMB230(true,k))+(u.data.apps.includes(k)?' · installed':pending235(u).includes(k)?' · queued':'')).join('\n')||'No matching package.');
  if(mode!=='add')return echo('Use pkg find or pkg add NAME.');
  const k=keys.find(k=>match(k,pcTitles[k][1],query));if(!k)return echo('Not in Seed Depot. Try pkg find.');
  if(u.data.apps.includes(k)||pending235(u).includes(k))return echo(k+' is already installed or queued.');
  if(!enqueue235(u,[k]).count)return echo('Not enough free disk space.');
  return echo(pcTitles[k][1]+' · '+size230(appMB230(true,k))+' reserved. '+(net269(u)==='Offline'?'Waiting for a connection.':'Follow the transfer in Software.'))
 }
 if(cmd==='desk'&&['1','2'].includes(arg)){entry.out='Desktop '+arg;if(+arg===1+root.space270)return redraw();return space270(root,+arg-1)}
 if(cmd==='exit'){suspend83(root,true);return redraw()}
 echo('Unknown command. Use help to see local commands.')
}
V.console270=o=>{
 const u=handUnit(true),name=prompt270()+'@'+u.id,ps=`<b>${name}</b><i> ~ $ </i>`;
 const rows=(o.log270||[]).map(t=>`<div>${ps}${esc(t.cmd)}</div><pre>${esc(t.out)}</pre>`).join('');
 const hints=['help','sys','ls','pkg find','open palmera.hub'].map(s=>`<button ${action(()=>runShell270(o,s))}>${s}</button>`).join('');
 return panel('Terminal','',`<div class="shellTitle270">${ic('frond270',24)}<strong>Fernix Coast</strong><small>Session · ${time170(u)}</small></div><p>Type <b>help</b> for local game commands. ↑ and ↓ recall history.</p><div aria-live="polite">${rows}</div><label>${ps}<input id="cmd270" value="${esc(o.line270||'')}" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="100" aria-label="Fernix command"><button aria-label="Run command" ${action(()=>runShell270(o,$('cmd270').value))}>${ic('right',19)}</button></label>`,hints,'console270','cli270')
};
function bindShell270(o){
 const el=$('cmd270');if(!el)return;
 el.oninput=()=>{o.line270=el.value;o.cursor270=null};
 el.onkeydown=e=>{
  if(!['Enter','ArrowUp','ArrowDown'].includes(e.key))return;
  e.preventDefault();e.stopPropagation();if(e.key==='Enter')return runShell270(o,el.value);
  const log=o.log270||[];o.cursor270=cl((o.cursor270??log.length)+(e.key==='ArrowUp'?-1:1),0,log.length);
  el.value=log[o.cursor270]?.cmd||o.line270||'';el.setSelectionRange(el.value.length,el.value.length)
 };
 if(!matchMedia('(pointer:coarse)').matches)el.focus({preventScroll:true})
}