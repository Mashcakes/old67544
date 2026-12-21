function commit215(g,o,close=true){
 const c=car();if(!c||roadTrip()!==g)return;
 const mode=g.kind==='gps'&&o.mode==='auto'?'auto':'focus';
 const reason=driveRestriction(c,mode);if(reason)return toast(reason);
 const limit=cl(o.limit,8,mode==='auto'||g.kind!=='gps'?56:108);
 const changed=g.mode!==mode||g.limit!==limit;
 if(changed){
  if(g.mode!==mode)g.used90=attentionDebt90();
  Object.assign(g,{mode,limit,load90:null,refresh90:0,scan162:0,lastPace:'',caution:0});
  driving.limit=limit;driving.speed=0;g.urgency=urgency60(c,g);
  // Keep the same path, current turn and safe clearance when changing pace.
  if(g.pass162)g.pass162.limit=Math.min(g.pass162.limit,paceTarget60(g,c));
  g.notice=roadName(g)+' · '+pace60(g).name;hudTimer=0
 }
 if(close){closeAll();resetKeys();if(changed)toast(roadName(g)+' · '+pace60(g).name+' · '+speedText(cap90(g))+' cap')}
}
