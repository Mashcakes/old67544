const smart82=['tv','vista82'],screenKeys82=[...smart82,'tube82','panel82'],soundKeys82=['stereo','radio82','console82'];
Object.assign(FURN,{
 tube82:['RetroTone 19″ · antenna TV',68,1,1,'Watch reruns',.75,{fun:32,comfort:13},'desktop'],
 panel82:['Metro 32″ LED · antenna TV',134,2,1,'Catch a local show',1,{fun:44,comfort:22},'desktop'],
 vista82:['VistaView 77″ OLED · smart TV',740,3,1,'Watch a double feature',2.5,{fun:94,comfort:38},'desktop'],
 radio82:['Pocket AM/FM stereo',39,1,1,'Dance to the radio',.35,{fun:21},'radio'],
 console82:['Walnut hi-fi console',298,2,1,'Play a dance mix',.75,{fun:54,social:8},'music']
});
function drawSet82(f,w,trim){
 const k=f.k,wood=f.col||'#865335',shadow='#22222a',lamp=f.condition>0;
 if(k==='radio82'||k==='console82'){
  const small=k==='radio82';box(0,.04,0,w,.55,.65,wood);box(0,.59,0,w+.04,.06,.71,'#ae8159');
  box(0,.65,0,w*.95,.45,.43,small?'#3f5269':wood);
  for(const s of [-1,1]){
   const x=w*(small?.31:.35)*s;box(x,.684,.22,w*.237,.378,.03,shadow);
   oval(x,.87,.243,small?.092:.163,.154,.014,'#555363',10);oval(x,.87,.255,.054,.061,.015,shadow,8);
   oval(s*w*.11,.78,.232,.05,.05,.021,'#b4c2c4',8)
  }
  box(0,.912,.22,w*.32,.073,.033,lamp?'#ebb575':shadow,.3);
  if(small)link([.34,1.09,-.17],[.47,1.59,-.17],.012,'#c1c7c8',.009,5);
  else{disc(0,1.113,0,.26,.19,shadow,15);disc(0,1.118,0,.068,.048,'#d78a5b',12)}return
 }
 const tube=k==='tube82',big=k==='vista82',h=tube?.48:big?1.67:1.08,base=tube?.61:.53;
 box(0,.055,0,w,.39,tube?.86:.63,wood);box(0,.446,0,w+.036,.062,tube?.92:.69,'#bf926d');
 if(tube){
  box(0,.51,0,w,.689,.742,wood);box(-.076,.55,.372,w*.777,.59,.03,shadow);
  for(const y of [.79,.964])oval(.466,y,.381,.057,.057,.046,'#d2c3a6',9);
  for(const u of [-1,1])link([0,1.17,0],[.36*u,1.68,-.05],.014,'#aca5a4',.01,6)
 }else{
  for(const s of [-1,1])box(w*.32*s,.513,0,.094,.05,.44,shadow);
  box(0,base,0,w*.97,h+.13,.105,f.col||shadow)
 }
 const x=tube?-.076:0,z=tube?.395:.063,m=w*(tube?.705:.927);
 box(x,base+.053,z,m,h,.02,lamp?(big?'#342b64':'#3d5a73'):'#11121d',lamp?.31:0);
 if(!lamp)return;
 box(x,base+.06,z+.014,m,h*.32,.013,big?'#d07874':'#8cb9be',.26);
 oval(x-.237*m,base+.499*h,z+.025,h*.157,h*.157,.02,'#ffe7a2',11,.4);
 for(let i=0;i<7;i++)box(x+(i-3)*.13*m,base+.082,z+.04,m*.102,h*(.11+mod(i*4,7)*.05),.015,big?'#322545':'#243646')
}