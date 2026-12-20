 // Never equate real highway miles with trips across the compressed city.
 // Each tier has both a grid limit and a city-clock limit. Comfortable
 // equipment helps, but cannot buy an unlimited session at high skill.
 const tier=speeds60.indexOf(m),clock=opt.timeScale/120,block=abs(road(7)-road(-7))/14;
 const factor=cl(handling*setup*condition*ability*assist/demands,.42,1.18);
 const hours=Math.min([182,162,134,77,37][tier],m.minutes*factor*(1+skill*.043))/60;
 const range=block*Math.min([13.5,12,10.4,6.5,3.5][tier],m.blocks*factor*(1+skill*.052));
 const speed=Math.min(g.limit/3.6,[5.86,9.66,11.88,13.29,16.1][tier])*(1-route*.88)*(traffic?.91:1)*damp105();
 const base=Math.min(range,hours*speed/clock);
 return {m,base,range,style,hours,clock,speed,tired:tired+stress90+debt,weather,traffic,route,nightDrive,condition,
  rate:m.rate*1.54*demands*(1-.031*skill)/Math.max(.6,handling*setup*condition)}
}