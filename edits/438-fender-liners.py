# The dash undertray is rigid, below the glass and ahead of the seats.
# Scallop its underside at full lock as well, not the instruments or people.
edit(2621,'try{openCabin(c,w,l,h,cd,cabZ,ch,color)}', 'try{openCabin(c,w,l,h,cd,cabZ,ch,color,skin)}')
edit(2617,'function openCabin(c,w,l,h,cd,cz,ch,color){', 'function openCabin(c,w,l,h,cd,cz,ch,color,skin){')
edit(2617,' cabinShell130(c,w,l,h,cd,cz,trim,color,rear,close);', ''' if(skin)shell434={...skin,on:true,strain:null,dx:0,dz:0,flip:false};
 try{cabinShell130(c,w,l,h,cd,cz,trim,color,rear,close)}finally{shell434=null}''')
# A true contact patch, not a black block on top of the tire. Compress
# the bead at the road as well as the tread when a corner loses pressure.
edit(2105,'if(near&&h.soft>.19)box(0,.005,0,w*2+.018,.044,.12+h.soft*.202,tire)', '''if(h.soft>.19){
    const patch=Math.sqrt(Math.max(0,g.r*g.r-h.r*h.r));
    flat(0,.005,0,w*2+.017,h.soft*patch*2.08,tire)
  }''')