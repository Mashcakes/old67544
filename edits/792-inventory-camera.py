# Alpha used to restore the unfiltered silhouette on the transparent avatar
# canvas. Resolve whole screen cells, not just the fragments of the mesh.
unique690('  gl_FragColor=vec4(mix(original.rgb,tile,mask),original.a>.77?1.:original.a);', '''  vec2 cell=floor(pixel/pitch);
  float tone=fract(dot(cell,vec2(.3761,.7193)))-.5;
  float coverage=step(.1,mid.a)+step(.1,a.a)+step(.1,b.a)+step(.1,d.a)+step(.1,e.a);
  tile+=vec3(.11,.16,.22)*(1.-coverage*.2);
  tile=floor(clamp(tile+tone*.125,0.,1.)*12.+.5)/12.;
  gl_FragColor=vec4(mix(original.rgb,tile,mask),max(mask,original.a>.77?1.:original.a));''')
unique690(' if(fade){const grey=v[n]*.26+v[n+1]*.62+v[n+2]*.12;for(let i=0;i<3;i++)v[n+i]=mix(v[n+i],grey,.24)}\n  v[n+3]*=Math.min(1,fade/112)', ''' if(fade){
   const grey=v[n]*.26+v[n+1]*.62+v[n+2]*.12,tone=32*((x*.3761+y*.7193)%1-.5),alpha=v[n+3]/255;
   for(let i=0;i<3;i++)v[n+i]=Math.round((mix([28,41,56][i],mix(v[n+i],grey,.24),alpha)+tone)/21.25)*21.25
  }
  v[n+3]=Math.min(255,fade*2.28)''')
unique690('if(cache720?.sig===sig){out.drawImage(cache720.img,0,0);return}', '''if(cache720?.sig===sig&&cache720.img===el)return;
 out.clearRect(0,0,el.width,el.height);
 if(cache720?.sig===sig){out.drawImage(cache720.img,0,0);return}''')
unique690("humanoid(f,0,0,PI+.135,0,0,0,1,'preview');renderMeshes([finishMesh(true)]);develop328();", """humanoid(f,0,0,PI+.135,0,0,0,1,'preview');
  if(block328)block328=Math.round(H*.049);
  renderMeshes([finishMesh(true)]);develop328();""")
