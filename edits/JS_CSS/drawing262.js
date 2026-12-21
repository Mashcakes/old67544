// Plan scale: one 1.30 m floor cell is 30 drawing units. Rotate actual
// footprints around their centre, including the exposed working face.
const finish262=['Walnut','Oak','Stone','Smoked oak','Pine','Slate','Mulberry','Rosewood'];
const paint262=['Linen','Vanilla','Sky','Clay','Sea glass','Heather','Ink','Paprika'];
const length262=(m,metric)=>metric?+m.toFixed(2)+' m':Math.floor(Math.round(m*39.3701)/12)+'′ '+Math.round(m*39.3701)%12+'″';
const area262=(n,metric)=>metric?+(n*TILE*TILE).toFixed(1)+' m²':Math.round(n*TILE*TILE*10.76391).toLocaleString('en-US')+' ft²';
function shape262(f,wall){
 const k=f.k,w=FURN[k][2]*30,h=FURN[k][3]*30,[a,b]=furnSize(f),white='#f1f5f3',blue='#203f53',line='#d5edf3';
 const tone=f.col||(structure257(f)?walls[wall]:['bed','bed2','crib'].includes(k)?'#7399bc':plumbing262(k)?'#75a9b3':['lamp','vanity'].includes(k)?'#f3c67e':'#be8965');
 const box=(x,y,s,d,c,r=1,stroke='none')=>`<rect x="${x}" y="${y}" width="${s}" height="${d}" rx="${r}" fill="${c}" stroke="${stroke}" stroke-width="1.3"/>`;
 const circle=(x,y,r,c,stroke='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${stroke}"/>`;
 const mid=(s,d,c,r=1,border='none')=>box((w-s)/2,(h-d)/2,s,d,c,r,border);
 let mark=mid(w-4,h-4,tone,3,'#d6e4e8b8');
 if(fixed262(k)){
  mark=k==='wall'?mid(w,7,white,.5)+mid(w,3,tone,0):mid(w,6,'#12273b',0)+mid(w,1.8,'#83e2c2')+box(0,10,3,10,'#83e2c2')+box(27,10,3,10,'#83e2c2')+box(2,17,13,2,'#83e2c2')
 }else if(k==='divider')mark=mid(w,5,tone)+mid(w-3,1.2,'#fbe5c8');
 else if(k==='rug')mark=mid(w-2,h-2,tone,3)+mid(w-10,h-10,'none',3,'#ffdec1')+mid(w-18,h-18,'#643b3833',2,'#ffdcaf66');
 else if(k==='bed'||k==='bed2')mark+=box(5,5,w-10,18,blue,2)+[6,w/2+2].map(x=>box(x,7,w/2-8,12,white,3)).join('')+box(4,25,w-8,5,'#d9e3f2',1)+box(5,45,w-10,7,'#18344938');
 else if(k==='crib')mark+=mid(47,17,'#7399bc',3)+box(8,8,11,14,white,3)+[5,23].map(y=>box(5,y,50,2,'#ffe2b9')).join('');
 else if(k==='chess')mark+=Array.from({length:64},(_,i)=>box(5+i%8*2.5,5+Math.floor(i/8)*2.5,2.5,2.5,(i+(i>>3))%2?'#eec393':'#664938',0)).join('');
 else if(k==='garden')mark+=mid(50,18,'#84533c')+[13,29,45].map(x=>circle(x,15,7,'#59854c')+circle(x+3,14,4,'#9fcb73')).join('');
 else if(k==='bench'||k==='vanity')mark+=box(6,5,w-12,7,blue,1)+[12,21,30,39].map(x=>box(x,6,5,5,'#d6c5ac')).join('')+box(17,15,26,7,'#ffcda0');
 else if(k==='weights')mark+=mid(46,3,white)+[9,15,39,45].map(x=>box(x,6,5,18,blue)).join('');
 else if(k==='sofa')mark+=box(7,8,w-14,h-13,'#ffdbad',3)+mid(1,15,'#ab7158');
 else if(k==='plant')mark=circle(15,15,11,'#48795d','#a7d499')+[0,1,2,3,4].map(j=>circle(15+6*cos(j*1.257),15+6*sin(j*1.257),5,j%2?'#89c68b':'#62aa7b')).join('')+circle(15,15,3,'#b4eb98');
 else if(k==='lamp')mark=circle(15,15,10,'#f8bc6450','#f5d69e')+circle(15,15,6,tone)+circle(15,15,3,'#fff2af');
 else if(k==='toilet')mark+=mid(16,20,white,8)+mid(9,12,blue,5)+box(5,4,20,6,white,2);
 else if(k==='shower'||k==='shower2'||k==='sink')mark+=mid(w-11,17,'#acd8de',6,white)+circle(w/2,17,2,blue)+box(w/2-2,3,4,7,white);
 else if(k==='stove')mark+=[8,21].map(x=>[9,21].map(y=>circle(x,y,4,blue,line)).join('')).join('');
 else if(k==='washer')mark+=circle(15,15,9,blue,white)+circle(15,15,5,'#aacad7');
 else if(k==='desk')mark+=box(10,6,25,5,blue)+box(13,15,20,5,white)+circle(41,17,3,white)+box(14,21,18,7,'#714333',3);
 else if(k==='table')mark+=box(5,6,w-10,h-12,'#ffd092',3)+[16,w-16].map(x=>circle(x,15,6,white)).join('');
 else if(screenKeys82.includes(k))mark=mid(w-6,19,'#367085',2,line)+mid(w-11,6,'#102232')+box(11,h-9,4,2,white);
 else if(k==='fridge'||k==='mirror')mark+=mid(w-9,h-8,k==='mirror'?'#97c0d4':'#dcddd2',2)+mid(1,h-8,blue);
 else if(k==='shelf'||k==='piano')mark+=Array.from({length:(w-8)/5|0},(_,i)=>box(5+5*i,6,4,16,i%3?white:blue)).join('');
 else mark+=mid(w-12,h-12,'#16273d68',2)+mid(w-14,2,line);
 if(!structure257(f)&&k!=='rug'&&FURN[k][6])mark+=`<path d="M${w/2-3} ${h-3}h6l-3 3Z" fill="${white}"/>`;
 return `<g transform="translate(${(f.i+a/2)*30} ${(f.j+b/2)*30}) rotate(${f.r*90}) translate(${-w/2} ${-h/2})">${mark}</g>`
}
function board262(o,state){
 const {base,plan,quote,access}=state,room=o.before?base:plan,fs=room.fs,pick=o.pick,route=pick!=null&&!o.before?access.path(pick):[];
 const panes=o.before?glazing263(base.id,base.fs):state.windows;
 const zone=o.tool==='finish'&&!o.before&&o.anchor!=null?room263(fs,o.anchor):null;
 let ground='',taps='',axes='';
 for(let n=0;n<88;n++){
  const {i,j}=cell262(n),f=ref262(fs,n),key=coord262(n),label=key+' · '+(f?objectName(f):n===82?'Entrance':n===71?'Entry path':'Open floor');
  const face=room.tiles[n]<0?base.floor:room.tiles[n];
  ground+=`<rect x="${30*i}" y="${30*j}" width="29" height="29" fill="${floors[face]}" opacity="${o.tool==='finish'?.89:.34}"/>`;
  if(zone?.cells.has(n))ground+=`<rect x="${30*i}" y="${30*j}" width="29" height="29" fill="${floors[o.finish]}" stroke="#ffd78e" stroke-width=".7" opacity=".6"/>`;
  if(!j)axes+=`<text x="${30*i+15}" y="-5">${key[0]}</text>`;
  if(!i)axes+=`<text x="-9" y="${30*j+19}">${j+1}</text>`;
  const floorTint=quote.finish263[n]!=null&&quote.mark.size>4;
  const mode=o.before?'':access.danger.has(n)?'risk262':pick===n||o.anchor===n?'hot262':floorTint?'floor263':quote.mark.has(n)?'edit262':'';
  taps+=`<button aria-label="${esc(label)}" title="${esc(label)}" data-point262="${n}" class="${mode}" ${o.before?'disabled':''} ${action(()=>onTile262(o,state,n))}></button>`
 }
 const trail=!o.before&&o.ruler263!=null?guide263(o.ruler263,pick):route.length?`<polyline points="${route.map(n=>point263(n).join(',')).join(' ')}" fill="none" stroke="#8ff8d7" stroke-width="3" stroke-linecap="round" stroke-dasharray="1,6"/>`:'';
 const pos=base.id===p.lot?`<g transform="translate(${165+30*p.x/TILE} ${120+30*p.z/TILE})"><circle r="10" fill="#68dff242"/><circle r="5" fill="#81e1fd" stroke="white" stroke-width="2"/></g>`:'';
 const trim=walls[room.wall];
 const svg=`<svg viewBox="-17 -17 350 265" aria-hidden="true"><g font-size="11" font-family="monospace" fill="#abc2d6" text-anchor="middle">${axes}</g><rect width="330" height="240" fill="#123044"/>${ground}<path stroke="${trim}" d="M151 240H0V0H330V240H179" fill="none" stroke-width="4.6"/>${sills263(panes)}${fs.map(f=>shape262(f,room.wall)).join('')}${trail}<path d="M158 239l7-8 7 8m-7-8v16" fill="none" stroke="#85e5c2" stroke-width="3"/>${pos}</svg>`;
 return `<div class="drawing262">${svg}<div class="cells262">${taps}</div></div>`
}