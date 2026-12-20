// Local slots are not nested copies of exported archives. One raw DEFLATE
// block per snapshot; read plain v1–7 JSON until the next successful save.
const prefix260='PZ1:',encoder260=new TextEncoder(),decoder260=new TextDecoder('utf-8',{fatal:true});
const crcTable260=Uint32Array.from({length:256},(_,n)=>{for(let i=0;i<8;i++)n=(n&1?0xedb88320:0)^(n>>>1);return n});
function crc260(bytes){let c=-1;for(let i=0;i<bytes.length;i++)c=(c>>>8)^crcTable260[(c^bytes[i])&255];return (c^-1)>>>0}
function base260(bytes){
 const a=[];for(let i=0;i<bytes.length;i+=24576)a.push(btoa(String.fromCharCode(...bytes.subarray(i,i+24576))));return a.join('')
}
function inflate260(b,n,crc,method=8){
 if(!Number.isSafeInteger(n)||n<1||n>max181||!b.length)throw Error('Invalid file size.');
 const a=method===0?b:codec260.inflateSync(b,{out:new Uint8Array(n+1)});
 if(a.length!==n||crc260(a)!==crc)throw Error('A file failed its integrity check. Try another copy.');
 return a
}
function openSlot260(value){
 if(!value?.startsWith(prefix260))return value;
 const [version,size,crc,bin,tail]=value.split(':',5);if(version!=='PZ1'||tail!=null||!bin||bin.length>max181||!(+size>0&&+size<=max181))throw Error('Invalid slot');
 const str=atob(bin),bytes=new Uint8Array(str.length);for(let i=0;i<bytes.length;i++)bytes[i]=str.charCodeAt(i);
 return decoder260.decode(inflate260(bytes,+size,+crc))
}
const slotKeys260=k=>k===AUTO||/^oop_slot_v7_[0-3]$/.test(k)||LEGACY.includes(k);
function stored260(k){try{return memory.has(k)||localStorage.getItem(k)!=null}catch{return memory.has(k)}}
// Show the data size (before browser text encoding) without retaining a
// decoded world, or inflating it again for each settings redraw.
function footprint260(k){
 try{
  const v=memory.has(k)?memory.get(k):localStorage.getItem(k);
  if(!v?.startsWith(prefix260))return 'Earlier format · packs on next save';
  const [version,size,crc]=v.slice(0,32).split(':'),n=(v.length-version.length-size.length-crc.length-3)*.75-(v.endsWith('==')?2:v.endsWith('=')?1:0);
  return 'PalmZip · '+size260(n)+' · '+Math.round((1-n/+size)*100)+'% smaller'
 }catch{return ''}
}
function wrapSlot260(raw,bytes,packed){
 if(packed.length*1.34+36>=raw.length)return raw;
 return prefix260+bytes.length+':'+crc260(bytes)+':'+base260(packed)
}
function slotValue260(raw){
 if(raw.length<2048||raw.startsWith(prefix260))return raw;
 try{const b=encoder260.encode(raw);if(b.length<=max181)return wrapSlot260(raw,b,codec260.deflateSync(b,{level:2,mem:4}))}catch{}
 return raw
}
async function autoslot260(raw){
 // Compress the immutable idle snapshot off the main thread where available.
 // The caller checks ownership again after this await, even on fallback.
 try{
  const stream=new CompressionStream('deflate-raw'),bytes=encoder260.encode(raw);if(bytes.length>max181)return raw;
  const block=await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer();
  return wrapSlot260(raw,bytes,new Uint8Array(block))
 }catch{return slotValue260(raw)}
}