"""Contact, hand-off and on-foot ball regressions supplement leagueChecks.timeline."""
from cityChecks349 import open_city,browser,pl,errors

def sweeps():
    page,q=open_city()
    try:
        rows=q('''window.sweep368=id=>{const f=dayFixture(id),sec=seconds63(f),b=boxScore(f);let low=99,bad=0,up=0,wrong=0,max=0,held=0,jump=0,count=0;
          for(let v of b.plays){const span=v.to63-v.from63,steps=id==='diamonds'?360:174;let prior;
           for(let i=0;i<steps;i++){
            let s=phaseAt(f,(v.from63+span*i/steps)/sec),frame=sportFrame(s),ball=frame.ball;count++;
            if(!Number.isFinite(ball.x+ball.y+ball.z))bad++;low=Math.min(low,ball.y);
            if(prior&&id!=='diamonds')max=Math.max(max,Math.hypot(dist(prior,ball),prior.y-ball.y)*steps/span);
            prior=ball;
            if(v.snap75&&s.at/v.snap75>.86&&s.at/v.snap75<1){if(ball.y>.208)up++;if(frame.teams[v.offense??v.side].some(a=>cos(a.yaw)*v.dir>-.98))wrong++}
            if(v.snap75&&s.beat>.26&&s.beat<.323&&!v.kick){let a=frame.teams[v.offense??v.side][1];held++;if(a.grip368!==1||Math.abs(dist(ball,a)-.335)>.0001)bad++}
           }
           const cuts=v.drive75?v.moves75.flatMap(w=>[w.release,w.end]).map(t=>v.from63+t*v.drive75/.755):v.snap75?[v.from63+v.snap75,v.from63+v.snap75+v.release75]:v.pitches.map(w=>v.from63+w.from75);
           for(const time of cuts){const a=sportFrame(phaseAt(f,(time-.000001)/sec)).ball,b=sportFrame(phaseAt(f,(time+.000001)/sec)).ball;jump=Math.max(jump,dist(a,b),abs(a.y-b.y))}
          }return [id,count,low,bad,up,wrong,held,max,jump]};leagueIds.map(sweep368)''')
        floors=[.255,.169,.17,.253,.115,.205]
        for v,floor in zip(rows,floors):
            assert v[2]>=floor and not any(v[3:6]) and v[7]<59 and v[8]<.002,v
            if v[0] in ['flagField','stadium']:assert v[6]>50,v
        print('PASS ·',sum(r[1] for r in rows),'samples · six sports, no hover at scrimmage, QB contacts, both attacking directions, ball floors, release and pitch cuts')
        a=q('''const l=L.court,ball=casual368(l,[],true),a={...coords(ball),a:1,motion:.43},b={...coords(l),a:0};let max=0;for(let i=0;i<83;i++){let pos=coords(ball);worldTime+=1/60;casual368(l,i<40?[a,b]:[b],true);max=Math.max(max,dist(pos,ball))} [max<=.107,Math.abs(ball.y-.217)<.001,ball.owner==null,frame54()]''');assert a==[True,True,True,0],a
        print('PASS · a departing pedestrian cannot take the park ball to a distant player')
    finally:page.close()
if __name__=='__main__':
    try:sweeps();assert not errors,errors
    finally:browser.close();pl.stop()
