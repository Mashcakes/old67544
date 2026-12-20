# Keep clipping, the level-of-detail thresholds and the software renderer.
# Compute depth from reciprocal fragment w (not an interpolation of log z
# across a large street triangle). This keeps the tiny shell offsets visible
# at the far end of a block without cutting a cockpit or a mic at the near end.
before(2273,"""if(gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER,gl.HIGH_FLOAT)?.precision>=22&&gl.getExtension('EXT_frag_depth')){
 vs=vs.replace('varying vec3 vcolor;', 'varying highp vec3 vcolor; varying highp float relief;').replace('vec3 d=pos-eye;',`relief=fract(dot(col,vec3(1.47,2.38,4.71)))*0.0000025+clamp(glow,0.,1.)*0.000003; vec3 d=pos-eye;`);
 fs='#extension GL_EXT_frag_depth : enable\\n'+fs.replace('precision mediump float;', 'precision highp float;uniform float nearD,farD;varying float relief;').replace('void main(){', `void main(){
  float z=1.0/max(gl_FragCoord.w,0.00001);
  gl_FragDepthEXT=clamp(log2(max(1.,z/nearD))/log2(farD/nearD)-relief,0.,1.);`)
}""")
edit(2489,'w/2+.018','w/2+.043')
edit(2468,'flat(x,base+j*3.35,Z,w,.08,trim);', 'box(x,base+j*3.35-.062,Z,w,.068,.14,trim);')
# Color rings are short non-intersecting sections of a continuous tapered
# grip. The line runs through the palm and doesn't cut through the mouth.
section(1580,'   const low=[hand[0]+.039', '  }else{\n   const raise=cl(.46', '''   const tip=[.22-.19*lift,bob+mix(1.181,1.532,lift),-.193-.086*lift];
   const at=t=>hand.map((x,i)=>mix(x,tip[i],t));
   const stem=(a,b,w,v,c)=>link(at(a),at(b),w,c,v,10);
   stem(-.76,-.605,.022,.024,'#c4ac79');stem(-.61,.545,.024,.032,'#1c2234');
   stem(.54,.65,.034,.036,'#e6ba65');stem(.646,.78,.037,.044,'#252d3d');
   stem(.772,.95,.044,.057,'#929eaa');stem(.945,1.015,.058,.058,'#313a4c');
   stem(1.01,1.156,.057,.045,'#b9c4c8');stem(1.15,1.237,.045,.017,'#a7afb9')
''')
# A far curb belongs to the next road, not the block's near side. Reserve
# one continuous strip at each legacy shelter before metered zones.
edit(2423,' const stripe=(u,v,horizontal,type,len)=>{', ''' const stops=places.filter(l=>l.i===i&&l.j===j&&l.id.startsWith('bus'));
 const stripe=(u,v,horizontal,type,len)=>{''')
edit(2423,'if(run94(i,j,!horizontal))return;const cx=x+u,cz=z+v;', '''if(horizontal&&type!=='bus'&&stops.some(l=>abs(l.z-z-v)<6&&abs(l.x-x-u)<len*.5+9.3))return;
  const r=run94(i+Number(!horizontal&&u>SPAN*.5),j+Number(horizontal&&v>SPAN*.5),!horizontal);
  if(r&&type!=='bus')return;
  const cx=x+u,cz=z+v;''')
edit(2423,"flat(0,.011,0,len,.66,zonePaint[type]);box(0,-.07,0,len,.079,.61,zonePaint[type]);", """const paint=zonePaint[type],sign=v>SPAN*.5?-1:1;
  box(0,-.068,0,len,.085,.41,paint);
  for(const side of [-1,1])box(side*(len*.5-.12),-.025,0,.17,.046,.414,'#ede0c7');
  if(type==='bus'){
   const sx=sign*1.427;
   for(const side of [-1,1]){
    flat(side*(len*.5-.142),.008,-sx,.178,2.46,'#f4d9ae');
    for(let n=0;n<4;n++)flat(side*(len*.5-.76-.87*n),.011,-sign*2.615,.564,.114,'#f6ce94')
   }
   // Boarding pad and tactile edge on the pavement, clear of the travel lane.
   flat(0,.025,sign*1.978,7.367,3.33,'#c4b9ab');
   flat(0,.033,sign*.76,7.36,.525,'#eeb75d');
   for(let n=-4;n<=4;n++)flat(n*.72,.039,sign*.739,.071,.408,'#c58e45');
  }""")
edit(2423,"for(const l of places)if(l.i===i&&l.j===j&&l.id.startsWith('bus'))stripe(l.x-x,l.z-z<SPAN/2?7.29:SPAN-7.29,true,'bus',13);", "for(const l of stops)stripe(l.x-x,l.z-z<SPAN/2?7.47:SPAN-7.47,true,'bus',15.1);")
edit(2453,"box(0,.267,-.516,2.84,.25,.491,'#a58563');", "box(0,.364,-.491,2.84,.124,.509,'#a58563');")
edit(2453,'1.13,.02,-.52,.15,.31,.39','1.13,.02,-.52,.15,.35,.39')
