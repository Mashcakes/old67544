# Time the field exchange, not a blend between the old ball and a second
# unsupported ball at the same spot. Keep the scorebook and city clock.
section(2179,'function fieldReturn415(', 'function active422(',part('diamond566.js')+'\n')
section(2179,' const wind368=sin(PI*portion(t,.016,.179));','function arenaTrees(',''' fielding75(attack,defense,rec,t);
 return play566(teams,v,rec,t,{fly,hit,ground,foul,dead,hitSide,landing,fielder,field})
}
''')
edit(2179,'  const go=i===fielder&&!dead?portion(t,.415,ground?.671:.77):0,wind=sin(PI*portion(t,.076,.275));','  const wind=sin(PI*portion(t,.076,.275));')
edit(2179,'  if(i===1&&ground){x+=.65*portion(t,.48,.72);z-=.48*portion(t,.48,.72)}','')
edit(2179,"defense.push(point63('diamonds',mix(x,landing.x,go),mix(z,Math.max(-29,landing.z),go),.064,go>0&&go<1?.91:0,!i&&wind>.12||go>.86||i===5?'reach':'',i===0?PI:i===5?0:null))", "defense.push(point63('diamonds',x,z,.064,0,!i&&wind>.12||i===5?'reach':'',i===0?PI:i===5?0:null))")
edit(2179,' const delivery=Math.min(rec.sec75*.383,4.35),contact=delivery+Math.min(rec.sec75*.16,rec.flight75);', ' const {delivery,contact}=clock566(rec);')
edit(2179,"const cue=dead?v.i?'Change of sides':'First pitch':beat>.856?'Back to the mound':rec.label==='Foul ball'&&beat>.676?'Catcher retrieves':", "const cue=dead?v.i?'Change of sides':'First pitch':beat>.405?afterContact566(rec,dt-contact):")
# A bat is guided by its handle rather than a detached second animation.
edit(2179,'r.target368=r.grip368?hand368(a,ball,r.yaw,f.height||1):null;', '''if(a.bat566)r.grip368=1;
 r.target368=r.grip368?hand368(a,a.bat566?.hand||ball,r.yaw,f.height||1):null;''')
section(2179,'  if(base&&a.atPlate&&t<.48){',"  if(id==='stadium'){kitMount565",'''  if(base)mitt566(a,rig,side===1-s.play.side,i,cast[side][i].height||1);
''')
# Some pitchers are still bending as the teams change; no bystander can
# take the ball from a lower fielder on the way past.
section(2179," if(id==='diamonds'){\n  const def=teams[1-v.side];",' const q=s.touch75,hoop='," if(id==='diamonds')return;\n")
edit(2179,'frame.ball=pass63(from.ball,frame.ball,k,Math.min(3,dist(from.ball,frame.ball)*.13));return frame', 'if(id!==\'diamonds\')frame.ball=pass63(from.ball,frame.ball,k,Math.min(3,dist(from.ball,frame.ball)*.13));return frame')
