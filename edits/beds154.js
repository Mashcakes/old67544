function creekBed154(x,z){
 if(!L.creek154)spot('creek154','Creek Walk Garden',-4,2,x-center(-4)+3.1,-3.34,'life','G','Rain garden · plant and produce exchange',true);
 tr(x+5.6,z-5.73);
 for(const s of [-1,1]){
  box(s*1.586,.039,0,.143,.25,4.24,'#897c69');box(0,.04,s*2.066,3.15,.238,.137,'#aa9883')
 }
 box(0,.068,0,3.09,.105,4.08,'#685744');propBounds(0,0,3.29,4.2,.27);
 const r=rng(6455);
 for(let j=0;j<26;j++){
  const X=r(.59,1.377)*(j%2?-1:1),Z=r(-1.87,1.87);
  for(let i=0;i<6;i++){
   const a=i*1.056+j,h=r(.35,.92),u=X+.21*sin(a),v=Z+.21*cos(a);
   polygon([pt(X-.047,.13,Z-.056),pt(u,h,v),pt(X+.047,.13,Z+.056)],['#90aa57','#436856','#758f46'][i%3]);
   if(i===0&&j%3===0)oval(u,h,v,.083,.094,.079,j%2?'#b49bde':'#f2c670',5)
  }
 }
 for(let i=0;i<11;i++)oval(r(-.5,.5),.21,r(-1.85,1.85),r(.092,.225),.088,.14,i%2?'#847769':'#99957e',5);
 tr(x+5.6,z+5.73,PI);propBounds(0,0,3.46,1.31,2.54);
 for(const s of [-1,1])box(1.56*s,.051,0,.104,2.364,.121,'#483e39');
 box(0,2.376,0,3.56,.11,1.427,'#cd9654');box(0,1.93,.641,3.48,.453,.09,'#005d56');
 facadeType(0,2.27,.71,'CREEK  EXCHANGE',3.1,.238,'#feefd4',.41);
 box(0,.12,0,2.91,.799,1.14,'#79604c');box(0,.912,0,3.126,.094,1.32,'#dec094');
 for(let i=-1;i<=1;i++){box(i,1.014,0,.931,.17,.685,'#bc8650');for(let j=0;j<8;j++)oval(i+((j%4)-1.5)*.203,1.206,.133*(j<4?1:-1),.109,.108,.121,['#bb5143','#8eac52','#edad49'][i+1],5)}
 tr()
}
function creekWater154(){
 const f=green87(),l=L.creek154;tr(l.x+2.5,l.z-2.39);
 if(f.basin154>.08)flat(0,.18+f.basin154*.092,0,Math.min(2.94,.55+f.basin154*2.95),3.77,'#547c79');
 if(f.cover154>.48)for(let i=0;i<5;i++){
  const a=i*2.49;link([sin(a),.18,cos(a)*1.45],[sin(a),.93,cos(a)*1.45],.019,'#6f9844',.026,4);
  oval(sin(a),.97,cos(a)*1.45,.093,.069,.097,'#f8e3a5',5)
 }tr()
}