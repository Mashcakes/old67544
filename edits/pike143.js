// Each pavement strip has its own edge elevations. Paving fades back to
// the intersection datum before reaching raised islands and signal lines.
function layPikes143(){
 tr();for(const r of pikes143.values()){
  const {x,z}=r,surf=r.urban?'#454552':r.n%2?'#4f4c53':'#494852',walk=r.urban?'#c4b2a5':'#cebca0';
  const edge=(u,v,y)=>{const a=point143(r,u,v);return [a.x,y,a.z]};
  const strip=(a,b,u,v,h,c)=>quad(edge(a,u,h),edge(b,u,h),edge(b,v,h),edge(a,v,h),c);
  for(let n=0;n<32;n++){
   const a=6+n*(span143-12)/32,b=a+(span143-12)/32;
   strip(a,b,-3.88,3.88,.058,surf);
   for(const k of [-1,1]){
    if(n>0&&n<31)strip(a,b,.069*k,.174*k,.071,'#edb058');
    if(n<2||n>29)continue;
    strip(a,b,3.237*k,3.33*k,.074,'#efe4cb');
    strip(a,b,3.85*k,4.15*k,.082,'#e9d3b6');
    strip(a,b,4.15*k,6.37*k,.067,walk);
    strip(a,b,6.36*k,6.57*k,.081,'#ab997f');
    if(n%3===1)strip(a,a+.052,4.16*k,6.36*k,.077,'#9f8f7e')
   }
  }
  for(const e of r.edges){
   const q=travel143(e,0,0);tr(q.x,q.z,e.a);
   for(let j=-3;j<=3;j++)flat(j*.94,.083,-12.626,.514,1.722,'#ede5ce');
   for(let j=0;j<4;j++)polygon([pt(-3.275+j*.795,.084,-14.601),pt(-2.672+j*.795,.084,-14.601),pt(-2.972+j*.795,.084,-15.413)],'#f5eed7');
   const post=travel143(e,32,7.22);tr(post.x,post.z,e.a+PI);
   if(!solid(post.x,post.z,.6)){
    box(0,.091,0,.116,3.049,.108,'#34434b');propBounds(0,0,.118,.108,3.09);
    box(0,1.76,0,.841,.962,.124,'#ebe2ca');facadeType(0,2.219,.093,String(r.mph),.636,.544,'#303145',.13);
    box(0,2.895,0,3.399,.592,.16,r.urban?'#285569':'#286449');facadeType(0,3.202,.093,r.name.toUpperCase(),3.104,.32,'#fff1c6',.34)
   }
   tr();
   for(let n=0;n<4;n++){
    const at=travel143(e,56+n*16.3,8.32+n%2*1.19);if(solid(at.x,at.z,1.63))continue;
    tr(at.x,at.z,at.a);flat(0,.061,0,2.85,4.29,r.urban?'#a59a8d':'#78965e');
    if(n===1&&r.urban){streetBench(0,0,1.996,.63);tr();continue}
    if(n%2===r.n%2){
     cylinder(0,.059,0,.176,3.614,'#775144',6,.137);propBounds(0,0,.324,.324,3.72);
     tapered(0,2.82,0,2.71,1.738,2.305,3.34,3.28,n===2?'#46705d':'#5c8152');
     tapered(.152,4.517,0,3.44,1.28,3.22,1.121,1.296,n===2?'#6e9862':'#7fa05b')
    }else{
     tapered(0,.081,0,1.482,.772,3.18,1.167,2.839,'#456856');
     for(let j=0;j<3;j++)box(.29-.27*j,.848,j-.871,.343,.144,.356,r.n%2?'#e8ad66':'#e98177')
    }
    tr()
   }
  }
  tr();chunks.push({x,z,m:finishMesh()})
 }
}
