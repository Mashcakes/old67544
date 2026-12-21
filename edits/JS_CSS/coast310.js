// Independent coastal profiles. Each bar tapers smoothly at both ends;
// leave the existing lifeguard stations and estuary at their old waterline.
const bars310=[
 [[-1577,169,18],[-1354,133,30.2],[-1236,72,-3.9],[-1114,159,23.6],[-985,71,9],[-847,104,12.2],[-419,76,16.9],[-302,66,-3.1],[237,124,19.5],[364,63,-3.2]],
 [[-1545,126,21.5],[-1363,133,-3.8],[-1226,117,18.94],[-1022,111,12.7],[-778,144,30.7],[-595,82,13.9],[-498,69,-3.3],[-365,117,8.4],[-191,116,24.42],[-52,111,9.77],[276,105,16.48],[366,61,-2.7]]
];
function contour310(t,east){
 let out=0;
 for(const [a,r,h] of bars310[east?0:1]){
  const d=(t-a)/r;if(d<=-1||d>=1)continue;
  const u=1-d*d;out+=h*u*u*(1+.061*sin(11.2*d)+.042*cos(23*d))
 }
 return Math.min(31.25,out)
}