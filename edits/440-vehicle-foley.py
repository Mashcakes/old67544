# Transients come from controls, physical contact, and the work step that
# actually ran. Never start a second crash just because both cars lost HP.
before(700,part('vehicleFoley440.js'))
edit(719,'return {init,volume,play,tick,','return {init,volume,play,tick,cue440,')
edit(719,'reset(){release439();','reset(){reset440();release439();')
edit(716,'motor439(c,T,active);','motor439(c,T,active);tool440(active,T);')
edit(719,' rack.geo=worldTime\n}', ' moving440(rack,road,a,d,cabin,reset,t);rack.geo=worldTime\n}')
edit(2105,"d.secure=!d.secure;toast(safetyName(c)","d.secure=!d.secure;Sound.cue440(d.secure?'clip':'release',c);toast(safetyName(c)")
edit(2105,'d.secure,v=>actionNow(()=>d.secure=v)',"d.secure,v=>actionNow(()=>{d.secure=v;Sound.cue440(v?'clip':'release',c)})")
edit(2105,'u.speed=0;u.gear=g;u.reverse=0;',"u.speed=0;if(u.gear!==g)Sound.cue440('select',c);u.gear=g;u.reverse=0;")
edit(2105,' d.off=!d.off;d.speed=0;'," d.off=!d.off;Sound.cue440(d.off?'off':'start',c);d.speed=0;")
edit(2842,"Sound.play('action');toast(!lessonFor(c)","Sound.cue440('start',c);toast(!lessonFor(c)")
edit(2842,"endParkAssist();setTurn(c,0);leftParked(c);shot95=boom108=null;Sound.play('action');", "endParkAssist();setTurn(c,0);leftParked(c);shot95=boom108=null;Sound.cue440('park',c);")
edit(2842,"p.a=angle(p,c);Sound.play('action');runAnim=0;", "p.a=angle(p,c);runAnim=0;")
edit(2842,"Sound.play('latch130')","Sound.cue440('open',c,{side})")
edit(2842,"Sound.play('shut130')","Sound.cue440('close',c,{side})")
for slot440,source440 in [(3052,'car()'),(2425,'c'),(2413,'a')]:
    edit(slot440,"Sound.play('horn')", "Sound.cue440('horn',"+source440+")")
edit(2863,'if(speed>1.1)patch435(c,hit,b);', '''if(speed>1.1){patch435(c,hit,b);hit.speed440=speed}
 if(speed<2.8&&abs(old)>3.9)Sound.cue440('graze',c,{hit,speed:abs(old)});''')
edit(2863,' const prior=c.hp;c.hp=cl(c.hp-damage,0,100);dent290', ''' const lamps=lampMask440(c),prior=c.hp;c.hp=cl(c.hp-damage,0,100);dent290''')
edit(2863,"if(dist(c,outside())<36){Sound.play('crash');puff(", '''if(dist(c,outside())<36){
  Sound.cue440('impact',c,{hit,other,speed:v});
  const broke=lampMask440(c)&~lamps;
  if(broke)Sound.cue440('lens',c,{hit,side:broke&5?-1:1});
  puff(''')
edit(2105,' c.bag385=c.hazards=true;c.pop385=worldTime;'," c.bag385=c.hazards=true;c.pop385=worldTime;Sound.cue440('bag',c);")
edit(2105,' if(v>=16)t.leak=Math.max(t.leak,.082+hit*.17);'," if(v>=16){if(!t.leak)Sound.cue440('leak',c,{side:i%2?1:-1});t.leak=Math.max(t.leak,.082+hit*.17)}")
edit(2105,"for(const t of w)if(!t.leak)t.air=1;saveTimer=38;hudTimer=0;Sound.play('ok');", "for(const t of w)if(!t.leak)t.air=1;saveTimer=38;hudTimer=0;Sound.cue440('pump',c);")
after(2105,'''function lampMask440(c){
 if(!c.panels290||c.hp>=100)return 0;
 let flag=0;for(let i=0;i<4;i++)if(brokenLight290(c,i>1,i%2?1:-1))flag|=1<<i;
 return flag
}''')