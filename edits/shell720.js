// A shallow crown and a lower nape instead of a full sphere through the eyes.
function cap720(y,color,kind,trim){
 const light=kind==='cycle'||kind==='cap',size=light?.18:.197;
 oval(0,y+.126,.007,size,light?.09:.109,size+.013,color,10);
 tapered(0,y+.044,0,size*1.93,.086,size*1.98,size*1.91,size*1.98,color);
 if(kind==='cap')return;
 box(0,y-.047,.117,.302,.159,.099,color);
 for(const s of [-1,1]){
  link([s*.142,y+.05,.1],[s*.167,y-.031,.082],.028,color,.026,6);
  if(kind==='motor'||kind==='grid')box(s*.166,y-.024,.007,.068,.165,.197,color);
  if(kind==='cycle')link([s*.063,y+.212,-.027],[s*.091,y+.185,.099],.011,trim,.012,5)
 }
}
function gridironKit(f,y,shoulder){
 const hat=f.pal.shirt,trim=f.pal.accent||'#ebf2f9';cap720(y,hat,'grid',trim);
 box(0,y+.106,-.192,.076,.05,.022,trim);
 for(const k of [-1,1]){
  box(k*(shoulder-.018),y-.229,0,.16,.137,.304,hat);
  link([.178*k,y+.026,-.101],[.136*k,y-.109,-.218],.011,'#ccdae0',.012,5);
  box(.199*k,y-.012,.008,.012,.042,.042,trim)
 }
 for(const h of [-.081,-.115])box(0,y+h,-.217,.291,.016,.018,'#c1cbd2');
 return true
}
