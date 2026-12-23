"""Mobile inspection framing. Exercises service()'s impact fixture on both
sides of body repair. The test bridge and pixel sampling are local to check.py.
Run with python3 -B edits/inspectionChecks450.py after assembly.
"""
from cityChecks349 import open_city, errors, pl, browser


SETUP = '''G.flags.accidents=true;G.flags.rent=G.flags.autonomy=G.flags.motives=G.flags.biology=false;G.h=12;
window.dent450=(id)=>{
 const c=G.cars.find(c=>c.own);Object.assign(c,lanePoint(roadLeg(-6,2,1),35),{type:id,s:0});repair290(c,100);
 Object.assign(p,sideSpot(c,-1));worldTime+=3;
 impact(c,27,{nx:0,nz:1,point435:{...localPoint(c,-.87,1.36),width:.2}});worldTime+=2;
 impact(c,23,{nx:-1,nz:0,point435:{...localPoint(c,-.66,2),width:.34}});worldTime+=2;
 show('inspect437',{id:c.id,part:0});return c.hp<100&&!!c.panels290&&atWorkshop(c)
};
window.sweep450=()=>{
 const cv=$('spin437'),out=cv.getContext('2d'),draw=out.drawImage,lab=lab209,d=lab.buffer;
 const car=G.cars.find(v=>v.id===current().arg.id),box=cv.getBoundingClientRect();
 const k=Math.max(box.width/lab.width,box.height/lab.height),dx=(box.width-lab.width*k)/2,dy=(box.height-lab.height*k)/2;
 const buttons=[-1,1].map(v=>$('view437'+v).getBoundingClientRect());
 const fit=[...cv.parentElement.querySelectorAll('.badge437,span,button')].every(n=>{
  const a=n.getBoundingClientRect();return a.left>=box.left&&a.right<=box.right&&a.top>=box.top&&a.bottom<=box.bottom
 });
 const l=buttons[0].right-box.left,r=buttons[1].left-box.left,t=buttons[0].top-box.top,b=buttons[0].bottom-box.top;
 let source=Infinity,edge=Infinity,gap=Infinity,M,seen=0;
 // Read the production draw transform; transparent pixels include the floor
 // shadow, which the inspection paints independently of the vehicle.
 out.drawImage=function(...a){M=this.getTransform();return draw.apply(this,a)};
 try{
  for(const yaw of [2.526,-2.526,.617,-.617,1.586,-1.586,...Array.from({length:12},(_,i)=>i*PI/6)]){
   M=null;inspectFrame437(out,car,yaw);if(!M||cv.hidden)throw Error('Missing vehicle');let n=0;
   for(let j=3;j<d.length;j+=4){if(!d[j])continue;
    const x=(j>>2)%lab.width+.5,y=Math.floor((j>>2)/lab.width)+.5;n++;
    const u=dx+k*(M.a*x+M.e),v=dy+k*(M.d*y+M.f);
    source=Math.min(x,y,lab.width-x,lab.height-y,source);
    edge=Math.min(edge,u,v,box.width-u,box.height-v);
    if(v>t&&v<b)gap=Math.min(gap,u-l,r-u)
   }
   if(n>1000)seen++
  }
 }finally{out.drawImage=draw}
 return [fit,fit349(),seen,source,+edge.toFixed(2),+gap.toFixed(2),gl.getError()]
};0'''


def framing():
    page, q = open_city(True)
    panel = page.locator('#panel')
    def tap(name):
        panel.get_by_role('button',name=name,exact=True).first.tap()
    try:
        q(SETUP)
        for model in (0,11):
            for width,height in ((320,568),(375,812)):
                page.set_viewport_size({'width':width,'height':height})
                page.wait_for_timeout(225)
                assert q(f'closeAll();dent450({model})')
                for side,title in ((2,'Left'),(1,'Rear'),(3,'Right'),(0,'Front')):
                    tap(title)
                    assert q('current().arg.part')==side
                tap('Rotate right');page.wait_for_timeout(180)
                orbit=q('current().arg.orbit')
                tap('Rotate left');page.wait_for_timeout(190)
                assert q('current().arg.orbit')!=orbit
                for fixed in (False,True):
                    if fixed:
                        assert q('let c=G.cars.find(c=>c.own);repair290(c,100);redraw();!c.panels290&&c.hp===100')
                    stats=q('sweep450()')
                    assert stats[:3]==[True,0,18] and min(stats[3:6])>=2 and stats[6]==0,(model,width,fixed,stats)
                    print('PASS ·',model,width,'repaired' if fixed else 'damaged','· 18 angles, min edge / arrow clearance:',stats[4:6],flush=True)
    finally:
        page.close()


if __name__=='__main__':
    try:
        framing();assert not errors,errors
    finally:
        browser.close();pl.stop()
