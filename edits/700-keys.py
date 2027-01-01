# One ignition check for street entry, home garage, and inventory changes
# at the wheel. Bypass is a purely fictional rhythm cue, not a real procedure.
before(2423,part('keys700.js'))
span695('function keyless652(c){','function lockedOut652()', '''function keyless652(c){
 if(!needs700(c)||access700(c))return false;
 if(engine652(c))toast('No keys to this car on you.','var(--gold)');
 show('key700',{c});return true
}
''')
unique690("function sitIn(c){\n if(rising512(p))return;", "function sitIn(c){\n if(rising512(p))return;\n if(engine652(c)&&keyless652(c))return;\n if(pass700.get(c)?.who===p)pass700.get(c).seated=true;")
unique690("function stepOut284(c,pt){", "function stepOut284(c,pt){\n pass700.delete(c);")
unique690("function leaveGarage70(c,drive,pool=false){", "function leaveGarage70(c,drive,pool=false){\n if(drive&&c?.own&&needs700(c)&&!access700(c))return show('key700',{c,home:true});")
unique690('function drive(c,dt,fw,lr){', '''function drive(c,dt,fw,lr){
 if(c.own&&engine652(c)&&c===car()&&!access700(c)){
  // Never strand a moving car in traffic when an item changes slots. The
  // engine coasts to rest before requiring a key to set off again.
  if(abs(c.s)<.15){c.s=0;if(driving)driving.off=true;
   if(abs(fw)>.1&&!ui.length)keyless652(c);return}
  fw=0;cruiseOff();c.s-=Math.sign(c.s)*Math.min(abs(c.s),dt*2.5)
 }''')
unique690("if(u.id==='bay658')bind658();", "if(u.id==='bay658')bind658();if(u.id==='pulse700')bind700(u.arg);")
unique690(' if(why)return h+sheet501(c);', ' h+=debug700(c,quick);\n if(why)return h+sheet501(c);')
edit(286,'</style>',part('keys700.css')+'\n</style>')
