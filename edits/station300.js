// Desks have separate left and right spaces. Satchel volumes and screen
// colors follow the physical device, not whichever OS was last open.
function bookAt300(f){
 if(!deskPlace300(f))return;
 const installed=mounted300(f,true);if(installed)return installed;
 const q=p.q[0],id=q?.project300||q?.live?.pc269;if(!q?.elapsed||q.station!==f||!id)return;
 const u=handUnit(true,id);if(book300(u)&&u.data.place300===carried300())return u
}
function stationMesh300(f){
 const owned=deskPlace300(f),tower=owned?mounted300(f,false):null,book=bookAt300(f);
 const lit=f.condition>0&&!fault114('desk');
 if(!owned||tower){
  const c=lit?(tower?.model.color||'#53a7ba'):'#282933',x=book?-.075:0;
  box(x,.84,-.22,.34,.035,.196,'#363e4e');box(x,.85,-.22,.13,.34,.11,'#414552');
  box(x,1.06,-.21,1.064,.672,.067,'#212632');box(x,1.096,-.173,1.005,.595,.014,c,lit?.39:0);
  if(lit&&tower){box(x,1.096,-.164,1.005,.043,.01,tint(c,.42),.38);box(x-.415,1.405,-.163,.097,.144,.012,'#d9e5ff',.34);box(x-.415,1.521,-.154,.097,.03,.009,tint(c,.56))}
  box(x,.841,.22,.755,.038,.249,'#343342');
  if(owned){
   for(let i=0;i<4;i++)box(x,.88,.145+i*.048,.695,.008,.029,'#687083');
   const mini=['miniM','pro'].includes(tower.id);
   box(.776,.032,-.136,.311,mini?.183:.56,.51,mini?'#a4acb9':'#2d3540');
   box(.776,mini?.144:.478,.124,.177,.015,.014,'#151921');if(lit)box(.89,.082,.125,.015,.014,.014,'#69e6ec',1)
  }
 }
 if(!book)return;
 const x=tower?.832:0,c=book.model.color,a='#252833',metal=blend(c,'#b0b6bc',.69),on=book.data.cell269>2||lit;
 box(x,.838,.022,.63,.029,.445,metal);box(x,.869,-.014,.536,.008,.168,a);
 for(let j=0;j<4;j++)box(x,.878,-.072+j*.039,.502,.004,.021,'#444c5c');
 box(x,.87,.151,.195,.005,.092,tint(metal,.86));
 box(x,.865,-.208,.622,.39,.028,a);box(x,.886,-.19,.58,.342,.014,on?c:'#202333',on?.46:0);
 if(on){box(x,.89,-.18,.58,.027,.012,tint(c,.48),.4);for(let i=0;i<5;i++)box(x-.116+i*.052,.892,-.17,.025,.023,.009,['#f99175','#92d7ff','#d8c894','#96d1b5','#ded5fa'][i],.6)}
}