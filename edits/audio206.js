// In the portable release the audio sprites are already in this script.
// Decode in bounded chunks. Some file viewers reject even a fetch(data:).
async function audio206(url){
 if(!url.startsWith('data:')){
  if(standalone206)throw Error('Missing embedded audio');
  const r=await fetch(url);if(!r.ok)throw Error('Audio unavailable');return r.arrayBuffer()
 }
 const data=url.slice(url.indexOf(',')+1),len=data.length*3/4-(data.endsWith('==')?2:data.endsWith('=')?1:0);
 const bytes=new Uint8Array(len);
 for(let i=0,j=0;i<data.length;i+=65536){
  const chunk=atob(data.slice(i,i+65536));for(let k=0;k<chunk.length;k++)bytes[j++]=chunk.charCodeAt(k)
 }
 return bytes.buffer
}
