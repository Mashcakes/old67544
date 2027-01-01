# Stable outdoor projection. Fog and visibility still follow weather and frame
# pacing. Don't re-quantize every building when only the fog distance changes.
# Keep early depth rejection on 24-bit WebGL; retain the low-depth log path.
unique690('z*(farD+nearD)/(farD-nearD)-2.0*nearD*farD/(farD-nearD),z);', 'z+2.0*nearD*(z-depth735)/(depth735-nearD),z);')
unique690('gl_Position=vec4(dot(d,R)*focal/aspect,dot(d,U)*focal,', 'float depth735=farD>125.?max(544.,farD):farD;\ngl_Position=vec4(dot(d,R)*focal/aspect,dot(d,U)*focal,')
unique690('log2(farD/nearD)-relief', 'log2((farD>125.?max(544.,farD):farD)/nearD)-relief')
# A constant colour bias in NDC could move distant walls in front of their
# windows. Confine the tie-breaker to nearby trim, not the skyline.
unique690('0.00000034)*gl_Position.w;', '0.00000034)*min(gl_Position.w,14.);')
# A small dead band either side of a switch. The caches are local to the
# rendered object, never saved with the city. No overlapping meshes or fades.
unique690('function range139(m){', '''const bands735=new WeakMap(),counts735=[0,0,0];
function detail735(obj,d2,inner,outer){
 const old=bands735.get(obj);
 const a=inner*(old==null?1:old===0?1.065:.935),b=outer*(old==null?1:old===2?.94:1.06);
 const level=d2<=a*a?0:d2<=b*b?1:2;
 if(level!==old)bands735.set(obj,level);
 return level
}
function range139(m){''')
unique690('return d>38809*unit?m.large:d>10404*unit?m.mid:m.count', '''const level=detail735(m,d/unit,102,197);counts735[level]++;
 return level===2?m.large:level===1?m.mid:m.count''')
unique690('let packed=false,bound243=false;gl.uniform1f(loc.units139,1);','counts735.fill(0);let packed=false,bound243=false;gl.uniform1f(loc.units139,1);')
unique690("Math.round(rangeLimit139)+' m.':''}</small>","Math.round(rangeLimit139)+' m. City meshes (full / medium / distant): '+counts735.join(' / ')+'.':''}</small>")
span695('   if(!a?.shop&&l.retail357&&(z-f.z)*f.side>-.44', '   detail185(l,a,f.w*2,d<1280);tr()', '''   const depth=(z-f.z)*f.side;
   if((!a&&!l.retail357)||depth<-.44||depth>65)continue;
   // Use distance to the visible facade, not the middle of a wide building.
   const dx=Math.max(0,abs(x-f.x)-f.w),d=dx*dx+depth*depth;
   if(d>4225||!visible(f,f.w+5))continue;
   const level=detail735(f,d,36,60);if(level===2)continue;
   if(!a?.shop&&l.retail357){tr(f.x,f.z,f.side<0?PI:0);window357(l,f.w*2,false);tr()}
   if(!a||!(a.depth>=1.3&&a.depth<=40))continue;
   tr(f.x,f.z,f.side<0?PI:0);
''')
unique690('detail185(l,a,f.w*2,d<1280);tr()', 'detail185(l,a,f.w*2,level===0);tr()')
# Remove the shingled/copied surfaces themselves. Leave clearance between
# the shell, jambs, roll case and trim even on the non-WebGL renderer.
unique690('1.49*s,0,h-.21,.13,3.13,.33,ink','1.49*s,0,h-.153,.13,3.13,.33,ink')
unique690("cylinder(X,.77,h+.72,.11,.14,rib,9);cylinder(X,.87,h+.72,.111,.044,ink,9)","cylinder(X,.77,h+.72,.118,.105,rib,9);cylinder(X,.885,h+.72,.118,.044,ink,9)")
unique690('box(x,3.99,z,7.8,.75,.16,shop.ink);', 'box(x,3.99,z+.048,7.8,.75,.216,shop.ink);')
span695(' for(let j=0;j<10;j++){\n  const y=k*4.24+j*.41;', ' box(x+3.976,2.31,z+.632,.284,.67,.151,shop.ink);', ''' // One continuous curtain. The bright interior must never flash through
 // subpixel gaps between ten independent slats. Roll into the header.
 const base=k*4.24,top=4.012;
 if(base<top){
  box(x,base,z,7.64,top-base,.142,'#8d9ba4');
  panel185(x,base,z+.091,7.64,Math.min(.406,top-base),shop.ink);
  const y=base+1.683;
  if(y<top)for(let i=-2;i<=2;i++)panel185(x+i*1.46,y,z+.113,1.31,Math.min(.277,top-y),'#263947');
  if(fine)for(let y=base+.33;y<top;y+=.41)panel185(x,y,z+.116,7.632,Math.min(.046,top-y),'#bdc5c5')
 }
''')
unique690('function aperture701(d,shop,open){','function aperture701(d,shop,open,fine=true){')
# From inside the shop the street backdrop used to blink through the slats
# even with the door closed. Clip both the sheet and its details to the lintel.
span695('   for(let i=0;i<10;i++){\n    const y=.012+i*.357+gap;', '   if(gap>.01){street716(x,id,n);tr()}', '''   if(gap<3.58){
    box(x,gap,5.17,5.418,3.58-gap,.148,'#9da8af');
    box(x,gap,5.08,5.416,Math.min(.346,3.58-gap),.025,ink);
    for(let y=gap+.288;y<3.58;y+=.357)box(x,y,5.05,5.41,Math.min(.032,3.58-y),.023,'#d4dbd9');
    const panel=gap+1.809;
    if(panel<3.58)for(let w=-2;w<=2;w++)box(x+1.031*w,panel,5.066,.92,Math.min(.239,3.58-panel),.074,daylight710(),.21)
   }
''')
unique690('if(!b||!visible(b,25)||dist(p,b)>152)continue;', '''if(!b||!visible(b,26))continue;
  // Keep the silhouette when the rest of the shop is still on screen.
  const d2=(b.x-CAM.eye[0])**2+(b.z-CAM.eye[2])**2,fine=detail735(b,d2,105,152)===0;''')
unique690('aperture701(d,b,serviceOpen(l)&&!occupant710(id,b.doors.indexOf(d)+1))','aperture701(d,b,serviceOpen(l)&&!occupant710(id,b.doors.indexOf(d)+1),fine||!!d.open)')
# Narrow, adjacent awning stripes used to overlap over their entire height.
# Keep the original width and share the seam exactly. Leave daylight between
# the distant glass and the tower, and between inner/outer storefront skins.
unique690('x-n*.502,3.214,.012),pt(x+n*.502,3.214,.012),pt(x+n*.51,2.77,2.37),pt(x-n*.51,2.77,2.37)', 'x-n*.5,3.214,.012),pt(x+n*.5,3.214,.012),pt(x+n*.5,2.77,2.37),pt(x-n*.5,2.77,2.37)')
unique690('x-n*.51,2.77,2.37),pt(x+n*.51,2.77,2.37),pt(x+n*.51,2.49,2.37),pt(x-n*.51,2.49,2.37)', 'x-n*.5,2.77,2.37),pt(x+n*.5,2.77,2.37),pt(x+n*.5,2.49,2.37),pt(x-n*.5,2.49,2.37)')
unique690('let X=x+side*(w/2+.043),Y=base+j*3.35;', 'let X=x+side*(w/2+.138),Y=base+j*3.35;')
unique690('let Z=z+side*(d/2+.045);', 'let Z=z+side*(d/2+l.pane735);')
unique690('panel185(x,y-.089,.056,ww+.21,1.86,tone);', 'panel185(x,y-.089,.128,ww+.21,1.86,tone);')
unique690('panel185(x,y,.073,ww,1.7,light?', 'panel185(x,y,.145,ww,1.7,light?')
unique690('panel185(x,y+1.523-shade*.038,.084,ww', 'panel185(x,y+1.523-shade*.038,.158,ww')
unique690('panel185(x,y,.091,.077,1.7,tone);','panel185(x,y,.171,.077,1.7,tone);')
unique690('panel185(x,y+1.026,.099,ww,.061,tone);','panel185(x,y+1.026,.184,ww,.061,tone);')
unique690('panel185(x,y+1.71,.083,ww+.339,.184,sash)','panel185(x,y+1.71,.155,ww+.339,.184,sash)')
# Move the detail pass to the same origin as display104 (the window frame,
# not the building slab). The shelf & signs should sit in front of the glass.
unique690('let rows=Math.min(14,Math.floor((h-base)/3.3)),n=Math.max(2,l.bays94',"l.pane735=kind==='D'?.084:.045;\nlet rows=Math.min(14,Math.floor((h-base)/3.3)),n=Math.max(2,l.bays94")
unique690(" const food=['cafe','bodega','diner','market','harbor'].includes(l.template),dry=l.template==='laundry';", """ const food=['cafe','bodega','diner','market','harbor'].includes(l.template),dry=l.template==='laundry';
 tr(l.bounds.x,a.front+a.face*l.pane735,a.face<0?PI:0);""")
# Separate the panes, highlights, crosspieces and lamp cords that still
# shared a depth bin when viewed from the opposite sidewalk.
unique690('pt(u-.366,.362,.235),pt(u+.366,.362,.235),pt(u+.366,2.689,.235),pt(u-.366,2.689,.235)', 'pt(u-.366,.362,.247),pt(u+.366,.362,.247),pt(u+.366,2.689,.247),pt(u-.366,2.689,.247)')
unique690('box(a,2.27,.082,ww,.081,.068,', 'box(a,2.27,.108,ww,.076,.068,')
unique690('pt(u-.479,2.678,.063),pt(u+.479,2.678,.063),pt(u+.369,2.719,.063),pt(u-.372,2.719,.063)', 'pt(u-.479,2.678,.082),pt(u+.479,2.678,.082),pt(u+.369,2.719,.082),pt(u-.372,2.719,.082)')
unique690('panel185(x,2.099,.134,.63,.088,', 'panel185(x,2.099,.172,.63,.088,')
unique690('panel185(x,2.17,.12,.034,.726,', 'panel185(x,2.17,.155,.034,.726,')
unique690('facadeType(mark,1.908,.17,String(streetNo257(l))', 'facadeType(mark,1.908,.183,String(streetNo257(l))')
