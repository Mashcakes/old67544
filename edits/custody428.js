function rear428(c,s){return !!(c.rear428&&c.doorSide===s&&c.door>.001&&c.type===8&&watching)}
function rearPanel428(c,k,w,h,col,start,tail,liner){
 const len=tail-start,mid=len/2,dark='#252934';
 jamb251(c,k,w,start,tail,liner,true);
 swing251(c,k,w,start,true);
 tapered(-k*w*.005,.342,mid,.061*w,.499,len,.057*w,len-.008,col,0,-k*w*.022,0);
 box(-k*w*.049,.422,mid,.042,.381,len*.98,liner);
 box(-k*.093,.621,mid,.064,.053,len*.49,dark);
 box(-k*.042,.836,mid,w*.062,.028,len-.007,dark);
 stripe251(c,k,k*w*.02,.027,len-.027);
 box(k*.033,.422,mid,.032,.048,len,dark);
 box(-k*.013,.832,mid,.038,.025,len,'#aab8c4');
 box(k*.026,.729,len*.72,.044,.032,.173,'#bfc6cd');
 const upper=[-k*w*.076,h-.062,.066],back=[-k*w*.076,h-.074,len-.103];
 link([0,.848,.039],upper,.034,dark,.028,5);
 link(upper,back,.032,col,.029,5);
 link(back,[0,.849,len-.046],.043,dark,.049,5);
 tr(c.x,c.z,c.a,-vehicleDrop(c))
}
function passenger428(c,close){
 const f=c.rider428||tripsToStation.get(c.booking)?.driver;if(!f)return;
 const q=localPoint(c,.418,-.626),shirt=f.pal.shirt,skin=f.pal.skin;
 tr(q.x,q.z,c.a,1.143-vehicleDrop(c),.929);
 tapered(0,-.66,0,.405,.451,.307,.467,.273,shirt);
 box(0,-.232,0,.141,.155,.144,skin);
 if(close)for(const i of [-1,1]){
  link([i*.183,-.293,0],[i*.229,-.548,-.034],.081,shirt,.061,6);
  link([i*.229,-.548,-.034],[i*.078,-.579,-.217],.063,skin,.047,6)
 }
 link([.221,-.196,-.085],[-.168,-.613,-.182],.028,'#252934',.027,5);
 portrait150(f,skin,close,false,.251);tr(c.x,c.z,c.a,-vehicleDrop(c))
}
// The same path also works in reverse when an officer gets back behind the wheel.
function stepDoor428(c,o,t){
 const side=o.side,seat=localPoint(c,side*.409,.12),k=easeBody(portion(t,.19,.808));
 c.doorSide=side;c.rear428=false;c.door=swing71(t);o.in428=k<.16;c.vacant=!o.in428;
 o.x=mix(seat.x,o.goal.x,k);o.z=mix(seat.z,o.goal.z,k);o.motion=sin(k*PI)*.47;
 o.a=c.a+side*k*1.39;o.step423=-.405*(1-k);o.path=null
}