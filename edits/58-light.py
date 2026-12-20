# Static mesh bounds follow the actual geometry, including piers, long
# streets and tall buildings. The ground and the performers share one datum.
before(2179,'const monarchDeck58=1.285;')
edit(2493,"box(0,1.105,0,24,.18,13,'#cf8d67')", "box(0,monarchDeck58-.18,0,24,.18,13,'#cf8d67')")
edit(2179,"z=h.z-11.8-.65*Math.cos(i*3);humanoid(list[4+i],x,z,PI+.18*sin(t+i),t*6.25+i*.71,0,0,1,'dance',false)", "z=h.z-10.6-.65*Math.cos(i*3);tr();disc(x,monarchDeck58+.012,z,.43,.32,'#93594c',10);humanoid(list[4+i],x,z,PI+.18*sin(t+i),t*6.25+i*.71,0,monarchDeck58,1,'dance',false)")
edit(2179,'y:2.12,z:l.z-12.4},.19*sin(q.elapsed*.22),.259,Math.max(14.6,12.5*H/W),1.82', 'y:monarchDeck58+.84,z:l.z-10.55},.149*sin(q.elapsed*.22),.205,Math.max(12.1,14.5*H/W),1.86')
edit(2338,'return{buf,count:a.length/7}', 'return {buf,count:a.length/7,bounds:dynamic?null:meshBox58(a)}')
before(2759,part('render58.js'))
edit(2772,'f.always||visible(f,88)', 'f.always||inFrame58(f)')
edit(2773,'dist(v,p)>(glReady?138:66)', 'dist(v,p)>(glReady?179:66)')
edit(2773,'vehicle(v,dist(v,p)>35)','vehicle(v,simple58(v,46))')
edit(2775,'visible(a,1)&&dist(a,p)<(glReady?50:22)','visible(a,2.1)&&dist(a,p)<(glReady?76:22)')
edit(3147,'1,act,dist(a,p)>16,pose','1,act,simple58(a,21),pose')
# Near/far ratio matters for the closely spaced paint and facade layers.
# Only use the longer near clip on exterior chase cameras, never in rooms.
edit(2261,'farD,dark;', 'farD,dark,nearD;')
edit(2265,'z*(farD+.08)/(farD-.08)-.16*farD/(farD-.08)', 'z*(farD+nearD)/(farD-nearD)-2.0*nearD*farD/(farD-nearD)')
edit(2276,"'farD','dark'", "'farD','dark','nearD','lampPass'")
after(2356,'gl.uniform1f(loc.nearD,farPlane>125&&CAM.len>2?.32:.08);')
# No screen-space radial overlays. Billboards are drawn after the opaque
# pass with the SAME depth buffer, including for the main-menu spectator.
after(2265,'''if(glow < -1.5){
 gl_Position.xy+=col.xy*min(.86,z*.091)*vec2(focal/aspect,focal);
 vcolor=col;return;
}''')
line(2272,'''let fs=`precision mediump float;varying vec3 vcolor;uniform bool lampPass;
void main(){
 if(lampPass){float v=max(0.0,1.0-length(vcolor.xy));gl_FragColor=vec4(1.,.805,.465,v*v*vcolor.z);}
 else gl_FragColor=vec4(vcolor,1.0);
}`;''')
line(2811,'')
section(3147,'if(night>.28){for(let l of cityLamps)', '\n}\nfunction cityFilm(ts)', '')
edit(2797,'renderMeshes(meshes);if(watching)', 'renderMeshes(meshes);if(glReady&&!p.lot&&night>.24)lampBloom58();if(watching)')