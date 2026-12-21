// Use the same door basis for the glass frame, seals, both handles, mirror,
// painted insert and belt line. Fixed trim ends at the shut line, not midair.
const detailed251=c=>c.showroom||c.id===p.ride||exchange?.c===c||c.door>.001||dist(c,p)<23;
function swing251(c,s,w,start){
 const scale=c.showroom?c.displaySize||.53:1,q=localPoint(c,s*w*.471*scale,-start*scale);
 const sweep=c.doorSide===s?cl(c.door||0,0,1):0;
 tr(q.x,q.z,c.a-s*sweep*1.081,c.showroom?.12:-vehicleDrop(c),scale)
}
function jamb251(c,s,w,start,end,trim){
 const rubber='#202532';
 box(s*w*.45,.333,(start+end)*.5,.116,.035,end-start,rubber);
 box(s*w*.452,.35,(start+end)*.5,.056,.013,(end-start)*.76,trim);
 for(const edge of [start-.009,end+.013])box(s*w*.449,.351,edge,.09,.485,.039,rubber);
 if(c.doorSide===s&&c.door>.01){
  for(const y of [.431,.711])box(s*w*.459,y,start,.082,.051,.055,'#a6a9ad');
  box(s*w*.448,.644,end,.044,.067,.051,'#a6a9ad')
 }
}
function stripe251(c,s,x,z,len){
 if(len<=.035)return;
 if(c.type===9)taxiFill71(x,z,len);
 if(c.type===8){box(x,.467,z+len*.5,.028,.343,len,'#e6dfce');box(x+s*.017,.542,z+len*.48,.019,.173,.193,'#bf9855')}
 if(CAR[c.type].used){box(x,.489,z+len*.5,.034,c.type===41?.22:.043,len,c.type===41?'#804933':'#beb7ab');box(x,.687,z+len*.5,.041,.013,len,'#ced0c8')}
}
function frontTrim251(c,s,len){
 box(s*.019,.832,len*.5,.038,.023,len-.019,c.type===27?'#242732':'#9ca8b4');
 box(s*.044,.415,len*.5,.023,.046,len-.017,'#292e38');
 stripe251(c,s,s*.05,.009,len-.018);
 box(-s*.075,.394,len*.237,.014,.031,.073,'#cc6850',night>.34?.53:0)
}
function sideTrim251(c,s,w,l,cz,cd,low){
 const {start,end}=hinge71(c,cz,cd),tail=Math.min(l*.5-.34,cz+cd*.431),span=tail-end;
 const rear=cd>2.28&&![4,11,12,17,18,29,40,43].includes(c.type);
 const dark='#252b37';
 box(s*w*.489,.422,end+span*.5,.032,.048,span,dark);
 box(s*w*.461,.831,end+span*.5,.038,.025,span,low?dark:'#aab8c4');
 if(rear){box(s*w*.477,.729,end+span*.69,.064,.032,.174,low?dark:'#bfc6cd');box(s*w*.477,.396,end+.02,.036,.42,.016,dark)}
 stripe251(c,s,s*w*.491,end+.027,span-.027);
 if(CAR[c.type].used){const a=-l*.38;stripe251(c,s,s*w*.49,a,start-a-.016)}
}
function wheel251(c,s,w,tall){
 const radius=tall?.365:.325;
 link([-s*w*.082,.35,0],[s*w*.065,.35,0],radius,'#191c25',radius,10);
 link([s*w*.066,.35,0],[s*w*.075,.35,0],.205,rimColor(c),.205,9);
 link([s*w*.076,.35,0],[s*w*.08,.35,0],.091,'#343949',.091,7)
}
