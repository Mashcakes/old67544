// Short percussive cues never run independently of the routine. Muting,
// hiding the tab, stopping or taking a time-out cannot leave a loop behind.
function beat128(id){
 if(!ctx||opt.muted||document.hidden)return;
 if(id==='miss'){note(171,102,.134,'triangle',.053);return}
 if(id==='yes'||id==='ok'||id==='crowd'){
  const f=id==='ok'?466:698;note(f,f,.148,'sine',.067);noise(.121,.135,1895);
  if(id==='crowd'){noise(.62,.124,908);note(831,831,.254,'triangle',.056,.046);note(1046,1046,.32,'triangle',.055,.141)}return
 }
 const n=Number(id);if(!Number.isFinite(n))return;
 if(n<4){note(n===3?1360:894,683,.071,'triangle',.139);noise(.077,.127,2776);return}
 const u=(n-4)%8,j=Math.floor((n-4)/8)%4;
 if(u%2===0){
  note(171,44,.255,'sine',.196);noise(.071,.156,2308);
  const root=[117,139,156,104][j],f=root*[1,1.5,1.25,1.5][u/2];
  note(f,f,.334,'triangle',.093);note(f*4,f*4,.195,'triangle',.067);note(f*6,f*6,.15,'sine',.023);
  if(!u)noise(.32,.094,4072)
 }else{noise(.177,.255,1677);note(265,109,.129,'triangle',.065);if(u===7){noise(.087,.142,3788);note(431,288,.092,'triangle',.061,.146)}}
}