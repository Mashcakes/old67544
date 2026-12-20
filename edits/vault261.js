// A city household has two platform accounts and optionally Nimbus. Read
// metadata without fetching any archive blobs. Each operation closes its DB.
const diskBytes261=new WeakMap(),diskUnits261=d=>Math.ceil((diskBytes261.get(d)||0)/1e6)/1000;
// Distinct households can have exactly the same map seed. Store only the
// volume identifier in a save, never blobs or a directory of past archives.
const diskId261=()=>G.disk261??=Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
const phonePath261=id=>diskId261()+'/phone/'+id;
const path261=(u,s)=>s==='local'?(u.pc?diskId261()+'/computer/'+u.id:phonePath261(u.id)):diskId261()+'/account/'+(s==='cloud'?osOf43(u):'nimbus');
const name261=(u,s)=>s==='local'?u.pc?'This PC':'Device':s==='cloud'?osTitle43(osOf43(u)):'Nimbus';
const usage261=rows=>rows.reduce((n,r)=>n+r.bytes,0);
function capacity261(u,s){
 if(s==='nimbus')return 32000000;
 if(s==='cloud')return osOf43(u)==='fruit'?5000000:15000000;
 const free=Math.round((u.space-u.used+diskUnits261(u.data)-held235(u))*1000);
 return cl(free,0,48)*1000000
}
function drive261(write,task){
 return new Promise((resolve,reject)=>{
  if(!window.indexedDB)return reject(Error('This browser has disabled device storage. Download from Backups instead.'));
  const request=indexedDB.open('palmera.palmzip',1);let blocked=false;
  request.onupgradeneeded=()=>{
   const db=request.result;db.createObjectStore('catalog',{keyPath:'uid'}).createIndex('path','path');db.createObjectStore('archives')
  };
  request.onblocked=()=>{blocked=true;reject(Error('Close other copies of Palmera and try again.'))};
  request.onerror=()=>reject(Error('This browser has disabled device storage. Use Backups to download instead.'));
  request.onsuccess=()=>{
   const db=request.result;if(blocked){db.close();return}
   let result,reason;
   try{
    const tx=db.transaction(['catalog','archives'],write?'readwrite':'readonly');
    tx.oncomplete=()=>resolve(result);
    tx.onabort=()=>reject(Error(reason||'Could not finish the disk operation. Check browser storage.'));
    const stop=m=>{reason=m;tx.abort()};
    task(tx.objectStore('catalog'),tx.objectStore('archives'),v=>{result=v},stop)
   }catch(e){reject(e)}finally{db.close()}
  }
 })
}
const listing261=path=>drive261(false,(cat,files,done)=>{
 const r=cat.index('path').getAll(path);r.onsuccess=()=>done(r.result.sort((a,b)=>b.at-a.at))
});
function file261(row){
 return drive261(false,(cat,files,done,stop)=>{
  const r=files.get(row.uid);r.onsuccess=()=>r.result?.size===row.bytes?done({...row,blob:r.result}):stop('File not found. Refresh the folder.')
 })
}
function writeDisk261(u,s,how,row,label,ready){
 const path=path261(u,s),add=how==='copy';
 return drive261(true,(cat,files,done,stop)=>{
  const q=cat.index('path').getAll(path);
  q.onsuccess=()=>{
   if(!ready())return stop('Transfer canceled.');
   const rows=q.result,record=rows.find(t=>t.uid===row.uid);
   if(!add&&!record)return stop('This file is no longer here.');
   if(how==='delete'){
    cat.delete(record.uid);files.delete(record.uid);return done(rows.filter(t=>t.uid!==record.uid))
   }
   if(add){
    if(rows.length>=24)return stop('There are 24 files here. Remove an old archive first.');
    if(usage261(rows)+row.bytes>capacity261(handUnit(u.pc),s))return stop('Not enough space on '+name261(u,s)+'. Free up '+size260(usage261(rows)+row.bytes-capacity261(handUnit(u.pc),s))+'.')
   }
   let name=label,i=1;const taken=new Set(rows.filter(r=>add||r!==record).map(t=>t.name.toLowerCase()));
   while(taken.has(name.toLowerCase()))name=label.slice(0,-8)+'-'+(++i)+'.palmzip';
   if(add){
    const uid=Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');
    const meta={uid,path,name,count:row.count,raw:row.raw,bytes:row.bytes,at:Date.now(),day:G.day,h:G.h,device:u.model.n};
    cat.add(meta);files.add(row.blob,uid);rows.push(meta)
   }else{record.name=name;cat.put(record)}
   done(rows.sort((a,b)=>b.at-a.at))
  }
 })
}
function wipePhone261(id){
 if(!G.disk261)return;
 const path=phonePath261(id);
 drive261(true,(cat,files)=>{
  const keys=cat.index('path').getAllKeys(path);keys.onsuccess=()=>{for(const k of keys.result){cat.delete(k);files.delete(k)}}
 }).catch(()=>toast('Could not clear this phone’s local storage.'))
}
function mountDrives261(){
 // Mint the account before even the first manual save. A snapshot from
 // before installing PalmZip should still reconnect to this household.
 if(!G.disk261){diskId261();return}
 const units=[];
 for(const pc of [false,true])for(const id of Object.keys(pc?G.modern.desks:G.modern.phones)){
  const u=handUnit(pc,id);units.push([path261(u,'local'),u.data])
 }
 if(!units.length)return;
 drive261(false,(cat,files,done)=>{
  const results=[];
  for(const [path,d] of units){const r=cat.index('path').getAll(path);r.onsuccess=()=>{results.push([d,usage261(r.result)]);done(results)}}
 }).then(results=>{for(const [d,n] of results)diskBytes261.set(d,n)}).catch(()=>{})
}
function limit261(u,s,mobile=false,writing=false){
 if(!playing||handUnit(u.pc).data!==u.data||!u.data.apps.includes('PalmZip'))return 'Open PalmZip on the original device.';
 if(u.pc&&!canOpenPC())return 'Use a working computer desk or a laptop.';
 if(!u.pc&&u.data.charge<2)return 'Charge your phone to at least 2% first.';
 if(s==='local')return '';
 if(s==='nimbus'&&writing&&!planOn('vault'))return 'Subscribe to Nimbus to upload across platforms.';
 if(u.pc&&!workingDesk()&&!plugAtHome()&&!techAt()&&!(planOn('plus')&&handUnit().data.charge>2&&mobile))return 'Connect at home or a tech store. A 5G+ phone can share its connection.';
 if(!u.pc&&!wifi170(u)){
  if(u.data.save)return 'Cloud transfers need Wi-Fi while battery saver is on.';
  if(osOf43(u)==='fruit'&&!mobile)return 'FruitOS waits for Wi-Fi. You can allow cellular data for this session.'
 }
 return ''
}
function link261(u,s){return s==='local'?u.pc?'SSD':'Local':u.pc&&!workingDesk()&&!plugAtHome()&&!techAt()?'Hotspot':link230(u)}
const unzipError261=e=>e?.name==='SecurityError'||e?.name==='InvalidStateError'?'Browser storage is unavailable. Download from Backups instead.':e.message||'Could not open this archive.';
function fetchShelf261(u,o){
 const view=current(),s=o.shelf261||'local';
 if(o.loading261)return;
 o.loading261=true;
 listing261(path261(u,s)).then(rows=>{
  if(o.shelf261!==s)return;
  if(s==='local')diskBytes261.set(u.data,usage261(rows));o.rows261=rows
 }).catch(e=>{if(o.shelf261===s){o.error261=unzipError261(e);o.rows261=[]}}).finally(()=>{
  delete o.loading261;if(current()===view)redraw(true)
 })
}
function abort261(o){if(o.job261){o.job261.stop=true;delete o.job261}o.notice261='Transfer canceled.';redraw()}
async function operation261(u,o,how,row,target){
 if(o.job261)return;
 const extracting=how==='extract',s=o.shelf261,from=s==='local'?target:s,view=current(),transfer=how==='copy',creating=how==='create'||how==='import'||extracting;
 const issue=()=>limit261(u,from,o.mobile261,transfer&&s==='local');
 const job=o.job261={label:how==='delete'?'Deleting':how==='rename'?'Renaming':creating?'Compressing':transfer?s==='local'?'Uploading':'Copying to device':'Verifying',pct:0};
 const ready=()=>!job.stop&&view===current()&&o.job261===job&&!issue();
 const draw=()=>{if(current()===view)redraw(true)};
 delete o.error261;delete o.notice261;draw();
 try{
  if(issue())throw Error(issue());
  let file=row;
  if(how==='import'){
   const parsed=await openFiles260(row);
   file=packed260(parsed.parts,parsed.kind==='all'?'all':'parts',row[0].name.replace(/\.[^.]+$/,''))
  }else if(how==='create')file=packed260(row,'parts',o.name261);
  else if(how!=='delete'&&how!=='rename')file=await file261(row);
  if(!ready())throw Error(issue()||'Transfer canceled.');
  if(['review','download','browse','selection','extract'].includes(how)){
   const r=await openFiles260([file.blob]);if(!ready())throw Error(issue()||'Transfer canceled.');
   if(how==='browse'){
    // Keep a small directory, not decoded worlds, in minimized windows.
    o.members261=r.parts.map(t=>({...t.entry260,label:roleLabel260(t),info:t.role==='session'||t.role==='slot'?summary181(t.data):''}));
    o.omit=new Set();return
   }
   if(how==='selection'||extracting){
    const chosen=r.parts.filter((t,i)=>!o.omit.has(i));
    if(!chosen.length)throw Error('Choose a file to continue.');
    if(extracting)file=packed260(chosen,'parts',file.name.slice(0,-8).slice(0,47)+'-Selection');
    else{
     const review=summarize260(chosen,'parts');
     delete o.job261;draw();show('review181',{...review,zip:true,raw:chosen.reduce((n,t)=>n+t.entry260.raw,0),size:chosen.reduce((n,t)=>n+t.entry260.bytes,0)});return
    }
   }else{
    delete o.job261;draw();
    if(how==='download')download260(file);else show('review181',r);return
   }
  }
  if(transfer||creating){
   if(transfer)await openFiles260([file.blob]);
   const speed=from==='local'?Math.sqrt(u.speed)*2:link261(u,from)==='Hotspot'?1.1:u.pc?3:netSpeed(u);
   const duration=cl(480+file.bytes/(speed*1600)+330/speed,550,7200),at=performance.now();
   while(job.pct<1){
    await new Promise(resolve=>setTimeout(resolve,55));
    if(!ready())throw Error(issue()||'Transfer canceled.');
    job.pct=cl((performance.now()-at)/duration,0,1);
    const bar=$('progress261');if(bar){bar.value=job.pct;bar.nextElementSibling.textContent=Math.floor(job.pct*100)+'%'}
   }
  }
  job.commit=true;draw();
  const label=how==='rename'?safeName260(o.name261)+'.palmzip':file.name;
  const rows=await writeDisk261(u,target,creating?'copy':how,file,label,ready);
  if(target==='local')diskBytes261.set(u.data,usage261(rows));
  if(transfer||creating){
   const power=link261(u,from)==='Hotspot'?handUnit():u;
   if(!power.pc)useCharge(power,(.08+Math.min(.6,file.bytes/3e6))*(transfer?2:1));saveTimer=38
  }
  o.shelf261=target;o.rows261=rows;delete o.focus261;delete o.form261;delete o.items;delete o.omit;delete o.members261;
  o.notice261=how==='delete'?'Archive deleted.':how==='rename'?'Archive renamed.':(transfer?'Copied to ':'Saved to ')+name261(u,target)+' · '+size260(file.bytes)
 }catch(e){if(!job.stop)o.error261=unzipError261(e)}
 finally{if(o.job261===job){delete o.job261;draw()}}
}