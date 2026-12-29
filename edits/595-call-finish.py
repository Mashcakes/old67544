before(2423,part('finish595.js'))
def swap595(old,new,count=1):
    hit=[n for n,row in enumerate(src) if old in row];assert len(hit)==1 and src[hit[0]].count(old)==count,(hit,old[:70])
    src[hit[0]]=src[hit[0]].replace(old,new)
# The player's shift: shared crew, stretcher, camera and three real phases.
swap595("{shift316(t,c,s,dt);return}","{shift595(t,c,s,dt);return}")
swap595("v.c=c;v.q.phase=loaded?t.hold316?4:3:t.hold316?2:0;","v.c=c;v.q.phase=loaded?t.hold316?4:3:t.load595?2:t.hold316?1:0;")
swap595("g.task.hold316=num(t.hold316,0,0,8);","Object.assign(g.task,{hold316:num(t.hold316,0,0,90),load595:t.load595===true,care595:int(t.care595,0,0,2),arrive595:num(t.arrive595,0,0,9999)});")
swap595(" for(const v of runs201.values()){\n  const {q,c,a}=v;if(q.phase===3||a!==p&&"," const shift595v=job595();\n for(const v of shift595v?[...runs201.values(),shift595v]:runs201.values()){\n  const {q,c,a}=v;if(q.phase===3||a!==p&&")
swap595("if(runs201.size)rescueMesh201();","if(runs201.size||!watching&&G.task?.type==='medical')rescueMesh201();")
swap595("if(!watching&&myCall201()&&!waiting556())return rescueCamera201(myCall201());","if(!watching&&myCall201()&&!waiting556())return rescueCamera201(myCall201());if(!watching&&camMode!==1&&onScene595())return rescueCamera201(onScene595());")
# Time beside the patient is care, not lateness. Nobody fails with a patient aboard.
swap595("let t=G.task;if(!t||p.lot)return;t.elapsed+=dt;","let t=G.task;if(!t||p.lot)return;const care595=t.type==='medical'&&(t.hold316>0||t.i===t.steps.length-1);if(!care595)t.elapsed+=dt;")
swap595("if(t.time&&t.elapsed>=t.time){","if(t.time&&t.elapsed>=t.time&&!care595){")
swap595("if(waiting556())return prompt201(myCall201());if(p.q[0]?.idle198)","if(waiting556())return prompt201(myCall201());{const pick=prompts595();if(pick)return pick}if(p.q[0]?.idle198)")
# The player's stay: cleared, signed out, out through reception.
swap595("  resumeCitizen(k,'clinic');if(me){banner('Discharged','Supplies continue automatically.');","  if(me&&clear595(m,sleeping===p&&!p.q.length))continue;\n   resumeCitizen(k,'clinic');if(me){banner('Discharged','Supplies continue automatically.');")
swap595(" const r=mind202(p),m=careOf(p),talk=r.visit<=now()-3;\n if(suite202())return"," const go595=wardKeys595();if(go595)return go595;\n const r=mind202(p),m=careOf(p),talk=r.visit<=now()-3;\n if(suite202())return")
swap595(" if(!onWard202())return false;\n runAnim=0;walkTarget=null;"," if(!onWard202())return false;late595();if(!onWard202())return false;\n runAnim=0;walkTarget=null;")
swap595("if(p.ward&&careOf(p)?.stay&&!detained(p)&&!myCall201())medicalRoom(p);","if(p.ward&&careOf(p)?.stay&&!detained(p)&&!myCall201())medicalRoom(p);else if(p.ward&&careOf(p)&&!careOf(p).stay&&!detained(p)&&!myCall201())resumeCitizen(personalId(),'clinic');")
swap595("else advance(h,p);\n if(!G.over&&inFacility())saveGame(AUTO,true)","else advance(h,p);\n if(!G.over&&m&&!d&&!inFacility()&&!ui.length)show('leave595',{done:true,m});\n if(!G.over&&inFacility())saveGame(AUTO,true)")
swap595("const facilityPanel=id=>['facility',","const facilityPanel=id=>id==='leave595'&&!detained(p)||['facility',")
_n=next(n for n,row in enumerate(src) if 'function rise202(stand){' in row)
assert src[_n].count("function rise202(stand){\n const m=careOf(p);if(!m?.stay||")==1
src[_n]=src[_n].replace("function rise202(stand){\n const m=careOf(p);if(!m?.stay||","function rise202(stand){\n const m=careOf(p);if(!m?.stay&&!m?.ready595||")
swap595("function roomMenu202(){\n","function roomMenu202(){\n if(careOf(p)?.ready595&&!suite202())return V.leave595({});\n")
