# Only the feeds use a production camera. Players retain their control view;
# an actual seat is still the spectator's eye and the free camera stays free.
after(2179,part('broadcast568.js'))
edit(286,'</style>',part('broadcast568.css')+'\n</style>')
edit(2179,'if(m.seat409)camera410(m,s,ball);else{','if(m.seat409)camera410(m,s,ball);else if(onAir568(m)&&!m.track)feed568(m,s,ball);else{')
edit(2179,' const carrier=grid?teams[s.play.offense??s.play.side][0]:null;', ''' if(!reel.free)return feed568(reel.lens568??={},s,ball,look);
 const carrier=grid?teams[s.play.offense??s.play.side][0]:null;''')
edit(2179,'if(personal&&t<.425)', 'if((personal||line568(s))&&t<.425)')
edit(2179,"if(id==='flagField'&&personal&&t<.42)","if(id==='flagField'&&(personal||line568(s))&&t<.42)")
edit(2179,' if(m.seat409&&seatKey410(m,k))return true;', ''' if(m.seat409&&seatKey410(m,k))return true;
 if(onAir568(m)&&(k==='h'||k==='v'||k==='c')){
  if(k==='h')m.clean410=!m.clean410;
  else{
   m.view568=m.track?2:m.view568===2?0:1;m.track=m.view568===1;
   m.operator568=null;m.tick68=null;m.x=null
  }
  hudTimer=0;matchHUD();return true
 }''')
edit(2179," const stamp=[f.id,s.index,m.track,decision,open,late,m.playing,", " if(onAir568(m))return signal568(el,m,s);\n const stamp=[f.id,s.index,m.track,decision,open,late,m.playing,")
edit(3116,"if(liveMatch()?.seat409)return matchInput('h');", "if(liveMatch()?.seat409||onAir568(liveMatch()))return matchInput('h');")
# Leave the PA and the player's coaching alone. Don't announce a future
# play or repeat the huddle after the ball has been snapped.
section(2179,' }else if(s.pitch)line=`${team} batting.'," return {tv,highlight,who,line,slot:",""" }else if(tv)line=booth568(s,team,key);
 else if(s.pitch)line=`${team} batting. ${s.count}, ${s.outs} out.`;
 else if(v.snap75)line=v.summary.replace('yd','yards').replace(' & ',' and ');
 else line=team+' possession. '+v.summary+'.';""")
edit(2179,"s.pitchNo||0,s.done?'end':'start'].join(':')", "s.pitchNo||0,s.done?'end':tv&&s.pitch&&s.switching<1?'sides':tv&&s.pitch&&s.beat>.405?'plate':tv&&v.snap75&&s.at>v.snap75?'snap':'start'].join(':')")
edit(2179,'r.kind565=id;', '''r.kind565=id;r.receiver568=base&&side!==s.play.side&&i===5;r.batter568=base&&!!a.atPlate;
 if(r.receiver568){
  const t=s.beat,k=easeBody(portion(s.switching,0.89,1))*(1-easeBody(portion(t,.43,.54)));
  r.squat565=Math.max(r.squat565,.89*k);r.bend-=.44*k;
  if(!r.grip368&&k>.02){r.catch=Math.max(r.catch,k);r.reach=Math.max(r.reach,k)}
 }''')
edit(2179,'pitcher.release68=sin(PI*portion(t,.148,.237));','pitcher.release68=sin(PI*portion(t,.148,.444));')
edit(2601,'if(pose?.helmet)riderHelmet(f,Y,pose);else{hair3(f,Y,sw,simple);roots241(f,Y,simple)}\nif(!simple&&!pose?.helmet&&f.hair!==-1)hairFinish(f,Y);', '''const kit568=sportRig68&&headgear568(f,Y,sportRig68);
if(pose?.helmet)riderHelmet(f,Y,pose);else if(!kit568){hair3(f,Y,sw,simple);roots241(f,Y,simple)}
if(!simple&&!pose?.helmet&&!kit568&&f.hair!==-1)hairFinish(f,Y);''')
