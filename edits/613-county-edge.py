def swap613(old,new):
    hit=[n for n,row in enumerate(src) if old in row];assert len(hit)==1 and src[hit[0]].count(old)==1,(hit,old[:70])
    src[hit[0]]=src[hit[0]].replace(old,new)
swap613("function buildFrontier(){",part('corner613.js')+"\nfunction buildFrontier(){")
swap613("   margin312(i,west,off,dir,u);\n","   margin312(i,west,off,dir,u);if(west&&i===EDGE){corner613();tr(q.x,q.z,a)}\n")
# Haze was one pale colour, lighter than the sky a ridge stands against, so
# far cliffs and towers turned white. Above the ground it now takes the sky's
# own tone, as distance does. Films and indoor scenes keep their single haze.
swap613("uniform vec3 eye,R,U,F,light,fogColor;","uniform vec3 eye,R,U,F,light,fogColor,air613;")
swap613("vcolor=mix(base,fogColor,haze);","vcolor=mix(base,mix(fogColor,air613,smoothstep(1.5,21.,pos.y)),haze);")
swap613("'light','fogColor',","'light','fogColor','air613',")
swap613("gl.uniform3fv(loc.fogColor,fog);","gl.uniform3fv(loc.fogColor,fog);gl.uniform3fv(loc.air613,tone613?.fog===fog?tone613.air:fog);")
swap613("gl.uniform3fv(l.fogColor,fog);","gl.uniform3fv(l.fogColor,fog);if(l.air613)gl.uniform3fv(l.air613,fog);")
swap613("function lightState(){","let tone613=null;\nfunction lightState(){")
swap613(" const prev=G.front72,trail="," tone613={fog,air:blend(blend(fog,top,.42),'#534265',low*.2*(1-shower))};\n const prev=G.front72,trail=")
