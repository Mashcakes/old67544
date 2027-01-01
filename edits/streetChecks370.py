"""Test the actual city meshes, collision coordinates, launcher and device power state."""
from cityChecks349 import open_city,browser,errors,pl

def street():
    pg,q=open_city()
    try:
        a=q('''rate=0;const plates=[...FACE87.values()].flat().filter(f=>f.l.plate370),bad=plates.filter(f=>{const a=f.l.plate370;return !(a.wide+.08<2*f.w&&a.high>.45&&a.bottom>3.22&&a.bottom+a.high+.065<f.h-.24)});
        let signs=blocks.filter(l=>l.retail357),test=signs.filter((l,i)=>signs.findIndex(t=>t.template===l.template&&t.front185?.face===l.front185?.face)===i);
        let render=test.every(l=>{visitAt(l);return !frame54()});[plates.length,plates.filter(f=>f.l.retail357).length,signs.every(l=>l.plate370),bad.length,render,test.length]''')
        # The workshops now draw dedicated shopfronts instead of generic fascia.
        assert a[:5]==[560,453,True,0,True],a
        bays=q('''shops646.filter(id=>L[id].bay701?.doors.length===2&&citySigns.some(s=>s.id===id)&&!L[id].plate370)''')
        assert set(bays)=={'paint','service','addr245','addr365','addr433'},bays
        print('PASS · 560 fascia bounds, 5 workshop fronts, all 453 retail signs,',a[5],'template/face render checks')
        a=q('''let good=0;const x=center(L.park.i),z=center(L.park.j);visitAt(L.park);for(let i of [-1,1])for(let j of [-1,1]){
         const a=seatPose370(x,z,i,j);tr(a.x,a.z,a.yaw);const [bx,,bz]=pt(0,0,.33),[fx,,fz]=pt(0,0,-1.19),[endX,,endZ]=pt(1.34,0,0);tr();
         if((a.x-bx)*(x-a.x)+(a.z-bz)*(z-a.z)>3&&solid(a.x,a.z,.15)&&solid(endX,endZ,.15)&&!solid(fx,fz,.28))good++
        }[good,frame54()]''');assert a==[4,0],a
        print('PASS · four backs face away from fountain, seat ends collide, clear at front')
    finally:pg.close()

def desktop():
    pg,q=open_city();panel=pg.locator('#panel');pg.set_default_timeout(6500)
    def hit(name):panel.get_by_role('button',name=name,exact=True).first.click()
    try:
        a=q('''enter349('home');window.lit370=()=>display370(desks300()[0],handUnit(true));const dark=!lit370();show('computer');[dark,lit370(),fit349(),frame54()]''');assert a==[True,True,0,0],a
        hit('Applications');search=panel.get_by_role('searchbox',name='Find applications');search.fill('not an app');assert panel.locator('#none270').is_visible();search.fill('health');search.press('Enter');assert q("!!$('windowPane83').querySelector('.mercy367')&&lit370()")
        hit('Applications');hit('Shut down');a=q('''let blank=!lit370(),k=reload54(),f=desks300()[0],off=handUnit(true).data.off370;let action=deskButtons300(f).includes('Turn on');use300(G.modern.pc,'open',f);drain349();let on=lit370();desks300()[0].condition=0;[blank,k,off,action,on,!lit370(),frame54()]''');assert a==[True,0,True,True,True,True,0],a
        a=q('''closeAll();desks300()[0].condition=100;let s=G.modern,home=s.desks.harbor;home.place300='shelf';const rows=[];
        for(let id of ['trail','pro','grove','dash']){const d=s.desks[id]=loadMachine({},true);d.place300='desk:home:0';s.pc=id;show('computer');current().arg.start83=true;redraw();let f=desks300()[0];let v=lit370()&&!!$('seek270')&&!!$('panel').querySelector('.shut370')&&!fit349();closeAll();rows.push(v&&!lit370()&&!frame54());d.place300='shelf'}
        s.pc='harbor';home.place300='desk:home:0';const other=s.desks.dash;other.place300=home.place300;const desk=desks300()[0];const uiTask={station:desk,elapsed:1,live:{pc269:'harbor'}};p.q.push(uiTask);rows.push(lit370()&&!display370(desk,handUnit(true,'dash')));p.q.pop();rows''');assert all(a),a
        print('PASS · OS search, shutdown, save, power on at desk, broken screen, work light isolated on a two-device desk, four OS families')
    finally:pg.close()

if __name__=='__main__':
    try:street();desktop();assert not errors,errors
    finally:browser.close();pl.stop()
