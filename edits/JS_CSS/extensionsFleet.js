for(let k=0;k<22;k++){
 let west=k%2,ix=west?EDGE+k%3:int(rr(0,8)),iz=west?int(rr(0,8)):EDGE+k%3,d=west?2:1,a=d*PI/2;
 let t=localPoint({x:road(ix),z:road(iz),a},3.25,-rr(15,92)),type=k===1||k===6?8:k%6===0?9:k%5===0?12:Math.floor(rr(0,8));
 let c=add(type,t.x,t.z,a,type===8?'#273753':type===9?'#f7c641':pickSeed(rr,paints));Object.assign(c,{ai:true,d,ix,iz,cruise:rr(10,15),s:6,patrol:type===8})
}