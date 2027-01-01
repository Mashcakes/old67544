for(const [brand,line] of Object.entries({
 'Brake Line':[['heavy778','tee','Heavy pocket tee',32,6],['carpenter778','cargo','Carpenter jeans',74,4,'denim',.72,3,6],['chore778','barn','Chore coat',126,3],['suede778','work','Split suede gloves',24,5,'leather'],['dock778','beanie','Dock watch cap',21,6]],
 'Saltair':[['linen778','camp','Linen resort shirt',64,1,'linen',.07],['wide778','trouser','Wide linen pants',72,5,'linen',.23,2,3],['silk778','necker','Printed scarf',32,3],['braided778','braid','Woven belt',24,5],['lace778','cami','Lace trim camisole',22,1,'cotton'],['brief778','seamless','Low-rise briefs',12,1]],
 'Orbit Sport':[['mesh778','jersey','Mesh practice jersey',54,9],['track778','track','Warm-up pants',58,0],['stripe778','crew','Court socks',14,1],['rope778','cap','Rope cap',29,5],['dry778','raglan','Dry knit running tee',44,3,'poly',.07],['split778','run','Split shorts',36,6,'poly',.03],['wind778','shell','Reflective windbreaker',96,10],['compression778','runners','Compression tights',51,0],['short778','trunks','Stretch trunks',14,6]],
 'Mill & Main':[['point778','rib','Pointelle top',38,7],['lounge778','barrel','Draped sweats',60,7,'cotton',.82,3,3],['pile778','zip','Pile pullover',68,3,'poly',1.25],['quilt778','puffer','Quilted liner',128,0,'shell',1.31],['trail778','wool','Hiking socks',16,1],['warm778','waffle','Merino leggings',46,2,'wool',.95]],
 'Canyon 66':[['western778','snap','Pearl snap shirt',58,4],['bootcut778','straight','Bootcut jeans',78,4],['rodeo778','ranch','Creased felt hat',99,5],['stud778','concho','Studded leather belt',47,2],['ride778','moto','Zip moto jacket',184,6]]
}))for(const [k,pattern778,label,price,tone,fiber,warmth,space,cells] of line){
 const d=cuts727[pattern778];cuts727[k]={...d,k,pattern778,name:brand+' · '+label,c:colors727[tone],price,fiber:fiber||d.fiber,warmth:warmth??d.warmth,space:space||d.space,cells:cells??d.cells}
}
function seams778(v,h,y,w,c,thread,dark){
 const k=v.label778;
 if(k==='mesh778'||k==='heavy778'||k==='dry778'||k==='point778'){
  const tone=k==='heavy778'?'#eab365':thread;
  for(let i=0;i<3;i++)box((.079+i*.022)*w,h-.112,-.166,.014,.025+i*.012,.01,tone);
  if(k==='point778')for(let i=-3;i<4;i++)stripe148(.044*i,y+.02,h-.035,.007,.163,thread)
 }else if(v.coat||v.mid){
  for(const s of [-1,1]){
   box(s*w*.135,y+.057,-.192,.111,.123,.012,dark);
   box(s*w*.135,y+.067,-.2,.101,.112,.013,c);
   box(s*w*.135,y+.162,-.208,.108,.018,.012,thread)
  }
  if(k==='wind778')box(0,h-.118,-.185,w*.437,.025,.015,'#c4dcdb',.31)
 }else if(k==='western778'||k==='linen778')for(let j=0;j<5;j++)box(0,y+.034+.069*j,-.178,.013,.013,.009,'#e3ddc7');
}
