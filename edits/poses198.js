 case 'lounge198':{
  const mode=q.live?.lounge198,bed=f.k==='bed'||f.k==='bed2',table=f.k==='table';
  const side=table?-.68:bed?-.184:-.452;
  aim(side,table?.626:bed?1.017:.181,table?0:PI);chair(table?.57:bed?.649:.636);
  tilt=(mode==='breathe'?-.042-.033*sin(t*2.27):mode||table?.103:-.083+.015*sin(t*1.57))*sit;
  kind=mode==='book'?'reading':mode==='journal'?'notes':mode==='breathe'?'breathe':'seated';
  eyesShut=mode==='breathe'&&sit>.93;break
 }
 case 'sofa':{
  if(!f||f.k!=='sofa'){kind='listen';break}
  const lower=easeBody(sit),breadth=cl(.96/a.f.height,.86,1);
  aim(-.31*(1-lower)+.048*lower,.114+.102*(1-lower),PI-lower*PI*.5);
  bend=.51*sin(PI*lower);drop=-.17*bend;tilt=-PI*.5*lower;
  y=(.753-.86*a.f.height*breadth)*lower+.004*beat;eyesShut=lower>.83;kind='rest';break
 }