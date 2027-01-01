function edge689(g,text,x,y){
 g.save();g.lineJoin='round';g.lineWidth=2.5;g.strokeStyle='#060c18e0';g.strokeText(text,x,y);g.restore()
}
function hud689(o){
 const u=handUnit(),a=u.data,c=car(),on=phone361(),state=powerState673();
 const style=toggle('Translucent HUD',opt.glass689!==false,v=>{opt.glass689=v;putSettings();redraw(true)});
 const peek=()=>{closeAll();hudTimer=0;toast(opt.glass689?'Translucent HUD · Play & HUD':'Solid HUD · Play & HUD')};
 const current=c&&linked287(c)?(cord672(a,c)?'USB':'Wireless')+' · '+name287(u):'Not connected';
 return group371('Play & HUD','This setting applies to every life in this browser. Turn it off to restore the original solid panels.',style+action371(btn('View in game',peek,'small primary',false,'eye'),btn('HUD settings',()=>show('settings',{tab:'general'}),'small',false,'gear')))+
 group371('Phone readouts',esc(u.model.n)+' · '+(state||Math.floor(a.charge)+'%'),timeFact('Map',on?'Available':state)+timeFact('Driver mode',current)+timeFact('Driving Focus',a.quiet287?'Enabled':'Off')+timeFact('Free Life',G.parole.free?(on?G.score.toLocaleString():state):'Under supervision')+action371(jump685(o,'device','Active phone',()=>o.unit371=key686(u)),jump685(o,'player','Score & stats')))
}
