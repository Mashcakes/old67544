// Tempo, reach, spring, arms, side travel, foot spacing, inclination.
Object.assign(walkStyles,{
 brisk749:['Brisk',1.127,.926,.87,1.19,.52,-.014,.051],
 coast749:['Saunter',.884,1.083,.76,.78,1.61,.024,-.044],
 glide749:['Gliding',.972,1.026,.46,.626,.65,-.033,-.016],
 sport749:['Athletic',1.069,1.098,1.32,1.29,.93,.003,.048],
 sure749:['Sure-footed',.96,.943,.67,.832,1.21,.057,.029]
});
Object.assign(gestureNames,{nod749:'Nod & half-wave',warm749:'Welcoming'});
const paces749={jog:'Jog',walk:'Walk'};
const walks749=f=>({auto:'Automatic · '+walkStyles[naturalWalk(f)][0],...Object.fromEntries(Object.entries(walkStyles).map(([k,v])=>[k,v[0]]))});
function habit749(f){
 const [order,out,active,play]=f.personality,work=f.background;
 if(['repair','shipping','horticulture','animalCare'].includes(work))return 'sure749';
 if(['recreation','team','lifeguard','cycling'].includes(work))return 'sport749';
 if(['service','barista','kitchen','courier','housekeeping','dispatch'].includes(work)||order>6&&active>=6)return 'brisk749';
 if(f.trait==='athlete'&&active>4)return 'sport749';
 if(['carer','stage','alterations','lodging'].includes(work)||order>5&&out<5&&f.patience>=5)return 'glide749';
 if(['maker','backstage','broadcast'].includes(work)&&active<7||play>5&&active<5&&out>4)return 'coast749';
 if(f.trait==='dockhand'&&order>4)return 'sure749';
 return ''
}
// Actor-bound, short-lived glances. A turn of the eyes or shoulders must
// never turn the controller, change visibility tests or survive a reload.
const cues749=new WeakMap(),actors749=new WeakMap();
function notice749(a,q,kind,length){
 if(!a?.f||a.down||a.ride||a.dead||a.seated||!q||!Number.isFinite(q.x+q.z))return;
 cues749.set(a,{kind,yaw:angle(a,q),start:worldTime,length,lot:a.lot})
}
function horn749(a,q){
 const f=a.f,near=dist(a,q)<3.1+(f.sensitivity??5)*.27;
 const wave=a!==p&&!near&&(f.personality?.[1]??5)>6;
 notice749(a,q,near?'brace':wave?'wave':'look',1.75);
 return wave?'wave':'listen'
}
function carriage749(f,yaw,act,phase,m,g,demo,preview){
 const a=preview?null:actors749.get(f),cue=a&&cues749.get(a);
 const elapsed=cue&&cue.lot===a.lot?worldTime-cue.start:-1,live=elapsed>=0&&elapsed<cue.length;
 if(act==='hands'&&(!live||a===p||cue.kind!=='brace')||!['','preview','wave','listen','talk','laugh','hands'].includes(act))return null;
 const step=easeBody(m/.48),walk=1-easeBody(portion(m,.63,.89)),rest=1-step;
 const style=f.personality?gestureStyle(f):'steady',energy=(f.expressive??5)/10,open=(f.personality?.[1]??5)/10;
 const id=(f.height||1)*13+(f.carriage??50)*.073+(f.name?.length||0)*1.72;
 const time=realTime+id,soft=calm95.matches?.43:1;
 const mood=a&&faceCache.get(a)?.m.e,bio=a&&G?.flags.biology?a.bio:null;
 const tired=demo==='tired'?1:Math.max(mood==='tired'?.58:0,cl((44-(bio?.stamina??100))/40,0,1),cl((36-(a?.need?.energy??100))/32,0,1));
 const rain=!preview&&a&&!a.lot&&G?.weather==='Rain'?.68:0;
 const stress=Math.max(cl(((bio?.stress||0)-50)/48,0,1),mood==='worried'||mood==='tense'?.66:0);
 const heavy=a&&burden652.p===a?cl(burden652.r-.67,0,.78):0;
 const beat=sin(phase+PI*(.5-contact383(m))),breath=sin(time*(1.29+energy*.47)),bias=sin(id)>0?1:-1;
 const social=act==='talk'||act==='listen'||act==='wave'||act==='laugh';
 const startle=demo==='startle',t=startle?mod(realTime-(current()?.arg.at749||0),3.26)-.12:elapsed;
 const length=startle?1.97:cue?.length||0,watch=(startle||live)?easeBody(t/.23)*easeBody((length-t)/.53):0;
 const brace=(startle||cue?.kind==='brace')?soft*easeBody(t/.14)*easeBody((Math.min(1.18,length)-t)/.86):0;
 const look=watch*(startle?.94:cl(ad(yaw,cue?.yaw??yaw),-1.08,1.08));
 const nod=act==='listen'||act==='wave'&&style==='nod749'?(.5+.5*sin(time*2.91))**5:0;
 const glance=social?0:sin(.83*time)*(.5+.5*cos(1.27*time))**4;
 const sway=soft*(walk*(rest*.029*sin(time*.88)+step*.021*g[5]*cos(phase-.15))-.043*brace*bias);
 const lean=walk*(tired*.103+stress*.044+rain*.058+heavy*.079+rest*.009*breath)+.023*nod-.135*brace;
 const twist=soft*(step*beat*(.049+.047*g[4])*(1-.34*tired)+look*.24+rest*.026*sin(time*.98));
 const gaze=soft*(look*.65+(1-watch)*glance*(.12+open*.18)*walk+(social?.053*sin(time*1.8):0));
 const pitch=soft*(.159*tired+.052*rain+.109*nod+.018*breath-.085*brace+(act==='laugh'?-.102+.054*sin(time*8):0));
 return {time,style,energy,open,step,walk,rest,beat,sway,lean,twist,gaze,pitch,tired,stress,brace,blink:t>.07&&t<.2,
  lift:cl(.84+.21*g[3]-.14*tired+.12*rain-.09*heavy,.69,1.21),swing:walk*step*(1-.4*tired-.21*heavy),bias}
}
function shoe749(v,foot,knee,hip,f){
 // This adjustment only touches a swinging leg, never a planted sole.
 if(!v.walk||!v.step)return;
 const floor=f.shoes===bare458?.117:.109;
 foot[1]=floor+(foot[1]-floor)*mix(1,v.lift,v.walk);
 foot[3]=cl(foot[3],-(foot[1]-floor)*3.2,(foot[1]-floor)*3.85);
 if(v.walk===1)leg527(knee,foot,hip+.018)
}
function arm749(v,f,act,s,e,h,bob,x){
 const {style,time,energy,bias,brace}=v;
 if(act==='talk'||act==='wave'){
  const wave=act==='wave';gestureHands(f,s,h,e,bob,time,wave);
  if(!wave||s>0){
   if(style==='nod749'){h[1]-=wave?.136:.113;h[0]*=.9;h[2]*=.91;e[0]*=.9;e[1]-=.066}
   if(style==='warm749'){h[0]+=s*(.062+.034*sin(time*4));h[1]+=.033+.043*sin(time*5.3);e[0]+=s*.042}
   if(wave||s>0||style==='open'||style==='quick'||style==='warm749')return
  }
 }
 if(act==='laugh'){h[1]=bob+1.13+.078*sin(time*7+s);h[2]=-.27;return}
 const swing=v.swing*(.018+.041*energy),settle=v.rest*(.5+.5*sin(time*1.18+s));
 e[0]+=s*(.019*settle+.024*v.stress);h[0]+=s*(.026*settle-.039*v.swing);
 e[2]+=s*swing*v.beat;h[2]+=s*swing*1.32*v.beat-.032*settle;
 h[1]+=v.swing*(.046+.029*s*bias)*(.5+.5*v.beat*s)+.034*settle+.078*v.stress;
 if(brace>0){
  const raised=s===bias?1:.58+.26*energy;
  e[0]=mix(e[0],x*1.29,brace);e[1]=mix(e[1],1.13+bob+.116*raised,brace);e[2]=mix(e[2],-.185,brace);
  h[0]=mix(h[0],s*.231,brace);h[1]=mix(h[1],1.083+bob+.393*raised,brace);h[2]=mix(h[2],-.368,brace)
 }
}
