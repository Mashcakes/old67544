function drawCampusBlock(x,z,row,r){
 const navy='#224463',gold='#f6be6c',stone='#e0caaa',grass='#739565';
 tr();flat(x,.016,z,93,93,grass);flat(x,.038,z,10,96,stone);flat(x,.039,z,94,7,stone);
 for(let [id,,,,,j,dx,dz,w,d,h,face] of grounds){
  if(j!==row)continue;
  let l=L[id],X=x+dx,Z=z+dz,front=Z+face*d*.5;
  building(X,Z,w,d,h,'S',r,face,l);
  let plaza=front+face*1.32;
  flat(X,.054,plaza,w+2,5.2,stone);flat((X+x)*.5,.051,plaza,abs(X-x),4.1,stone);
  for(let s of [-1,1]){
   box(X+5.2*s,.26,plaza,1.15,5.62,1.08,stone);box(X+5.2*s,.05,plaza,1.44,.22,1.34,stone);box(X+5.2*s,5.9,plaza,1.63,.39,1.53,'#f5ded0');
   box(X+s*9.2,2.66,front+face*.6,1.56,Math.min(6,h-3),.16,navy);box(X+s*9.2,2.72,front+face*.7,1.56,.32,.17,gold,.3);
   const flagZ=front+face*.73;
   for(let k=0;k<4;k++)link([X+s*9.2+(k-2)*.305,5.7-k%2*.89,flagZ],[X+s*9.2+(k-1)*.305,5.7-(k+1)%2*.89,flagZ],.082,gold,.082,5,.6)
  }
  box(X,6.24,plaza,13,.51,3.46,stone);box(X,6.76,plaza,13.4,.21,3.8,navy);
  if(id==='college'){
   box(X,h,Z,9,8.1,9,'#a75d48');box(X,h+7.7,Z,9.7,.66,9.7,stone);tapered(X,h+8.3,Z,10,6.3,10,1,1,navy);
   for(let s of [-1,1]){let depth=Z+s*4.6;link([X,h+4.15,depth],[X,h+4.15,depth+.15*s],2.33,stone,2.33,20,.41);link([X,h+4.15,depth+.18*s],[X,h+5.71,depth+.18*s],.131,navy);link([X,h+4.15,depth+.18*s],[X+1.22,h+3.91,depth+.18*s],.144,navy)}
  }
 }
 tr();if(row===2){
  disc(x,.054,z,9,9,'#e0b484',24);disc(x,.055,z,7.42,7.42,navy,24);ring(x,.058,z,6.58,.25,gold,32,.2);
  for(let k=0;k<4;k++)quad(pt(x+(k-2)*1.96,.06,z-2.8+k%2*4.65),pt(x+(k-2)*1.96+.74,.06,z-2.8+k%2*4.65),pt(x+(k-1)*1.96+.74,.06,z-2.8+(k+1)%2*4.65),pt(x+(k-1)*1.96,.06,z-2.8+(k+1)%2*4.65),gold);
  for(let s of [-1,1])for(let side of [-1,1]){tree3(x+s*33,z+side*8,7,r);tree3(x+s*9,z+side*8,6,r);tr();streetBench(x+s*18,z+side*7,4.4,1.2,side)}
 }else{
  for(let id of ['court','pitch']){
   let {x:X}=L[id],basket=id==='court',a=basket?14:18,b=basket?8:11,white='#f6e4cb';
   flat(X,.051,z,a*2+3,b*2+3,basket?'#426684':'#3b8159');
   if(!basket)for(let k=-3;k<4;k++)flat(X+k*5.14,.054,z,5.14,b*2,k%2?'#549d64':'#488c5a');
   flat(X,.061,z,.15,b*2,white);ring(X,.063,z,3,.14,white,26,.09);
   for(let s of [-1,1]){
    let gx=X+a*s;
    flat(X,.062,z+b*s,a*2,.13,white);flat(gx,.062,z,.13,b*2,white);
    for(let v of [-1,1])flat(gx-s*2.5,.063,z+v*(basket?2.6:5.4),5,.14,white);
    flat(gx-s*5,.063,z,.14,basket?5.2:10.8,white);
    if(basket){
     flat(gx-s*2.5,.057,z,4.93,5.14,'#c17748');ring(gx-s*5,.064,z,2.58,.12,white,22,.04);
     propBounds(gx+s,z,.2,.2,4);cylinder(gx+s,.06,z,.09,3.93,navy);box(gx+s,3,z,.11,1.22,2.1,white);box(gx+s*.9,3.11,z,.12,.59,.91,'#f19c5d');ring(gx+s*.32,3.12,z,.46,.075,'#ff9247',13,.55);
    }else{
     for(let v of [-1,1]){propBounds(gx,z+v*3,.2,.2,2.56);cylinder(gx,.052,z+v*3,.1,2.51,white)}
     propBounds(gx+s*.95,z,1.17,5.78,1.81);
     box(gx,2.52,z,.18,.18,6.2,white);for(let v=-4;v<=4;v++)link([gx,2.5,z+v*.72],[gx+s*1.5,.068,z+v*.72],.019,white,.019,4);
    }
   }
  }
  for(let s of [-1,1])for(let i=0;i<4;i++)for(let [X,d,w,rise] of [[x-16,13.8,19,.52],[x+21,11.2,11,.44]]){
   const Z=z+s*(d+i*1.06),h=(i+1)*rise;box(X,0,Z,w,h,1.06,i===3?gold:navy);propBounds(X,Z,w,1.06,h)
  }
 }
}
function fieldMotion(){
 if(G.h<7||G.h>21)return;
 for(let id of ['court','pitch']){
  let l=L[id];if(!visible(l,24)||dist(l,p)>56)continue;
  let t=worldTime*.85+(id==='pitch'?0:2),ball=id==='court';tr();oval(l.x+sin(t)*5,ball?.31+abs(sin(t*4))*.98:.32,l.z+cos(t*1.4)*2,.23,.23,.23,ball?'#e5803b':'#eeeee1',7);
  for(let a of people())if(a!==p&&a.where===id&&!a.ride&&!a.lot&&!a.down&&!a.ward&&dist(a,l)<16&&dist(a,p)>3){let side=DEF[a.id].i%2?1:-1;a.target={x:l.x+side*5.4*sin(t+DEF[a.id].i),z:l.z+3.8*cos(t+DEF[a.id].i)};a.nextMove=worldTime+3}
 }
}