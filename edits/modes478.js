// Drive modes. Left Shift is Easy drive (477). Right Shift is the car's own
// sport setting where it has one, named as its maker names it, or a tuner map
// on a car that has been modified far enough to have one. The two exclude
// each other; with both off the car is in Normal and the pedal is direct.
// Trucks get Tow/Haul in real life, not a sport button, and so here.
const sportNames478={2:'Sport',6:'S',8:'Pursuit',10:'R Mode',13:'Sport Plus',14:'Sport+',15:'Sport',16:'Track',19:'Sport',20:'A Mode',27:'Overdrive',28:'Sport',30:'Track',32:'PWR',33:'Dynamic',34:'Sport',35:'Track',36:'Sport',38:'Sport',39:'Track',42:'Sport',43:'Sport',44:'+R',45:'Sport Plus',47:'S#',48:'Sport',49:'Sport'};
const haul478=new Set([4,5,29,40,7,31]);
function sport478(c){
 if(!c||footPowered(c)||lightRide(c)||c.type===18||c.type===11)return '';
 if(sportNames478[c.type])return sportNames478[c.type];
 const u=c.build||{},m=c.mods||{};
 return (c.tune||0)>=2||(m.engine||0)>=2||(u.power||0)>=2||(u.trans||0)>=2?'Tuner':''
}
const sporty478=c=>!!c&&c.build?.mode==='sport'&&!!sport478(c);
function modeName478(c){
 if(!c||footPowered(c))return '';
 if(limiterOn()&&!sporty478(c))return 'EASY';
 const m=rig(c).mode;return m==='sport'&&sport478(c)?sport478(c).toUpperCase():m==='eco'?'ECO':'NORMAL'
}
function switchSport478(){
 if(!atWheel())return;
 const c=car(),name=sport478(c),u=rig(c);
 if(!name){
  Sound.play('move');
  return toast(footPowered(c)||lightRide(c)?'No drive modes on this one.':haul478.has(c.type)?CAR[c.type].n+' has Tow/Haul, not a sport mode. A stage 2 tune adds one.':CAR[c.type].n+' has no sport mode. A stage 2 engine tune adds one.','var(--gold)')
 }
 if(u.mode==='sport'){u.mode='normal';toast(name+' off · Normal','var(--gold)')}
 else{u.mode='sport';p.limiter=false;toast(name+' on · sharper pedal, gears held, more fuel · Easy drive off','#ff9d6b')}
 hudTimer=0;saveTimer=38;Sound.play('move')
}
// A car without the setting cannot be left in it by an old save or a swap.
function settle478(c){if(c.build?.mode==='sport'&&!sport478(c))c.build.mode='normal'}
