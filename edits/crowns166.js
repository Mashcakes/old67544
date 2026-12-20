const headroom166=f=>f.hair==null?.226:Math.max(f.jewel===4||f.jewel===10?.262:.22,hairRise(f));
function crown166(f,near,space){
 const n=f.hair,h=Math.min(space,.37),c=f.pal.hair,dim=tint(c,.78),bright=tint(c,1.145),trim=f.pal.accent;
 const twin=n===3||n===29,up=n===12||n===14||n===26||n===20,low=n===31;
 const segments=near?8:5,top=Math.min(.203,h-.034);
 // A centre part sits below both lobes. Shorter headroom moves their
 // centres apart at the temples rather than stretching an entire mesh.
 tapered(0,-.064,.086,.302,.208,.148,.325,.146,dim);
 tapered(0,.101,-.01,.329,top-.101,.328,.247,.229,c);
 for(const s of [-1,1]){
  tapered(.15*s,.012,.013,.025,.127,.19,.048,.199,c);
  if(near)link([s*.015,top-.01,-.111],[s*.131,top-.017,.025],.025,bright,.031,5)
 }
 if(twin){
  const puff=n===29,r=puff?.122:.102,ry=Math.min(r,h*.352),x=(puff?.174:.153)+.125*(.348-h),y=h-ry;
  for(const s of [-1,1]){
   oval(s*x,y,.023,r,ry,r*.94,c,segments);
   if(near){
    link([s*.115,y-.045,-.049],[s*.165,y-.071,.041],.014,puff?trim:dim,.017,5);
    if(puff)for(let i=0;i<6;i++)oval(s*(x+r*.657*cos(i*PI/3)),y+ry*.59*sin(i*PI/3),-.042,.05,.377*ry,.057,i%2?c:bright,5);
    else for(let i=-1;i<=1;i++)oval(s*(x+i*.036),y+.004,-.045,.043,ry*(i?.64:.78),.036,i?c:bright,6)
   }
  }
 }else if(up||low){
  const r=n===12?.147:n===20?.081:.098,d=low?.144:.07,ry=Math.min(r*.84,h*.317),y=low?.002:h-ry;
  oval(0,y,d,r,ry,low?.067:.089,c,segments);
  if(n===20)for(const s of [-1,1])link([0,y,.13],[s*.085,-.206,.14],.063,c,.035,6);
  if(near&&n===12)for(let k=0;k<5;k++)oval(.104*cos(k*TAU/5),y+ry*.41*sin(k*TAU/5),.022,.064,ry*.58,.075,k%2?bright:c,6);
  if(n===26||n===14){box(0,y-.063,.019,.122,.022,.042,trim);if(n===26)for(const s of [-1,1])oval(s*.091,y-.036,-.007,.06,.034,.024,trim,6)}
  if(near&&low)for(let k=0;k<5;k++)oval(.064*cos(k*TAU/5),y+.058*sin(k*TAU/5),.18,.029,.03,.027,k%2?c:dim,5)
 }else{
  const r=n===18?.104:n===33?.087:.068;
  for(let k=0;k<(near?9:5);k++){
   const a=k*TAU/(near?9:5);oval(.133*cos(a),Math.min(h-r,.158+.013*cos(a*3)),.092*sin(a),r,r,r*.89,k%3?c:bright,segments)
  }
  oval(0,h-r,.012,.143,r,.126,c,segments)
 }
 if(f.streak&&near)link([-.134,.127,-.155],[-.044,top,-.089],.011,['','#e4b56f','#c6bdba','#bb5b3b',trim][f.streak],.013,5)
}
function earFit166(f){
 const c=f.jewel166||'#f5ce84';if(f.jewel===7)return oval(0,-.05,-.198,.017,.013,.008,c,6);
 for(const s of [-1,1])oval(.171*s,f.jewel===5?-.056:0,-.034,.019,f.jewel===5?.032:.018,.021,c,5)
}
function finishes166(f,refresh){
 const rows=[[f.jewel,'jewel166','Accessory',f.pal.accent],[f.wrist,'wrist166','Wristband','#9fabbb'],[f.frames||f.shades,'rims166','Eyewear','#353342']].filter(row=>row[0]);
 if(!rows.length)return '';
 const tones=['#d9a554','#dbe3ed','#ac6954','#1c212d','#f4ecdb','#b3244d','#7d61be','#238780','#315895'];
 return '<h3>Accessory finishes</h3>'+rows.map(([,k,name,def])=>`<div class="color-label"><b>${name}</b>${btn('Original',()=>{f[k]='';refresh()},'small',!f[k])}<input type="color" value="${f[k]||def}" aria-label="${name} color" ${change(v=>{if(isColor(v)){f[k]=v;refresh()}})}></div>${swatch(tones,f[k],c=>{f[k]=c;refresh()})}`).join('')
}