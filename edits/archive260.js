const format260='palmera-palmzip',limit260=48;
const size260=n=>n<1000?n+' B':n<1000000?Math.ceil(n/1000)+' KB':+(n/1000000).toFixed(2)+' MB';
const safeName260=v=>String(v).replace(/[^a-zA-Z0-9_ -]/g,'').trim().replace(/\s+/g,'-').slice(0,58)||'Palmera';
const first260=()=>slots181.slice(1).find(([k])=>!stored260(k))?.[0]||'play';
const slotTitle260=k=>k===AUTO?'Autosave':name181(k);
const roleLabel260=v=>v.role==='slot'?slotTitle260(v.id):v.role==='session'?'Current game':v.role==='score'?'Best score':v.role==='profile'?v.data.name:'Preferences';
const road260=(v,i)=>v.role==='slot'?'saves/'+safeName260(slotTitle260(v.id)):v.role==='session'?'saves/Current':v.role==='profile'?'profiles/'+String(i+1).padStart(2,'0')+'-'+safeName260(v.data.name):v.role==='settings'?'settings/Preferences':'records/Score';
function slotList260(){return allSlots181.flatMap(([id,n])=>{const b=brief242(id);return b?[{id,n,day:b.day,sub:b.name+' · Day '+b.day+' · '+money(b.cash)}]:[]})}
function offer260(kind='all',id=null,one=null){
 const items=[],all=kind==='all',save=kind==='save',live=playing&&G&&!G.over;
 const settings=one?.options||(all?normalize180(opt):current180());
 if(all){for(const [k] of allSlots181)if(brief242(k))items.push({role:'slot',id:k})}
 if(save&&id){
  const x=store.json(id);if(!validSave181(x))throw Error('This slot no longer has a game.');
  if(x.flags)settings.flags=normalize180({flags:{...x.flags,legacySaveCompat:opt.flags.legacySaveCompat}}).flags;
  items.push({role:'slot',id})
 }
 if(all&&live||save&&!id&&live)items.push({role:'session'});
 if(save&&!items.length)throw Error('There is no game to back up.');
 items.push({role:'settings',data:settings});
 for(const data of one?[one]:profiles180())items.push({role:'profile',data});
 if(all)items.push({role:'score',data:{format:'palmera-score',best:int(store.get('oop_best'))}});
 return items
}
function packed260(items,kind='parts',name=''){
 if(!items.length)throw Error('Select at least one part.');
 const files={},index={format:format260,version:1,kind,created:new Date().toISOString(),entries:[]};let raw=0;
 const add=(path,json)=>{
  const bytes=encoder260.encode(json);raw+=bytes.length;
  if(raw>max181)throw Error('This backup exceeds 48 MB. Choose fewer parts.');
  if(files[path])throw Error('Duplicate part.');files[path]=bytes
 };
 for(const v of items){
  const path=road260(v,index.entries.length)+'.identity';
  let json=v.data?JSON.stringify(v.data):v.role==='slot'?store.get(v.id):v.role==='session'&&playing&&!G.over?encode147():null;
  if(!json||v.role==='slot'&&!validSave181(JSON.parse(json)))throw Error('A saved game could not be read. Choose other parts.');
  add(path,json);index.entries.push({path,role:v.role,id:v.id})
 }
 add('Index.identity',JSON.stringify(index));
 const bytes=codec260.zipSync(files,{level:6,mem:5});
 if(bytes.length>max181)throw Error('Choose fewer parts for this archive.');
 const title=safeName260(name||('Palmera-'+(items.length===1?roleLabel260(items[0]):kind==='all'?'Profile':kind==='save'?roleLabel260(items[0]):kind==='settings'?'Settings':'Selection')));
 return {name:title+'.palmzip',count:items.length,raw,bytes:bytes.length,blob:new Blob([bytes],{type:'application/zip'})}
}
function download260(file){
 const a=document.createElement('a'),url=URL.createObjectURL(file.blob);
 try{a.href=url;a.download=file.name;document.body.append(a);a.click()}
 finally{a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
 toast('PalmZip · '+size260(file.bytes)+' of '+size260(file.raw),'var(--green)')
}
function export181(kind,id=null,one=null){
 try{
  const title=one?'Palmera-'+one.name:kind==='save'?'Palmera-'+(id?name181(id)+'-':'')+'Day-'+(id?brief242(id)?.day:G.day):'';
  download260(packed260(offer260(kind,id,one),kind,title))
 }catch(e){toast(e.message||'Unable to make the backup.')}
}
function json260(raw){
 if(!raw||raw.length>max181)throw Error('Choose up to 48 MB of backup files.');
 try{return JSON.parse(raw.replace(/^\uFEFF/,''),(k,v)=>k==='__proto__'||k==='constructor'||k==='prototype'?undefined:v)}catch{throw Error('Not a readable Palmera identity or JSON save.')}
}
// Validate the entire ZIP directory before allocating decoded entries. Never
// extract paths to disk. A size cap also applies to the sum of loose files.
function directory260(bytes,budget){
 const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.length),u=i=>view.getUint16(i,true),n=i=>view.getUint32(i,true);
 const fail=()=>{throw Error('Damaged or unsupported ZIP. Try an intact PalmZip file.')};
 let e=bytes.length-22;
 for(;e>=Math.max(0,bytes.length-65557);e--)if(n(e)===0x06054b50&&e+22+u(e+20)===bytes.length)break;
 if(e<Math.max(0,bytes.length-65557)||n(e+4)||u(e+8)!==u(e+10)||u(e+10)>64||n(e+16)+n(e+12)!==e)fail();
 const rows=[],seen=new Set(),end=n(e+16);let at=end;
 for(let j=0;j<u(e+10);j++){
  if(at+46>e||n(at)!==0x02014b50)fail();
  const flag=u(at+8),method=u(at+10),crc=n(at+16),length=n(at+20),size=n(at+24),names=u(at+28),local=n(at+42);
  if(flag&1)throw Error('Unlock the ZIP before importing it.');
  if(flag&~0x80e||method!==0&&method!==8||names>512||u(at+34)||local+30>end||n(local)!==0x04034b50||u(local+8)!==method||u(local+6)!==flag||u(local+26)!==names)fail();
  const from=local+30+names+u(local+28),path=decoder260.decode(bytes.subarray(at+46,at+46+names)).replaceAll('\\','/');
  if(from+length>end||!path||decoder260.decode(bytes.subarray(local+30,local+30+names)).replaceAll('\\','/')!==path||!(flag&8)&&(n(local+14)!==crc||n(local+18)!==length||n(local+22)!==size))fail();
  at+=46+names+u(at+30)+u(at+32);
  if(/(^|\/)\.\.(\/|$)|^\/|[:\x00-\x1f]/.test(path)||seen.has(path.toLowerCase()))throw Error('Unsafe or duplicate file name.');
  seen.add(path.toLowerCase());
  if((budget.left-=size)<0)throw Error('Unpacked backups must fit in 48 MB.');
  if(path.endsWith('/')||/(^|\/)__MACOSX\/|(^|\/)\.(?:DS_Store|_)/.test(path))continue;
  if(!/\.(?:identity|idenity|json)$/i.test(path))throw Error('Choose a ZIP containing just Palmera saves, settings or profiles.');
  if(!size||!length||method===0&&length!==size||rows.some(r=>r.local<from+length&&local<r.from+r.length))fail();
  rows.push({path,local,from,length,size,crc,method})
 }
 if(at!==e||!rows.length)fail();return rows
}
const identitySettings260=x=>x&&typeof x==='object'&&!Array.isArray(x)&&x.flags&&typeof x.flags==='object'&&!Array.isArray(x.flags)&&Number.isFinite(x.volume);
function readPart260(x,path,meta){
 if(x?.format===format181||x?.portable181){
  const o=parse181(x),list=[];
  if(o.single)list.push({role:'slot',data:o.single});
  if(o.session)list.push({role:'session',data:o.session});
  for(const v of o.list)list.push({role:'slot',...v});
  if(o.settings)list.push({role:'settings',data:o.settings});
  for(const t of o.profiles)list.push({role:'profile',data:t});
  if(o.kind==='all')list.push({role:'score',data:{format:'palmera-score',best:o.best}});
  return list
 }
 if(x?.format===format260)throw Error('Choose the archive or its individual files, not the index alone.');
 let role,id,data=x;
 if(identitySettings260(x)){role='settings';data=normalize180(x)}
 else if(typeof x?.name==='string'&&identitySettings260(x.options)){role='profile';data=readProfiles180([x])[0];if(!data)throw Error('Missing profile name.')}
 else if(x?.format==='palmera-score'&&Number.isFinite(x.best)){role='score';data={format:'palmera-score',best:int(x.best,0,0,1e10)}}
 else if(validSave181(x)){
  const base=path.split('/').at(-1).split('.')[0].toLowerCase();
  role=meta?.role==='session'||!meta&&base==='current'?'session':'slot';
  if(role==='slot'){
   id=meta?meta.id:allSlots181.find(([,name])=>safeName260(name).toLowerCase()===base)?.[0];
   if(id!=null&&!allSlots181.some(([k])=>k===id))throw Error('Invalid save destination.')
  }
 }else throw Error('No Palmera data in '+path.split('/').at(-1).slice(0,60)+'.');
 if(meta&&role!==meta.role)throw Error('A part does not match its index.');
 return [{role,id,data}]
}
function readBytes260(bytes,path,budget){
 if(bytes[0]!==80||bytes[1]!==75){
  if((budget.left-=bytes.length)<0)throw Error('Choose at most 48 MB.');
  const x=json260(decoder260.decode(bytes));
  if(x?.format===format260)return {items:[],indexOnly:x};
  return {kind:x?.format===format181?x.kind:'',items:readPart260(x,path)}
 }
 const rows=directory260(bytes,budget),items=[];
 const decode=r=>json260(decoder260.decode(inflate260(bytes.subarray(r.from,r.from+r.length),r.size,r.crc,r.method)));
 // Desktop compression tools often wrap the extracted tree in one folder.
 // Resolve the index relative to that folder, not the user's filesystem.
 const root=rows.find(r=>/(^|\/)Index\.identity$/.test(r.path)),prefix=root?.path.slice(0,-14)||'';let index;
 if(root){
  index=decode(root);
  if(index?.format!==format260||index.version!==1||!Array.isArray(index.entries)||index.entries.length!==rows.length-1||index.entries.some(v=>typeof v?.path!=='string'||!['session','slot','settings','profile','score'].includes(v.role))||!['save','settings','all','parts'].includes(index.kind))throw Error('Unsupported or incomplete PalmZip index.');
 }
 for(const r of rows){if(r===root)continue;
  const meta=index?.entries.find(v=>prefix+v.path===r.path);
  if(index&&!meta)throw Error('Unexpected file in archive.');
  const parts=readPart260(decode(r),r.path,meta);
  if(meta&&(parts.length!==1||parts[0].role!==meta.role||meta.role==='slot'&&parts[0].id!==meta.id))throw Error('A part does not match its index.');
  if(parts.length===1)parts[0].entry260={path:r.path,raw:r.size,bytes:r.length};
  items.push(...parts)
 }
 return {items,kind:index?.kind,zip:true}
}
function summarize260(parts,kind){
 if(!parts.length||parts.length>limit260)throw Error('Select 1–48 Palmera files, not just the index.');
 const seen=new Set(),list=[],profiles=[];let session=null,settings=null,best=null;
 for(const t of parts){
  const key=t.role+':'+(t.role==='profile'?t.data.name.toLowerCase():t.id||'');
  if((t.role!=='slot'||t.id)&&seen.has(key))throw Error('Duplicate '+roleLabel260(t)+'. Import the files separately.');
  seen.add(key);
  if(t.role==='slot')list.push(t);else if(t.role==='session')session=t.data;else if(t.role==='profile')profiles.push(t.data);else if(t.role==='settings')settings=t.data;else if(t.role==='score')best=t.data.best
 }
 if(profiles.length>20)throw Error('Choose at most 20 profiles.');
 const used=new Set(list.map(s=>s.id));
 for(const r of list)if(!r.id){
  const free=slots181.slice(1).filter(([id])=>!used.has(id));r.id=(free.find(([id])=>!stored260(id))||free[0])?.[0];
  if(!r.id)throw Error('Choose fewer loose files. There are four manual slots.');used.add(r.id)
 }
 const count=list.length+Number(!!session),single=count===1&&kind!=='all'&&best==null;
 const mode=single?'save':count||best!=null?'all':'settings';
 return {kind:mode,list:single?[]:list,session:single?null:session,single:single?session||list[0].data:null,best,settings,profiles,parts,prefs:!single,resume:false,target:first260(),omit:new Set()}
}
async function openFiles260(files){
 const size=files.reduce((sum,f)=>sum+f.size,0),budget={left:max181},items=[];
 if(size>max181||files.length>limit260)throw Error('Choose up to 48 files totaling 48 MB.');
 let kind='',zip=false;
 for(const f of files){
  const r=readBytes260(new Uint8Array(await f.arrayBuffer()),f.name||'PalmZip',budget);
  items.push(...r.items);if(r.kind==='all')kind='all';if(r.zip)zip=true;
  if(items.length>limit260)throw Error('Choose fewer parts.')
 }
 return {...summarize260(items,kind),size,raw:max181-budget.left,zip}
}