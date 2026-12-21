// Project download in the debug menu. The hosted game fetches a zip that the build wrote beside
// it (scripts/project-zip.mjs) and checks its size and SHA-256 before saving it. The offline copy
// of the game does not carry the project: it would add over 20 MB to every copy.
const project343={info:null,state:'',note:''};
const projectFile343=name=>'/'+name;
const mb343=n=>n<1048576?Math.max(1,Math.round(n/1024))+' KB':(n/1048576).toFixed(1)+' MB';
const projectOpen343=()=>['debug','project343'].includes(current()?.id);
async function projectInfo343(){
 if(standalone206||project343.info||project343.state)return;
 project343.state='asking';
 try{
  const reply=await fetch(projectFile343('out-on-parole-project.json'),{cache:'no-cache'}),d=reply.ok?await reply.json():null;
  if(!d||!Array.isArray(d.packs)||!d.packs.length||d.packs.some(k=>typeof k.sha256!=='string'||!(k.bytes>0)||!/^out-on-parole-project[\w-]*\.zip$/.test(k.file)))throw Error('No archive');
  project343.info=d;project343.state=''
 }catch{project343.state='missing'}
 if(projectOpen343())redraw(true)
}
async function projectDownload343(id){
 const d=project343.info?.packs.find(k=>k.id===id);if(!d||project343.state==='loading')return;
 project343.state='loading';project343.note='Downloading '+mb343(d.bytes)+'…';if(projectOpen343())redraw(true);
 try{
  const reply=await fetch(projectFile343(d.file),{cache:'no-cache'});if(!reply.ok)throw Error('Unavailable');
  const data=new Uint8Array(await reply.arrayBuffer());
  // Never save a page shell or a cut-off reply as if it were the archive.
  if(data.length!==d.bytes||data[0]!==80||data[1]!==75)throw Error('Incomplete');
  let checked=false;
  if(window.crypto?.subtle){
   const sum=[...new Uint8Array(await crypto.subtle.digest('SHA-256',data))].map(b=>b.toString(16).padStart(2,'0')).join('');
   if(sum!==d.sha256)throw Error('Changed');checked=true
  }
  const link=document.createElement('a'),url=URL.createObjectURL(new Blob([data],{type:'application/zip'}));
  link.download=d.name;link.href=url;document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
  project343.note='Saved '+d.name+' · '+mb343(d.bytes)+(checked?' · checksum matches':' · size matches');project343.state=''
 }catch{project343.note='Could not save the complete project. Try the download again.';project343.state=''}
 if(projectOpen343())redraw(true)
}
function projectView343(){
 const game=btn('Download game · one HTML file',()=>downloadGame({preventDefault(){},currentTarget:document.createElement('a')}),'',false,'download');
 if(standalone206)return `<div class="box"><h3>Project files</h3><p>This offline copy is the game on its own. The project files it was built from are downloaded from the hosted game, in this same menu. They are left out of this file because they would add over 20 MB to every copy.</p><div class="actions">${game}</div></div>`;
 projectInfo343();
 const d=project343.info;
 if(!d)return `<div class="box"><h3>Project files</h3><p>${project343.state==='missing'?'No project archive was published with this copy of the game.':'Looking for the project archive…'}</p><div class="actions">${game}</div></div>`;
 const all=d.packs[0],busy=project343.state==='loading';
 return `<div class="box"><h3>Project files</h3><p>The loose-file build environment this game is made from, with the Memory notes, as one compressed zip. Unzip it, run <b>npm install</b> and <b>npm run release</b>, and it rebuilds this game.</p>
<div class="stats">${stat('Build',esc(d.label.replace('Version ','')))}${stat('Files',all.files.toLocaleString('en'))}${stat('Unpacked',mb343(all.unpacked))}${stat('Download',mb343(all.bytes))}</div>
${d.packs.map((k,i)=>`<div class="listrow"><div><b>${esc(k.title[0].toUpperCase()+k.title.slice(1))}</b><br><small>${esc(k.note)} ${k.files.toLocaleString('en')} files.</small></div><div style="flex:0 0 auto">${btn('Download · '+mb343(k.bytes),()=>projectDownload343(k.id),i?'small':'small primary',busy,'download')}</div></div>`).join('')}
<p role="status" aria-live="polite"><small>${esc(project343.note)}</small></p>
${all.groups.map(g=>`<div class="listrow"><div><b>${esc(g.name)}</b><br><small>${esc(g.what)}</small></div><div style="flex:0 0 auto;text-align:right"><small>${g.files.toLocaleString('en')} ${g.files===1?'file':'files'}<br>${mb343(g.bytes)}</small></div></div>`).join('')}
<p><small>Left out to keep it small: ${d.left_out.map(esc).join('; ')}.</small></p>
<div class="actions">${game}</div></div>`
}
V.project343=()=>panel('Project files','Developer download',projectView343(),btn('Back',back,'fill'),'narrow','tool');
