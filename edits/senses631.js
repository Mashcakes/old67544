// 631 · The clock box and the speed row are one block, whatever the first one
// holds. The row follows its real height instead of a number per screen size.
if(window.ResizeObserver)new ResizeObserver(()=>{
 const s=$('status');if(!s.offsetHeight)return;
 $('hud').style.setProperty('--high631',s.offsetHeight+'px');$('hud').style.setProperty('--wide631',s.offsetWidth+'px')
}).observe($('status'));
// What eyes and ears give you, and nothing else: emergency lights in view or
// in the mirror, and a siren close enough to hear. A siren does not say whose
// it is or what it is for. Nobody's search or report is ever shown here.
let senses631={at:-9,lights:'',label:''};
function sense631(){
 if(worldTime-senses631.at<.25&&worldTime>=senses631.at&&senses631.owner===p)return senses631;
 let lights='',mirror=false,heard=0,from='',best=62;const units=[];const mine=car();
 if(!p.lot&&!watching&&!inFacility())for(const list of [G.cars,police])for(const c of list){
  if(c===mine||c.removed||abs(c.x-p.x)>125||abs(c.z-p.z)>125||code559(c)!==2)continue;
  const d=dist(c,p);if(d<125&&(!heard||d<heard)){heard=d;from=side637(c)}
  if(d>=62||!samePlane321(c,mine||p))continue;
  const back=!!mine&&d<46&&cos(ad(mine.a,angle(p,c)))<-.72&&clearLine(p,c,.12);
  if(!back&&!noticed518(c,62))continue;
  if(c.type===8&&!units.includes(c))units.push(c);if(d>=best)continue;
  best=d;lights=c.type===8?'police':'medical';mirror=back&&c.type===8
 }
 const officers=p.ride||watching?[]:(G.officers||[]).filter(a=>noticed518(a,24));
 watch637(units,officers);
 return senses631={at:worldTime,owner:p,from,lights,label:mirror?'Lights behind you':!lights&&heard?'Siren nearby':''}
}
function show631(label){
 const v=sense631(),el=$('tr');if((el.dataset.lights631||'')!==v.lights)el.dataset.lights631=v.lights;
 show637(label)
}
