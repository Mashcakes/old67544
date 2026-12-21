function landing67(l){
 if(!l.floors246||l.floors246.length<2)return;
 tr();const side=l.wing246,z=door.z+1.21,trim=l.front185.trim,oak=['#b68357','#be8051','#ac7050','#ceac86','#b8885b','#9e6944'][l.front185.type],rail='#3a3e48',near=wall104(1);
 const flight=(s,up)=>{
  const dir=up?1:-1;
  for(let j=0;j<8;j++){
   const x=s*(.839+.309*j),y=dir*(j+1)*.151;
   box(x,y-.157,z,.317,.154,1.082,trim);box(x,y,z,.331,.043,1.109,j%2?oak:tint(oak,1.08));
   if(j%2===0||j===7)box(x,y,z+.474,.054,.768,.054,rail)
  }
  link([s*.806,.787+dir*.157,z+.477],[s*3.047,.787+dir*1.218,z+.477],.055,oak,.055,6);
  if(near){
   box(s*1.964,.01,z+.59,2.565,3.04,.138,trim);
   for(let j=0;j<3;j++)box(s*(1.282+j*.687),1.931,z+.499,.462,.635,.071,j===1?oak:'#c6b79f')
  }
 };
 box(0,-.097,z-.106,1.467,.139,1.36,oak);
 if(l.up67)flight(-side,true);if(l.parent67)flight(side,false);
 if(near){
  box(0,2.404,z-.557,1.66,.619,.16,trim);
  for(const s of [-1,1])box(s*.777,.012,z-.571,.093,2.457,.184,oak);
  tr(0,z+.525,PI);box(0,0,0,1.572,3.04,.132,trim);box(0,.041,.084,1.266,2.264,.074,oak);
  if(!l.parent67){box(0,1.17,.159,1.009,.919,.064,'#799aa4');box(.463,.963,.198,.217,.059,.084,'#ffca8b')}
  tr(0,z-.681,PI);facadeType(0,2.683,.045,(l.level246+1)+'F',.532,.263,'#ffe6a1',.71);tr()
 }
}
function windows246(l,w,d,s){
 const a=l.front185,n=a.n,step=w*.88/n,pane=Math.min(1.74,.73*step),dim=night>.37,shade=dim?'#455271':'#83b2c3',t=a.type===4?a.trim:a.sash;
 for(let i=0;i<n;i++){
  const x=(i+.5-n*.5)*step,z=s*(d*.5-.097);if(s>0&&abs(x)<.88+pane*.5||!clearSill87(x,s,pane+.16))continue;
  box(x,.875,z,pane+.13,1.795,.067,t);box(x,.932,z-s*.043,pane,1.661,.048,shade,.25);
  box(x,1.893,z-s*.081,pane,.057,.029,t);box(x,.922,z-s*.08,.058,1.668,.027,t);
  box(x,.845,z-s*.084,pane+.214,.084,.251,t);
  const hang=mod(7*i+a.v+l.level246*5,5),width=dim?.923:.168+hang*.045;
  box(x,2.623-width,z-s*.105,pane,.002+width,.036,dim?'#8a7566':'#ebd4b2');box(x,2.596-width,z-s*.124,pane+.04,.047,.054,t)
 }
}
function gear246(l,w,d){
 const a=l.front185;if(!a)return;
 const tone=a.trim,wood=a.door;
 // Overhead storage above the existing back-wall worktops. The stalls,
 // pedestrian way and charger are untouched.
 for(const s of [-1,1]){
  const x=s*(w-.844),z=-d+.296;
  box(x,2.117,z,1.335,.093,.517,wood);
  for(let i=-1;i<=1;i++){
   const u=x+i*.413,h=.247+mod(a.v+i+s,4)*.065;
   const color=[tone,'#9c553c','#658581','#e1b975'][mod(i+a.type+s,4)];
   box(u,2.211,z,.377,h,.419,color);box(u,2.211+h,z,.395,.044,.431,tint(color,.78));box(u,2.255,z+.217,.205,.114,.014,'#eee5d7')
  }
 }
 box(0,.365,-d+.159,.525,.238,.025,tone);facadeType(0,.482,-d+.19,String(101+l.seq),.409,.129,'#f5ebca',.53)
}