"""Union projects, follow-through and weather-sensitive social calendars."""
from filmChecks import city,browser,errors,pl


def run():
    a,q=city((390,845),True)
    try:
        assert q('''G.flags.rent=G.flags.motives=G.flags.biology=false;visitAt(L.commons);G.h=11.36;enterLot('commons');enrollUni('Business',false);show('union66');
        [Object.keys(G.uni.union.scores).length,$('panel').scrollWidth<=$('panel').clientWidth,dailySlots(1).filter(x=>x.key==='union66').length]''')==[7,True,1]
        a.get_by_role('button',name='Join table').tap()
        first=q('''frame54(295);[!!liveQuestion(),p.q[0].live.turn,G.uni.union.last]''');assert first==[True,0,0],first
        week=q('''let scores=[];for(let d=1;d<=7;d++){
          if(d>1){advance((d-1)*24+11.35-now(),p);closeAll();visitAt(L.commons);enterLot('commons');closeAll();runUnion66(unionDay66())}
          const f=unionDay66();let n=0;while(!ui.length&&p.q.length&&n++<880){if(liveQuestion())replyInScene(p.q[0].live.match);simulate(.05)}
          scores.push([f.k,G.uni.union.grade,G.uni.union.last,joinReady66(f)])
        }[scores,reload54(),Object.values(G.uni.union.scores),gl.getError()]''')
        assert len(set(x[0] for x in week[0]))==7 and all(x[1:]==[3,i+1,False] for i,x in enumerate(week[0])),week
        assert week[1:]==[0,[4]*7,0],week
        cup=q('''G.uni.society.chapter='commons';housePoints66(G.uni,'commons',75);advance(24,p);let w=G.uni.union;[w.week,w.wins,Math.max(...Object.values(w.scores)),reload54(),G.uni.union.wins]''');assert cup==[1,1,0,0,1],cup
        assert q('''G.h=18;G.weather='Clear';const arr1=nightsOn(),double=Array.from({length:28},(_,i)=>nightsOn(G.day+i,false)).some(a=>new Set(a.map(e=>e.id)).size<a.length);
        const stable=JSON.stringify(arr1)===JSON.stringify(nightsOn());G.weather='Rain';[stable,double,nightsOn().some(e=>L[e.id].pool)]''')==[True,False,False]
        print('PASS · Union hour, seven projects, weekly cup, reload, venue & rain checks',flush=True)
        assert not errors,errors
    finally:a.close()


if __name__=='__main__':
    try:run()
    finally:browser.close();pl.stop()