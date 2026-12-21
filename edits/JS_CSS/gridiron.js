// An eleven-a-side, compressed city game. Public and personal contests use
// distinct seeds and never share play calls. Every down runs in both modes.
leagueDefs.stadium={name:'Football',teams:['Coyotes','Bruins','Tigers','Bulls'],h:18,hours:2.5,periods:4,turns:18,label:'Q',mins:15,area:[42,19],count:11,color:'#ffb665',pace:3.65,options:[['Run outside','Pass deep'],['Defend run','Cover receivers']]};
function gridironPlay(f,i,s){
 const d=leagueDefs.stadium,r=matchRoll(f,i),period=1+Math.floor(i/d.turns);
 if(i===0||i===d.turns*2){s.ball=Number(i>0);s.down=1;s.yard=25;s.target=35}
 const side=s.ball,dir=(side?-1:1)*(period%2?1:-1),call=f.actions[i],manual=call?.choice!=null,def=r()<.5?0:1,att=r()<.48?0:1;
 const at=s.yard,target=s.target,down=s.down,need=target-at,short=need<=2;
 const style=!side&&manual?call.choice:att,guard=side&&manual?call.choice:def,good=side?guard===style:guard!==style;
 const diff=s.score[1-side]-s.score[side],must=period===4&&i>=d.turns*4-6&&diff>0;
 const kick=down===4&&(!short||at<48)&&(at>=61&&(!must||diff<=3)?'field':!must?'punt':'');
 const edge=((f.power||0)+(call?.space||0)*.8+(manual&&good?.095:0))*(side?-1:1)+(style===guard?-.094:.078);
 const v={i,side,period,dir,style,good,manual,wide:r()<.5?-1:1,at,down,target,points:0,before:[...s.score],kick};
 const spot=n=>{s.yard=cl(Math.round(n),1,99);s.down=1;s.target=Math.min(100,s.yard+10)};
 const switchSide=n=>{s.ball=1-side;spot(n)};
 v.summary=['','1st','2nd','3rd','4th'][v.down]+' & '+(target===100?'goal':need+' yd')+(kick==='field'?' · FG':kick?' · Punt':'');
 if(kick==='field'){
  const yards=117-at;v.complete=r()<cl(.98-(yards-23)*.013,.36,.98);v.points=v.complete?3:0;v.text=yards+' yd field goal · '+(v.complete?'Good!':'Wide');v.to=100;switchSide(v.points?25:Math.max(20,100-at+7))
 }else if(kick){v.to=Math.min(100,at+Math.round(r(31,54)));const touch=v.to>=100;v.text=touch?'Punt · touchback':'Punt · '+(v.to-at)+' yd';switchSide(touch?20:100-v.to)}
 else{
  const loss=r()<(style?.078:.06),complete=!loss&&(!style||r()<.606+edge),pick=!loss&&style&&!complete&&r()<.071;
  const gain=loss?-Math.round(r(1,6)):pick?Math.round(r(2,23)):!complete?0:style?Math.round(r(4,22)+edge*10):Math.round(r(-1.4,10)+edge*9);
  const to=cl(at+gain,0,100),yards=to-at;Object.assign(v,{to,loss,complete,pick});
  if(!pick)s.shots[side]+=yards;
  if(pick){v.text='Intercepted · change of possession';switchSide(to>98?20:100-to)}
  else if(to>=100){v.points=r()<.93?7:6;v.text='Touchdown! '+(v.points===7?'Kick is good':'Kick missed');switchSide(25)}
  else if(to<=0){v.side=1-side;v.points=2;v.text='Safety · two points to defense';switchSide(35)}
  else{
   v.text=loss&&style?'Sacked · '+yards+' yd':!complete&&!loss?'Incomplete pass':(style?'Catch':'Rush')+' · '+yards+' yd';
   if(to>=target){spot(to);v.text+=' · first down'}
   else if(down===4){v.text+=' · turnover on downs';switchSide(100-to)}
   else{s.down++;s.yard=to}
  }
 }
 s.score[v.side]+=v.points;v.offense=side;v.after=[...s.score];return v
}
function gridironFrame(s,ux,uz){
 const {play:v,beat:t}=s,{dir,wide,at,to,offense:off,kick}=v,run=easeBody(portion(t,.2,.794)),teams=[[],[]];
 const ft=y=>dir*(cl(y,-9,109)-50)*.7,flank=wide*(v.style?9.1:5.4),target=v.pick||v.complete||v.loss||kick?to:Math.min(100,at+15);
 function path(i,offense,b){
  const a=offense?[[v.style?-.71:-5.6,v.style?12:2.4],[-3.67,0],[0,0],[0,1.4],[0,-1.4],[0,2.8],[0,-2.8],[-.72,-14],[-.52,-7.2],[-1,6.5],[-1,-4.1]]:[[6,11],[3,-4],[1.6,.88],[1.7,-.86],[1.58,2.18],[1.8,-2.21],[3,4.16],[4,-14],[10,-6],[13,2],[7,-1.2]];
  let [u,z]=a[i],y=at+u;
  if(i===0){y=mix(y,target+(offense?0:1.08),b);z=mix(z,flank*wide+(offense?0:.68),b)}
  else if(i===1&&offense)y-=kick?b*4.1:v.style?b*1.9:-b*2;
  else if(i>=2&&i<=6){y+=b*(offense?1.66:1.13);z+=b*.48}
  else{y+=b*(i===7?12.8:i===9?7.51:i===10?3.2:6.74);z+=b*(i%2?-1.4:1.6)}
  const active=sin(PI*t)*(i===0?1:0);if(!offense&&i>6)z=mix(z,flank*wide+(i%2?4:-4),b*.47);
  return [y,z*wide,active]
 }
 for(let a=0;a<2;a++)for(let i=0;i<11;i++){
  const attacking=a===off,[y,z,active]=path(i,attacking,run),player=i===0&&a===0,fx=cl(ft(y)+(player?ux*active*.51:0),-41.21,41.21),fz=cl(z+(player?uz*active:0),-18.81,18.81);
  const p=worldField('stadium',fx,fz,.094),gait=sin(PI*portion(t,.14,.83))*(i>=2&&i<=6?.37:.97);
  teams[a][i]={...p,fx,fz,gait,pose:i===1&&attacking&&t<.4?'giving':i===0&&t>.72&&v.complete?'hands':'',yaw:Math.PI*(Number(dir>0)===Number(attacking)?1:0)}
 }
 const asPoint=(a,h=1.08)=>[a.fx,a.fz,h],lerp=(a,b,k,h=0)=>[mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k)+Math.sin(PI*k)*h];
 const qb=asPoint(teams[off][1],1.28),center=asPoint(teams[off][2],.68),recv=asPoint(teams[v.pick?1-off:off][0],1.35);
 let ball=lerp(center,qb,portion(t,.159,.246),.16);
 if(t>.329){const end=kick?[ft(kick==='field'?109:to),kick==='field'?(v.complete?.6:5.12):flank,kick==='field'?5.48:.26]:!v.complete&&!v.pick&&!v.loss?[ft(target+3),flank+1.5,.23]:recv;
  ball=lerp(qb,end,portion(t,.329,kick?.846:v.style?.69:.458),kick?9.7:v.style?3.87:.33)}
 const a=teams[0][0],ringTarget=worldField('stadium',cl(a.fx-ux*sin(PI*t)*.51+dir*1.4,-40,40),cl(a.fz-uz*sin(PI*t)+wide*2.39,-18,18),.139);
 return s.positions={teams,ball:worldField('stadium',...ball),ringTarget,ux,uz}
}
function gridironKit(f,side){
 const hat=side?'#34507b':'#ffb75b',h=f.height||1;
 oval(0,1.682*h,.035,.231,.17,.229,hat,8);box(0,1.735*h,-.147,.065,.044,.141,'#efefea');
 for(let k of [-1,1]){box(.191*k,1.576*h,.018,.06,.167,.193,hat);box(.229*k,1.368*h,0,.183,.158,.312,f.pal.shirt)}
}
function stadiumFans(s){
 const l=L.stadium,r=rng(s.f.seed+213),happy=s.play.points>0&&s.beat>.732;
 for(const side of [-1,1])for(let row=0;row<7;row++)for(const wing of [-1,1])for(let i=-10;i<=10;i++){
  if(r()<(s.f.mode==='practice'?.92:.44))continue;
  const x=l.x+side*(26+row*1.24),z=l.z+wing*16.2+i*1.3,y=.733+.57*row;
  const shirt=pickSeed(r,['#ff8731','#e6be78','#456bb0','#e9e4cd','#875a78']),skin=pickSeed(r,swatches.skin);if(!visible({x,z},2))continue;
  const jump=happy?Math.max(0,sin(worldTime*6+i*.4+row))*.35:0;tr(x,z,-side*PI/2,y+jump);
  box(0,.12,0,.34,.58,.27,shirt);box(0,.7,0,.232,.24,.23,skin);box(0,.9,.017,.24,.105,.248,'#30272e');if(happy)for(let a of [-1,1])link([a*.12,.62,0],[a*.31,.9+jump,0],.055,skin)
 }tr()
}
