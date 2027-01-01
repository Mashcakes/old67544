"""Compare a witnessed incident with what an ordinary resident actually sees."""
from contactChecks515 import BOOT as SCENE
from cruiseChecks517 import BOOT as DRIVE
from cityChecks349 import open_city, browser, pl, errors


def incident():
    pg,q=open_city()
    try:
        q(SCENE)
        trial=q('''const a=G.people.nia,s=screenLabel,t=toast,b=banner,seen=[],messages=[];
        opt.bubbles=true;$('toast').replaceChildren();
        toast=(...args)=>{messages.push(args[0]);return t(...args)};
        banner=(...args)=>{messages.push(args[0]);return b(...args)};
        screenLabel=(...args)=>{if(args[0]===a)seen.push(args[2]);return s(...args)};
        let reply;
        try{
         arcadeAction();frame54(13);let e=G.local.log.at(-1);
         const initial=seen.length,unfiled=V.reports({tab:'alerts'});
         reply=[e.pending,!e.reported,!unfiled.includes('Assault'),!pendingReview(),!dispatchHint(),noticed518(a),initial>0];
         camYaw=PI;frame54(0);reply.push(seen.length===initial,!noticed518(a));
         frame54(135);const filed=V.reports({tab:'alerts'});
         reply.push(e.reported,!!G.heat,filed.includes('Assault'),!!e.statements.find(k=>k.filed),messages.length===0,!$('wanted').innerText,!$('helpbar').innerText.includes('Search'),seen.every(s=>s==='On the phone'),!gl.getError());
        }finally{screenLabel=s;toast=t;banner=b}
        [reply,messages,seen]''')
        assert all(trial[0]),trial
        trail=q('''scene515();let c=makeCar(12345,8,p.x,p.z-9,0,'#336699');police=[c];G.heat=2;
        const cue=()=>{updateHUD();return [noticed518(c),$('wanted').innerText.toLowerCase()]};let z=[cue()];camYaw=PI;z.push(cue());camYaw=0;G.cars.push(makeCar(12346,18,p.x,p.z-5,0,'#262626'));z.push(cue());z''')
        assert trail==[[True,'police car nearby'],[False,''],[False,'']],trail
        notice=q('''scene515();const stack=$('toast');stack.replaceChildren();toast('Paid at the counter');toast('Paid at the counter');let x=[stack.children.length===1,!stack.lastElementChild.wait513.length];
        toast('Wipers · slow');toast('Wipers · fast');let queued=stack.lastElementChild.wait513;
        x.push(queued.length===1,queued[0]?.m.textContent==='Wipers · fast',!fresh518(queued[0],performance.now()+1600),!fresh518({...queued[0],owner:G.people.nia},performance.now()));
        toast('Officer: “Stay here.”','var(--red)');toast('Paid at the counter');readStreet518();x.push(stack.children.length===1,$('wanted').textContent.startsWith('Officer:'),$('wanted').getAttribute('role')==='alert');lines637=[];
        scene515();let e=changeHeat(1,'Assault',{statements:[]});x.push(!e.reported,!caseHistory().includes('No eyewitness report'),!V.reports({tab:'alerts'}).includes('Assault'),!gl.getError());x''')
        assert all(notice),notice
        print('PASS · sightline, turned back, bus occlusion, phone, hidden unfiled and visible filed event, no witness, queue and officer warning')
    finally:pg.close()


def layout(touch):
    pg,q=open_city(touch)
    try:
        q(DRIVE)
        q('''const d=mapUnit160();d.paired287=[key287(car())];d.project389=true;d.charge=93;pinLocation(L.orchard);closeAll();frame54(2);
        window.layout518=(cam=0)=>{camMode=cam;frame54(0);$('toast').replaceChildren();toast('You left your lights on. Check the battery before you start the car.','var(--gold)');
        const e=$('toast').firstElementChild;e.style.animation='none';const overlaps=[],r=a=>a?.getBoundingClientRect(),t=r(e);
        for(let id of ['status','rate','tr','helpbar','maneuver389','trip389','radar-btn','speed','cruise517','nav','stick','touch-buttons','state443','shortcuts','mood','street-caption']){
         let b=r($(id));if(!b||!b.width||getComputedStyle($(id)).visibility==='hidden')continue;
         if(Math.min(t.right,b.right)-Math.max(t.left,b.left)>1&&Math.min(t.bottom,b.bottom)-Math.max(t.top,b.top)>1)overlaps.push(id)
        }
        return [overlaps,t.left>=0&&t.top>=0&&t.right<=W&&t.bottom<=H,gl.getError()]};0''')
        sizes=([(320,568),(390,844),(559,705),(568,320),(640,360),(844,390),(818,542),(768,1024)] if touch else [(1366,800),(1280,720),(1024,640),(900,557),(815,510)])
        for w,h in sizes:
            pg.set_viewport_size({'width':w,'height':h});pg.wait_for_timeout(165)
            r=q('[layout518(0),layout518(1)]');assert r==[[[],True,0]]*2,(w,h,r)
        print('PASS ·',len(sizes)*2,'linked dashboard layouts', 'touch' if touch else 'desktop')
    finally:pg.close()

if __name__=='__main__':
    try:
        incident();layout(False);layout(True);assert not errors,errors
    finally:browser.close();pl.stop()
