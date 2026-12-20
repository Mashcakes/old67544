let crown130=null;
// Seat compression is taken up at the cushion and knees, not at the neck.
function sitting62(c,f,side,cz){
 const d=CAR[c.type],v=cl(d.h,1.28,1.84),body=cl(f.height||1,.845,1.141),seat=cl(.48+(v-1.44)*.67,.392,.764);
 const scale=Math.min(body,(v-.302)/1.123),hip=cl(seat+(1-body)*.192,.39,v-.275-.775*scale);
 return {x:side*d.w*.213,z:cz-.192+(body-1)*.39,eye:hip+.775*scale,hip,scale}
}
function chair62(c,s,cz,fabric,high){
 const d=CAR[c.type],x=s*d.w*.213,{hip,eye}=sitting62(c,{height:1},s,cz),edge=tint(fabric,.64),stitch=tint(fabric,1.32);
 const width=Math.min(.543,d.w*.292),z=cz+.067;
 box(x,.31,cz-.19,width*.85,Math.max(.032,hip-.382),.45,edge);
 tapered(x,hip-.117,cz-.296,width,.109,.523,width*.94,.491,fabric);
 tapered(x,hip-.025,z,width,.586,.154,width*.9,.143,fabric,0,0,.068);
 for(const k of [-1,1]){
  box(x+.069*k,hip+.541,z+.061,.018,.093,.022,'#adb4bc');
  if(high){link([x+width*.431*k,hip+.022,z-.088],[x+width*.375*k,hip+.492,z-.024],.053,edge,.047,6);box(x+width*.378*k,hip-.023,z-.331,.058,.062,.396,edge)}
 }
 tapered(x,hip+.617,z+.036,.295,Math.min(.184,d.h-hip-.653),.142,.266,.129,edge);
 if(high){box(x,hip+.111,z-.061,.284,.359,.027,stitch);box(x,hip+.688,z-.041,.203,.008,.008,stitch)}
}
function legs130(m,s,knee,foot,hip){
 const inside=s===-m.side,settle=m.fade,lead=inside?0:.212,t=easeBody(portion(settle,.117+lead,.674+lead)),curl=sin(PI*t),d=m.scale;
 const planted=Math.max(.119,(.111-m.rise)/d),floor=Math.max(.085,(m.floor+.101-m.rise)/d);
 knee[1]=mix((hip+planted)*.5,hip+.099,t)+.081*curl;knee[2]=-.075-.315*t-.16*curl;
 foot[1]=mix(planted,floor,t)+curl*.247;foot[2]=-.034-.523*t-.042*curl;
 knee[0]+=.082*curl*m.side;foot[0]+=(inside?-.081:.132)*m.side*curl
}
function hands130(m,s,e,h,bob,w){
 const holding=m.phone&&s===1,t=m.fade,v=sin(PI*t),wheel=(m.c.steer||0)*1.87+(s===1?.29:PI-.29);
 const point=holding?[.188,1.549+bob,-.119]:m.driver?[.169*cos(wheel)/m.scale,1.59+bob+(-.301+.169*sin(wheel))/m.scale,(-.478-.033*sin(wheel))/m.scale]:[.138*s,.996+bob,-.302];
 const reach=s===m.side?m.reach:0;
 e[0]=s*(.299*w+.048*v);e[1]=bob+1.082+.06*reach;e[2]=-.074-.132*t-.061*reach;
 h[0]=mix(s*.25*w,point[0],t)+s*.107*reach;h[1]=mix(.834+bob,point[1],t)+reach*.194+v*.084;h[2]=mix(-.056,point[2],t)-.413*reach-.128*v;
 if(holding)box(h[0]+.005,h[1]-.039,h[2],.034,.173,.086,'#36556b',.37)
}
function strap130(m,w,b){
 const s=m.side,strap='#262938',P=(x,y,z)=>[s*x*w,b+y,z];
 for(const [a,d] of [[P(.239,1.397,.01),P(.186,1.351,-.158)],[P(.186,1.351,-.158),P(-.042,1.129,-.235)],[P(-.042,1.129,-.235),P(-.211,.913,-.177)],[P(-.211,.913,-.177),P(.2,.913,-.177)]])link(a,d,.026,strap,.026,5);
 box(-s*.203*w,.881+b,-.19,.061,.067,.041,'#aa4a3d')
}
function sit130(c,f,side,e=null){
 const d=CAR[c.type],{cabZ}=glass62(c),s=sitting62(c,f,side,cabZ),q=localPoint(c,s.x,-s.z),driver=side<0;
 const beat=e?e.kind==='board'?e.time/e.duration:1-e.time/e.duration:1;
 const u=easeBody(portion(beat,.219,.798)),sink=easeBody(portion(beat,.155,.64)),turn=easeBody(portion(beat,.375,.807));
 const bend=sin(PI*sink),curve=sin(PI*u),scale=mix(f.height,s.scale,sink),into=sin(c.a),along=cos(c.a);
 const rear=mix(.01,.252,curve)*curve;
 const x=mix(e?.target.x??q.x,q.x,u)+into*rear,z=mix(e?.target.z??q.z,q.z,u)-along*rear;
 const base=.44*scale,rise=(s.hip-base)*sink+.038*bend,drop=-.375*sink-.163*bend;
 const yaw=c.a-side*(1-turn)*(1.54+curve*.341),phone=!e&&(driver&&callerBusy(c)||c.id===p.ride&&side===(G.rideJob?1:-1)&&currentHands()==='dial'&&(G.rideJob||abs(c.s)<.5));
 const pose={seat130:true,side,driver,phone,c,scale,fade:u,floor:cl(s.hip-.363,.113,.284),rise,kind:'seated',t:worldTime,bend:sink,drop,tilt:.49*bend+.084*curve-.007*sink,roll:side*.052*curve,headroom:mix(.55,(d.h-.067-s.eye)/scale,sink),belt130:beat>.887&&(beltOn(c)||!driver),reach:easeBody(portion(beat,.008,.154))*(1-easeBody(portion(beat,.206,.417)))};
 const a=f===p.f?p:G.people[c.hire71];if(a?.f===f)rememberActor(a,f);
 humanoid(f,x,z,yaw,worldTime*3,0,rise-vehicleDrop(c),scale/f.height,'seated',false,pose);
 tr(c.x,c.z,c.a,-vehicleDrop(c))
}
function cabinShell130(c,w,l,h,cd,cz,trim,color,rear,close){
 const d=CAR[c.type],old=d.used,y=cl(d.h-.58,.802,1.009),dash=old?'#603e30':trim;
 const dark='#191e2d',z=cz-Math.min(1.1,cd*.413);
 box(0,y-.256,z,w*.832,.272,.312,dash);box(0,y+.012,z,w*.841,.036,.327,dark);
 box(0,.373,cz-.282,.176,.306,1.27,dark);box(0,.683,cz-.069,.154,.047,.438,trim);
 if(rear){
  const r=cz+cd*.311;box(0,.65,r,w*.737,.274,.243,trim);
  for(const i of [-1,1])box(i*w*.224,.928,r,.262,.14,.154,trim)
 }
 for(const i of [-1,1]){
  const x=i*w*.454;
  if(c.type!==27)for(const end of [-1,1])link([x,.842,cz+end*cd*.477],[i*w*(sport44(c)?.363:.391),h-.028,cz+end*cd*(old?.38:.357)+.08],.054,color,.057,6);
  if(close){
   box(i*w*.331,y-.083,z+.159,.177,.059,.019,dark);
   box(i*w*.331,y-.061,z+.171,.145,.008,.018,'#a2a5a9');
   if(!c.door||c.doorSide!==i)box(i*w*.424,.739,cz-.351,.054,.097,.69,trim)
  }
 }
 if(!close)return;
 const ev=electric(c),sw=ev?.342:.244,screen=old?'#ddac6a':'#86dae4';
 if(!old){box(0,y-.142,z+.181,sw,.214,.039,'#0c1524');box(0,y-.119,z+.203,sw-.032,.172,.012,'#264862',.25)}
 for(const i of [-1,0,1])box(-.025+sw*.242*i,y-.074+i*.038,z+.212,old?.033:.076,.015,.018,screen,.59);
 if(!ev){link([0,.641,cz-.459],[0,.749,cz-.39],.024,'#a7a4aa',.024,7);oval(0,.75,cz-.39,.042,.04,.061,dark,7)}
 box(0,h-.156,z+.024,.267,.069,.07,dark);box(0,h-.151,z+.063,.241,.051,.008,'#5f707b')
}
