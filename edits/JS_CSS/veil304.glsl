else if(pixel304>1.){
 // Flat squares in screen space, even on a curved surface or in a reflection.
 // Keep local lighting and occlusion. The mask does not touch the background.
 vec2 cell=floor(gl_FragCoord.xy/floor(pixel304));
 vec2 seed=mod(cell,19.);
 float grain=fract((seed.x*3.+seed.y*7.+mod(seed.x*seed.y,13.))*0.118);
 vec3 muted=mix(vcolor,vec3(.52,.65,.66),.44);
 vec3 block=floor(muted*5.+.5)*.2+(grain-.5)*.215;
 gl_FragColor=vec4(mix(vcolor,block,smoothstep(.04,.945,fract(pixel304))*.88),1.);
}
else gl_FragColor=vec4(vcolor,1.0);