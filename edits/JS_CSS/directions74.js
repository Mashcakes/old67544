function depart74(c){
 const q=on74(c),flow=cos(c.a-q.a)>0?1:-1,exit=roadLeg(EDGE,flow>0?7:-7,1);
 if(abs(q.r)>.5&&Math.sign(q.r)!==flow)return [];
 const distLeft=flow===1?length74-q.s:q.s,join=Math.min(27,distLeft);
 const path=[drivingPoint(c)];
 if(join>1){const end=linePos74(q.s+flow*join,flow);path.push(...guideCurve(c,end,end.cap))}
 for(const p of lanes74[flow])if((p.s-q.s)*flow>join+.05)path.push(p);
 const end=lanePoint(exit,9.25);path.push({...end,cap:10});
 return [{edge:exit,t:9.25,path,cost:pathMeters(path)}]
}
function roadRoute(a,b){
 if(!a||!b)return [];
 const qa=on74(a),qb=on74(b);
 if(!qa&&!qb&&(Math.max(a.x,b.x)>road(-6)||abs(a.z-b.z)<12.42*SPAN))return gridRoute74(a,b);
 const dir=qa?(a.a!=null&&p?.ride?(cos(a.a-qa.a)>0?1:-1):Math.sign((qb?.s??(b.z>road(0)?length74:0))-qa.s)||1):a.z<b.z?1:-1;
 const head={x:road(EDGE),z:road(-dir*7)},tail={x:road(EDGE),z:road(dir*7)};
 if(!qa&&!qb&&(dist(a,head)+dist(b,tail)>567||lightRide(car()||{type:0})))return gridRoute74(a,b);
 const out=qa?[]:gridRoute74(a,head);
 const from=qa?.s??(dir===1?0:length74),to=qb?.s??(dir===1?length74:0);
 for(const pt of lanes74[dir])if((pt.s-from)*dir>0&&(to-pt.s)*dir>=0)out.push(pt);
 if(!qb){out.push(tail);out.push(...gridRoute74(tail,b))}else out.push(b);
 return out
}