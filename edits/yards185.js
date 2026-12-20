// District families: paint, dark joinery, window trim, roof, porch floor,
// planting, sectional door. Local variation uses the existing parcel index.
const regions185=[
 ['Craftsman',['#779689','#90a5a2','#cc9c6d','#a6a789'],'#364f4c','#f9e6c0','#5b5351','#ad7250','#43735a','#ac7754'],
 ['Courtyard',['#dfb38f','#ead5ad','#ebb094','#f4ddbe'],'#155f66','#ffe7bd','#a4513d','#c6784b','#8e9b57','#97583d'],
 ['Brick terrace',['#a85946','#ae6e54','#874c44','#a9755d'],'#293947','#f6d7aa','#423d49','#a88669','#477152','#3b4b59'],
 ['Coastal',['#8ab1b5','#a4c2c0','#d3d7bb','#d5b093'],'#335579','#fff0d9','#5d7380','#b99671','#73a269','#e6d7bd'],
 ['Mid-century',['#ded0b5','#bfc3b0','#d1a789','#d4b098'],'#744634','#383f43','#454a51','#bc8e65','#728950','#865941'],
 ['Farmhouse',['#e0dcc5','#afb3aa','#d9cfb4','#c3cdbe'],'#384741','#fff2d9','#43484f','#b88d6a','#5d824b','#4b5553']
];
function finish185(l,x,z,k){
 const starter=l.id==='home',house=k==='R'&&l.extra&&!l.villa&&['loft','residence'].includes(l.template);
 const shop=!l.forecourt&&!l.villa&&!l.quick&&!l.court67&&!l.campus&&!l.agency&&!l.private&&['cafe','diner','bodega','laundry','salon','market','library','gym','studio','outfit','arcade','motel','harbor'].includes(l.template);
 if(!house&&!starter&&!shop)return;
 const d=district(x,z),lot=l.seq,block=mod(l.i*13+l.j*17,8),v=mod(lot*7+Math.floor(lot/4)*11+block,29);
 const group=/Willow|Bluffs|Quay|Salt Creek|Beach/.test(d)?3:/Arroyo|Canyon|Citrus|Palm Junction/.test(d)?1:/Motor|Founders|Liberty|Millhaven|Cut/.test(d)?2:/Hills|Heights|Terrace/.test(d)?4:/Orchard|Northgate|Ridge/.test(d)?5:0;
 const type=starter?2:v%5===4?mod(group+1+block%4,6):group;
 const [name,base,trim,sash,roof,paver,green,door]=regions185[type];
 l.front185={type,v,name:starter?'Courtyard apartments':name,wall:base[v%4],house,starter,shop,trim,sash,roof,paver,green,door,gable:[0,5].includes(type)||type===3&&v%2===1}
}
function panel185(x,y,z,w,h,c,e=0){const r=w*.5;quad(pt(x-r,y,z),pt(x+r,y,z),pt(x+r,y+h,z),pt(x-r,y+h,z),c,1,e)}
function yard185(l,w,d,h,face,c,n,rows){
 const a=l.front185,b=l.bounds,bay=l.apron,front=b.z+face*b.d*.5;
 const {type,v,house,starter,trim,sash,paver,green,roof}=a;
 const side=bay?-face*Math.sign(bay.x-b.x):1;
 const j=l.j+Number(face>0),end=road(j)-face*10.13+shift94(run94(l.i,j,false),b.x-road(l.i));
 const depth=(end-front)*face;
 Object.assign(a,{front,h,face,n,rows,side,depth,up:(areas[district(b.x,b.z)]?.[1]||1)>=1.08});
 if(depth<1.3||depth>30)return;
 tr(b.x,front,face<0?PI:0);
 if(house||starter){
  // Slightly different lawns on adjacent lots. Do not cover the driveway,
  // footpath joints or public sidewalk. Foundation beds stay off both paths.
  const turf=['#829961','#bb9e74','#849055','#80a06a','#ab9d72','#799656'][type];
  flat(0,.009,depth*.5,w+.68,depth,blend(turf,'#617c52',v%5*.058));
  flat(0,.016,.78,w+.28,1.53,tint(turf,.74));
  const reach=Math.min(w*.29,w*.5-2.86),u=w*.292*side;
  flat(u,.033,1.43,reach+1.12,2.54,'#9c795d');
  if(!a.up&&!starter){
   propBounds(u,1.11,reach+.19,1.16,.85);
   tapered(u,.043,1.11,reach+.23,.61,1.21,reach-.14,.86,green);
   box(u,.024,1.8,reach+.56,.147,.127,'#ddc9a8')
  }
  if(!a.up&&depth>10.3&&w>16.2&&type!==1&&v%4!==1){
   const x=side*(w*.393+.05),z=Math.min(depth-3.24,7.48),X=b.x+face*x,Z=front+face*z;
   if(!solid(X,Z,1.65)){
    a.tree={x:X,z:Z};disc(x,.025,z,2.31,1.72,tint(turf,.66),9);disc(x,.03,z,1.12,.94,'#88634e',8);
    const high=3.4+v%4*.29;propBounds(x,z,.31,.31,high);
    cylinder(x,.025,z,.173,high,'#7c5942',6,.104);
    if(type===5){for(let i=0;i<3;i++)cylinder(x,2.16+1.19*i,z,1.81-i*.4,2.65,tint(green,.87+i*.12),7,.091)}
    else for(const s of [-1,1,0]){
     const r=s?1.43:1.86;const y=high-(s<0?.35:s?.68:-.7);
     tapered(x+s*1.06,y-.84,z+s*.42,1.74,.97,r*1.12,r*2,r*1.88,tint(green,s?.92:.99));
     tapered(x+s*1.06,y+.13,z+s*.42,r*2,1.36,r*1.88,1.42,r*.74,tint(green,1.07+.079*s))
    }
   }
  }
  if(house){
   const dark=type===2||type===4,band=dark?trim:sash;
   box(0,h-.17,.21,w+.35,.19,.61,band);
   for(const s of [-1,1])box(s*(w*.5-.19),.36,.055,.336,h-.51,.237,type===2?'#784037':band);
   const half=Math.min(2.72,w*.163);
   if(a.gable){
    const center=side*w*.279,hi=Math.min(2.87,w*.106),r=w*.208;
    // Projecting street-facing cross gable above the living room bay.
    const A=pt(center-r,h,.58),B=pt(center,h+hi,.58),C=pt(center+r,h,.58);
    polygon([A,B,C],trim);
    for(const s of [-1,1]){
     const e=center+s*r;
     quad(pt(e,h,.67),pt(center,h+hi,.67),pt(center,h+hi,-d*.31),pt(e,h,-d*.31),roof,s<0?.86:1);
     quad(pt(e,h-.14,.691),pt(center,h+hi-.14,.691),pt(center,h+hi+.061,.691),pt(e,h+.061,.691),sash)
    }
    if(l.i!==-9&&l.j!==-9){
     const r=half,hi=type===3?.92:1.33;
     polygon([pt(-r,3.24,1.58),pt(0,3.24+hi,1.58),pt(r,3.24,1.58)],trim);
     for(const s of [-1,1])quad(pt(r*s,3.24,1.633),pt(0,3.24+hi,1.633),pt(0,3.24+hi,0),pt(r*s,3.24,0),roof,s<0?.82:1)
    }
   }else if(type===1){
    box(0,h+.04,.136,w+.016,.57,.427,c);box(0,h+.59,.172,w+.23,.125,.53,roof);
    tapered(u,2.866,.56,w*.274,.49,1.37,w*.26,.22,roof,0,0,-.43)
   }else if(type===4){
    box(u,2.931,.81,w*.346,.157,1.75,trim);box(0,3.4,.28,w*.93,.177,.7,trim)
   }else box(0,3.455,.123,w,.178,.407,sash)
  }
 }else if(a.shop){
  const len=Math.min(depth,4.42),wide=w*.89;
  flat(0,.023,len*.5,wide,len,blend(paver,'#a7a096',.62));
  if(depth>len)flat(0,.018,(depth+len)*.5,2.86,depth-len,'#bfb098');
  if(h>6.8)box(0,h-.297,.168,w+.16,.23,.456,trim)
 }
 tr()
}