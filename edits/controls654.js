// 654 · Sirens by vehicle. A fire engine has a mechanical siren that winds up
// slowly and coasts down, with an air horn between; an ambulance has an
// electronic wail that turns to a fast yelp close to you and at crossings.
// Times and pitches are chosen by ear from how such equipment is described,
// not measured from a recording.
function siren654(c,type,t,d){
 if(c.engine289&&['fire','wail','yelp'].includes(type)){
  const k=mod(t,type==='yelp'?2.6:11.6),blast=type==='yelp'?k<.5||k>.78&&k<1.9:k>9.7&&k<10.15||k>10.4&&k<11.3;
  if(blast)return {hz:233,top:294,gain:1.42,mix:.8,lag:.012};
  const u=mod(t,7.4),hz=u<4.2?240+880*(1-Math.exp(-u*.9)):1100*Math.exp(-(u-4.2)*.45);
  return {hz,top:hz*1.5,gain:1,mix:.44,lag:.085}
 }
 if(c.type===11&&!c.engine289&&['ambulance','wail','yelp'].includes(type)){
  const quick=type==='yelp'||type==='ambulance'&&(d<34||mod(t,15)>11),u=mod(t/(quick?.34:4.7),1),up=quick?.5:.4;
  const w=u<up?u/up:(1-u)/(1-up),hz=quick?690+790*w:640+860*(.5-.5*cos(PI*w));
  return {hz,top:hz*2.003,gain:quick?.86:.95,mix:.2+.1*w,lag:quick?.014:.04}
 }
 return null
}
