function neighborhood185(){
 const x=CAM.eye[0],z=CAM.eye[2],I=idx(x),J=idx(z);
 for(let i=I-1;i<=I+1;i++)for(let j=J-1;j<=J+1;j++){
  const rows=FACE87.get(i*64+j);if(!rows)continue;
  for(const f of rows){
   const l=f.l,a=l.front185;if(!a||!(a.depth>=1.3&&a.depth<=30)||(z-f.z)*f.side<-.44)continue;
   const d=(x-f.x)**2+(z-f.z)**2;
   if(d>3520||!visible(f,f.w+5))continue;
   tr(f.x,f.z,f.side<0?PI:0);
   detail185(l,a,f.w*2,d<1280);tr()
  }
 }
}
function detail185(l,a,w,close){
 const {side,type,v,trim,sash,paver,green,n,rows,h,depth,starter,house}=a;
 const dark='#24303a',cream='#ffe7b8';
 if(house||starter){
  const u=side*w*.292,bay=l.apron,garage=bay&&(bay.x-l.bounds.x)*a.face,reach=Math.min(w*.29,w*.5-2.86);
  if(house&&close){
   // Narrow strips of wood siding, brick plinths, or board and batten.
   if(type===0||type===3)for(let i=1;i<h/.315;i++)panel185(0,i*.315,.019,w-.36,.017,tint(a.wall,.806));
   if(type===5||type===4){
    const count=Math.ceil(w/.402);
    for(let j=1;j<count;j++)if(type===5||Math.abs((j/count-.5)*w)<2.413)panel185((j/count-.5)*w,.37,.019,.056,h-.57,type===5?tint(a.wall,.87):'#8c654c')
   }
   const low=type===2?'#815544':type===1?'#b76c4b':type===4?trim:'#ac9987';
   panel185(0,.378,.071,w-.42,.39,low);
   panel185(0,.75,.081,w-.438,.064,sash);
   if(type===2){
    for(let j=0;j<3;j++)panel185(0,.4+j*.125,.08,w-.44,.021,'#c19c84');
    for(let j=1;j<h/1.69;j++)panel185(0,1.65*j,.018,w-.43,.041,'#915649')
   }
   for(const s of [-1,1]){
    box(s*(w*.5-.51),.3,.15,.1,h-.27,.12,trim);
    if(l.i!==-9&&l.j!==-9){
     const gap=Math.min(2.035,w*.278-2.884);
     tapered(s*gap,.043,1.014,.463,.86,.446,.398,.394,low);
     box(s*gap,.895,1.014,.51,.086,.51,sash);
     box(s*gap,2.89,1.014,.35,.177,.37,sash)
    }
   }
   if(a.gable){
    const y=h+Math.min(2.87,w*.106)*.193;
    for(let j=0;j<4;j++)panel185(side*w*.279,y+.13*j,.615,1.163-.086*j,.067,sash);
    if(l.i!==-9&&l.j!==-9)for(const s of [-1,1]){
     const r=Math.min(2.72,w*.163),hi=type===3?.92:1.33;
     quad(pt(r*s,3.18,1.65),pt(r*s,3.344,1.65),pt(0,3.344+hi,1.65),pt(0,3.18+hi,1.65),sash)
    }
   }
   const mark=-side*1.451;box(mark,1.764,.12,.697,.291,.093,trim);facadeType(mark,1.908,.17,String(101+l.seq),.584,.183,cream,.43);
   flat(0,.072,.986,1.12,.611,'#8d593f');flat(0,.075,.986,1,.48,'#bb8759');
   if(garage){
    for(let m of [-1,1]){box(garage+2.311*m,.07,.442,.143,3.12,.227,sash);panel185(garage+m*.113,1.19,.575,.081,.24,dark)}
    for(let j=0;j<5;j++)panel185(garage+(j-2)*.811,2.51,.593,.64,.038,'#79a4ab');
    const dist=bay.len/Math.ceil(bay.len/3.46);
    for(let i=dist;i<bay.len-.1;i+=dist)flat(garage,.058,i,4.73,.043,'#877c74')
   }
  }
  if(close){
   // Foundation planting and low, walkable ground cover around it.
   const total=Math.floor(reach/.65),dry=type===1||type===4;
   for(let j=0;j<total;j++){
    const x=u+reach*((j+.5)/total-.5),z=a.up?1.49:1.79,y=a.up?.125:.162;
    const t=mod(v+j*11,5),c=[green,'#709353','#366954','#789953','#7b925b'][t];
    cylinder(x,y,z,.28,.26+t*.056,c,5,.187);
    if((j+v)%3===0)for(let n=-1;n<2;n++){
     const u=x+.138*n;polygon([pt(u-.063,y,z+.14),pt(u+n*.153,y+.586,z+.24),pt(u+.075,y,z+.14)],dry?'#97ba85':'#89ab54');
     if(!dry)box(u,y+.458+.118*(1-abs(n)),z+.183,.141,.114,.143,['#ffe9af','#ed8160','#e0a2cb'][mod(j+v,3)])
    }
   }
   if(a.tree){const x=(a.tree.x-l.bounds.x)*a.face,z=(a.tree.z-a.front)*a.face;for(let j=0;j<5;j++)cylinder(x+.67*cos(j*1.257),.042,z+.67*sin(j*1.257),.292,.23,tint(green,.95+j*.05),6,.18)}
   if(depth>5)for(const s of [-1,1]){
    const x=(starter?1.92:1.1)*s;
    for(let j=2;j<depth-1.82;j+=2.91){
     if(s!==side&&Math.abs(garage-x)<2.68)continue;
     flat(x,.039,j,starter?.192:.122,2.87,'#a89472')
    }
   }
  }
 }
 // Recessed window frames use the same first floor and bay positions as building().
 const ww=Math.min(2.6,w/n*.61);
 for(let j=0;j<rows;j++)for(let k=0;k<n;k++){
  const x=(k+.5-n*.5)*w*.88/n,y=(house?3.8:!j?Math.min(4.965,h-1.85):3.8+j*3.35)+(house?j*3.35:0);
  const tone=type===4?trim:sash;
  panel185(x,y-.089,.056,ww+.21,1.86,tone);
  const shade=mod(k*13+j*3+v,9),light=shade<3&&night>.36;
  panel185(x,y,.073,ww,1.7,light?'#ffcb8b':shade<5?'#395361':'#4e6775',light?1:0);
  panel185(x,y+1.523-shade*.038,.084,ww,.161+shade*.038,light?'#c5986a':'#748795');
  panel185(x,y,.091,.077,1.7,tone);
  if(close){
   if(type!==4)panel185(x,y+1.026,.099,ww,.061,tone);
   box(x,y-.113,.138,ww+.35,.11,.31,tone);
   if(type===2)panel185(x,y+1.71,.083,ww+.339,.184,sash)
  }
 }
 if(!a.shop)return;
 const sign=serviceOpen(l),glow=sign?'#88f2c2':'#ef9a79';
 if(close){
  for(let z=.12;z<Math.min(4.4,depth);z+=1.37)flat(0,.028,z,w*.89,.026,'#83776a');
  panel185(1.919,1.67,.269,1.13,.43,dark);facadeType(1.919,1.89,.277,sign?'OPEN':'CLOSED',.89,.219,glow,.93)
 }
 const food=['cafe','bodega','diner','market','harbor'].includes(l.template),dry=l.template==='laundry';
 for(const s of [-1,1]){
  const a=s*w*.255,len=w*.337,m=Math.max(2,Math.round(len/2.997)),span=len/m;
  for(let j=0;j<m;j++){
   const x=a+(j+.5-m*.5)*span,lit=sign&&night>.32;
   panel185(x,2.347,.114,span-.145,.537,lit?'#dca570':'#597181',lit?.52:0);
   if(!close||l.template==='outfit')continue;
   if(dry){
    panel185(x,.69,.098,1.39,1.26,'#afc1c8');panel185(x,1.712,.108,1.27,.157,dark);
    for(let i=0;i<9;i++){const u=TAU*i/9,t=u+TAU/9;polygon([pt(x,1.193,.113),pt(x+.41*sin(u),1.193+.416*cos(u),.113),pt(x+.41*sin(t),1.193+.416*cos(t),.113)],'#395462')}
   }else if(food||l.template==='library'){
    panel185(x,.698,.11,span-.174,.325,'#86664c');
    for(let u=-2;u<=2;u++)panel185(x+u*span*.14,1.023,.119,span*.121,.19+.081*mod(j+u+v,5),['#dc9250','#72978f','#f1d880','#c35d48'][mod(v+j+u,4)]);
    panel185(x,2.099,.134,.63,.088,'#ffca80',sign?.75:.16);panel185(x,2.17,.12,.034,.726,'#393641')
   }else panel185(x,.91,.112,span*.46,.97,[trim,paver,green][mod(v+j,3)],.15)
  }
 }
}