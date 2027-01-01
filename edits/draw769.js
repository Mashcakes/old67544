const empty769=new WeakSet();
const unlicensed769=k=>!!parts548[k]&&(moves[k].slot!=null||validTier()<moves[k].tier||!!foundGun664(k)&&!on652(mineGun664(k)||{at:''}));
function where769(k){
 if(gearAvailable(k))return p.armed&&locker().choice===k?'In hand':'On you';
 const gun=mineGun664(k);return gun?'Stored · '+whereIs652(gun):'Not carried'
}
function button769(k){
 const ready=gearAvailable(k),out=ready&&p.armed&&armedWeapon()===k;
 return btn(out?'Holster':ready?'Equip':'Not on you',()=>{
  if(out){toggleHolster();redraw(true)}else if(draw769(k))syncLook(true)
 },'small '+(out?'selected':'primary'),!ready,out?'check':'star')
}
function draw769(k){
 if(!gearAvailable(k)){toast('Take it out of storage first.');return false}
 if(p.down||p.ward||G.surrender||inFacility()||held339()||exchange||swimming()||surf.rescue||live134()||rolling710()){
  toast('You can’t use your hands right now.');return false
 }
 if(p.q[0]?.idle198)stand198();if(player552())stand552();
 if(p.q.length||onShift159()||liveMatch()||live128()||bout53()){toast('Stop the current activity to free your hands.');return false}
 if(car()&&parts548[k]?.long){toast('Step out to use a long gun.');return false}
 if(ui.length)closeAll();
 if(dialogue)endDialogue();if(deciding())respondTarget('leave');
 if(k!=='fists')empty769.delete(p);
 locker().choice=k;strike515=null;reloading548=null;handMotion=null;forgetHello();walkTarget=null;drag=null;
 p.armed=true;p.lastGest=worldTime-2;hudTimer=0;saveTimer=38;
 if(!car()&&camMode!==2&&!freeLook){camPitch=camMode===1?.236:.204;camZoom=1}
 if(parts548[k]){
  const t=item548(k);toast(moves[k].name+' · '+(t.left?t.left+' / '+t.reserve:'Empty')+(unlicensed769(k)?' · Unlicensed':''));
  // An officer has to see a public display. A sound alone never supplies a name.
  if(unlicensed769(k)&&!residing246(p.lot)&&!(G.cool['seen769_'+p.id]>now())){
   const o=G.officers.find(a=>!a.down&&!a.gone&&aware(a,p,p.lot,15));
   if(o){G.cool['seen769_'+p.id]=now()+.33;changeHeat(1,'Unlicensed firearm in public')}
  }
 }
 Sound.play('move');return true
}
