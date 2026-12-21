const ops230=['+','−','×','÷'];
function readTally230(v){
 if(!v)return;
 const rows=arr(v.tape).slice(0,18).filter(t=>typeof t?.n==='number'&&isFinite(t.n)).map(t=>({label:text(t.label,'',96),day:int(t.day,1,1,100000),n:num(t.n,0,-1e12,1e12)}));
 const entry=typeof v.entry==='string'&&/^-?\d{1,13}(?:\.\d{0,18})?(?:e[+-]?\d{1,3})?$/.test(v.entry)&&abs(+v.entry)<=1e12?v.entry:'0';
 return {entry,base:num(v.base,0,-1e12,1e12),fresh:!!v.fresh,op:valid(v.op,ops230,''),mem:num(v.mem,0,-1e12,1e12),tape:rows,receipt:text(v.receipt,'',64),shares:text(v.shares,'',108)}
}
const format230=n=>Number(n).toLocaleString('en-US',{maximumSignificantDigits:12});
function shares230(bill,count){
 const cents=Math.round(bill*100),cost=Math.floor(cents/count),extra=cents%count;
 const row=(n,c)=>n+' × $'+(c/100).toFixed(2);
 return (extra?row(extra,cost+1)+' + ':'')+row(count-extra,cost)
}
function setNumber230(t,n){
 if(!Number.isFinite(n)||abs(n)>1e12){t.error='Out of range';t.op='';t.entry='0';t.fresh=true;return false}
 t.entry=String(Number(n.toPrecision(12)));t.fresh=true;return true
}
function calculate230(t,key){
 t.error='';const x=+t.entry;
 if(!['M+','M−','MC'].includes(key))t.shares='';
 if(key==='AC'||ops230.includes(key)||key==='±'||key==='%')t.receipt='';
 if(/^\d$/.test(key)||key==='.'){
  if(t.fresh||/e/i.test(t.entry))t.entry='0';t.fresh=false;
  if(key==='.') {if(!/[.e]/.test(t.entry))t.entry+='.'}
  else if(t.entry.replace(/\D/g,'').length<12)t.entry=t.entry==='0'?key:t.entry==='-0'?'-'+key:t.entry+key
 }else if(key==='AC'){t.entry='0';t.base=0;t.fresh=false;t.op=''}
 else if(key==='del'){t.entry=t.fresh||/e/i.test(t.entry)||t.entry.length===1||t.entry.length===2&&x<0?'0':t.entry.slice(0,-1);t.fresh=false}
 else if(key==='±'){if(x)t.entry=String(-x)}
 else if(key==='%'){setNumber230(t,x*(['+','−'].includes(t.op)?t.base:1)/100);t.fresh=false}
 else if(key==='MC')t.mem=0;
 else if(key==='MR'){setNumber230(t,t.mem);t.fresh=false}
 else if(key==='M+'||key==='M−')t.mem=cl(t.mem+(key==='M+'?x:-x),-1e12,1e12);
 else if(ops230.includes(key)||key==='='){
  if(t.op&&(!t.fresh||key==='=')){
   const a=t.base,op=t.op;
   if(t.receipt&&op==='÷'){
    if(t.fresh||!Number.isInteger(x)||x<1||x>999){t.error='Enter 1–999 people';t.fresh=true;return}
    t.shares=shares230(a,x)
   }
   const n=op==='+'?a+x:op==='−'?a-x:op==='×'?a*x:a/x;
   if(!setNumber230(t,n)){if(op==='÷'&&!x)t.error='Can’t divide by zero';return}
   t.tape.unshift({day:G.day,label:format230(a)+' '+op+' '+format230(x),n:+t.entry});t.tape.length=Math.min(18,t.tape.length)
  }
  t.base=+t.entry;t.fresh=true;t.op=key==='='?'':key
 }
}
function tallyKey230(e){
 if(!$('tally230').querySelector('.keys230')||e.key==='Enter'&&e.target.closest?.('button'))return false;
 const k=({'/':'÷','*':'×','-':'−',Backspace:'del',Delete:'AC',Enter:'='})[e.key]||e.key;
 if(![...ops230,'del','AC','%','=','.',...Array.from('0123456789')].includes(k))return false;
 e.preventDefault();if(e.repeat&&k!=='del')return true;
 const btn=$('tally230')?.querySelector('[data-num230="'+k+'"]');if(btn)btn.click();return true
}
function tally230(u,o){
 if(!u.data.apps.includes('Tally'))return '<p>Install Tally on this device first.</p>';
 const t=u.data.tally230??=readTally230({}),page=o.tab230||'Keys',droid=!u.pc&&u.model.os==='droid';
 const update=()=>{saveTimer=38;redraw(true)};
 const read=(n,receipt='')=>{setNumber230(t,n);t.error='';t.base=n;t.receipt=receipt;t.shares='';t.op=receipt?'÷':'';o.tab230='Keys';update()};
 const key=(k,alt)=>`<button type="button" data-num230="${k}" class="${ops230.includes(k)?'math230':k==='='?'total230':''}" aria-label="${alt||k}" ${action(()=>{calculate230(t,k);update()})}>${k==='del'?'⌫':k}</button>`;
 const note=(label,n)=>show('jotWrite228',{title:(t.shares?t.receipt:'Tally · '+short227(G.day)).slice(0,45),body:t.shares?label+'\n'+t.shares:label?label+' = '+format230(n):format230(n),color:3});
 const item=t.tape[0],top=t.op?format230(t.base)+' '+t.op:item&&+t.entry===item.n&&t.fresh?item.label+' =':'';
 const n=t.error||(t.shares?'$'+(+t.entry).toFixed(2):/e/i.test(t.entry)?t.entry:t.entry.includes('.')?format230(t.entry.split('.')[0])+'.'+t.entry.split('.')[1]:format230(+t.entry));
 const memory=['MC','MR','M+','M−'].map(k=>key(k)).join('');
 const display=`<div class="display230"><span><small>${t.mem?'M '+format230(t.mem):''}</small>${esc(top)}</span><output aria-live="polite" class="${n.length>10?'long230':''}">${esc(n)}</output>${t.shares?`<small>${esc(t.shares)}</small>`:t.receipt&&t.op?'<small>Number of people</small>':''}</div>`;
 const keys=`${display}<div class="keys230">${memory}${['AC','±','%','÷','7','8','9','×','4','5','6','−','1','2','3','+','0','.','del','='].map(k=>key(k,k==='del'?'Backspace':'')).join('')}</div>${btn('Save to Jotpad',()=>note(top.endsWith('=')?item.label:'',+t.entry),'save230 fill',!!t.error,'file')}`;
 const tape=`<div class="tape230">${t.tape.map(x=>`<button ${action(()=>read(x.n))}><span><small>${short227(x.day,true)}</small>${esc(x.label)}</span><strong>${format230(x.n)}</strong></button>`).join('')||'<p>Calculations from this device will appear here.</p>'}</div>${t.tape.length?btn('Clear tape',()=>confirmBox('Clear calculation history?',u.model.n+' · This leaves memory and saved notes alone.',()=>{t.tape=[];saveTimer=38;back()},'Clear'),'fill small'):''}`;
 const ledger=`<div class="tape230">${btn('Use cash balance · '+money(G.cash),()=>read(G.cash),'fill small',false,'money')}<p>Tap a payment to split it. Enter the number of people, then press =. No money moves.</p>${G.ledger.filter(x=>x.v<0).slice(-18).reverse().map(x=>`<button ${action(()=>read(-x.v,x.t||'Payment'))}><span><small>${short227(x.day,true)}</small>${esc(x.t)}</span><strong>${money(-x.v)} ÷</strong></button>`).join('')||'<p>No payments on file.</p>'}</div>`;
 return `<section id="tally230" class="calc230 ${droid?'mint230':''}">${tabs({Keys:'Keys',Tape:'Tape',Ledger:'Ledger'},page,k=>{o.tab230=k;redraw()})}${page==='Ledger'?ledger:page==='Tape'?tape:keys}</section>`
}