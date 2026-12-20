const unit252=h=>'#'+h.key.slice(1)+String(h.unit+1).padStart(2,'0');
function hold252(h){
 const b=trafficBody252(h);
 if(!b||!b.why252||b.speed>.58)return '';
 return b.why252==='Red light'?'Waiting at a signal':b.why252==='Crosswalk'?'Yielding at the crosswalk':'Waiting for traffic'
}
function fleet252(r){
 const list=[];for(let unit=0;unit<r.count;unit++){
  if(link134().out175?.[r.key+':'+unit]>sec134())continue;
  list.push(running252(onLine134(r,unit,sec134())))
 }return list
}
function markers252(r){
 if(r.rail)return '';
 return fleet252(r).map(b=>{
  const l=leg134(b),[x,y]=track135[l.from],[u,v]=track135[l.to],t=cl(b.metres/l.length,.045,.958);
  return `<g transform="translate(${mix(x,u,t)} ${mix(y,v,t)})"><circle r="6.5" fill="#122334" stroke="${r.color}" stroke-width="2"/><circle r="3" fill="${r.color}"/></g>`
 }).join('')
}
function serviceBoard252(r){
 if(r.rail)return '';
 return `<div class="dispatch252" style="--route252:${r.color}"><div><b>Bus positions</b><time>${deviceTime237(G.h,handUnit())}</time></div>${fleet252(r).map(b=>{
  const l=leg134(b),station=b.age<0,why=hold252(b),stamp=station?-b.age:l.seconds-b.age;
  const hint=why||(station?b.door>.32?'Doors open':'At stop':b.brake252?'Slowing down':speedNumber(b.speed*3.6)+' '+speedUnit());
  return `<div><b>${unit252(b)}</b><span><strong>${place134(station?l.from:l.to)}</strong><small>${hint}</small></span><time>${station?'Leaves':'Due'} ${away134(stamp)}</time></div>`
 }).join('')}</div>`
}
