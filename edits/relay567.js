function preSnap415(s,ready,rest,previous){
 const v=s.play,d=dist(ready,rest),relay=d>5.7,t=s.at;
 const span=Math.min(v.snap75*.82,1.18+d/(relay?8.24:3.38));
 const lift=portion(t,.17,.61),place=portion(t,span-.4,span);
 const from={...rest,y:1.13},to={...ready,y:1.13};
 const airtime=relay?Math.min(1.95,span-1.01,.27+d/14.7):0;
 const carry=(span-1.01-airtime)*.5,reach=relay?cl(.5-13.4*airtime/(2*d),0,.43):.5;
 const release=.61+carry,land=release+airtime;
 const launch=pass63(from,to,reach),catcher=pass63(from,to,1-reach);
 const leftWalk=pass63(from,launch,easeBody(portion(t,.61,release)));
 const rightWalk=pass63(to,catcher,easeBody(portion(t,0,land)));
 const after=pass63(catcher,to,easeBody(portion(t,land,span-.4)));
 const travel=!relay?pass63(from,to,easeBody(portion(t,.61,span-.4))):t<release?leftWalk:t<land?toss566(launch,catcher,t-release,airtime):after;
 const ball=!previous||t>=span?{...ready,spotted368:true}:t<.61?pass63(rest,from,easeBody(lift)):t>span-.4?pass63(to,ready,easeBody(place)):travel;
 const open=easeBody(portion(t,span,v.snap75*.96)),go=easeBody(portion(t,relay?release+.17:span,v.snap75*.96));
 const a=mark415(ready,-4.78,-2.19*v.dir),b=mark415(ready,5.27,2.76*v.dir);
 const left=previous?mark415(relay?leftWalk:travel,-.384):mark415(ready,-4);
 const right=relay?mark415(t<land?rightWalk:after,.398):mark415(ready,2.42);
 const f=pass63(left,a,go),g=pass63(right,b,open);
 crew415(s,0,f,go>0&&go<1?a:ball,go>0&&go<1?.8:t>.61&&t<(relay?release:span-.4)?.72:0,previous?1-portion(t,relay?release:span-.16,relay?release+.16:span):0,previous?1-lift+(!relay?place*(1-go):0):0);
 crew415(s,1,g,open>0&&open<1?b:ball,open>0&&open<1?.7:relay&&reach&&t<span-.4?.61:0,relay?portion(t,land-.21,land)*(1-place):0,relay?place*(1-open):0);
 return ball
}