# One policy for all work at a shop: any car you bring, whoever it belongs to.
# There is no second shop to go to yet, so nothing is refused for its papers.
def swap647(old,new,count=1):
    hit=[n for n,row in enumerate(src) if old in row];assert sum(src[n].count(old) for n in hit)==count,(hit,old[:80])
    for n in hit:src[n]=src[n].replace(old,new)
before(2423,"""// 647 · What the shop will work on: a car standing there with nobody else in
// it or using it. The desk, gearbox, handling, tires and body pages all ask
// this. A shop with stricter rules would add its check here, for every job.
const shop647=c=>desk646(c)&&!inOtherUse(c)&&!c.response&&!c.pursuit&&!c.patrol&&!occupiedCar(c);
const waiting647=()=>shop647(car())?car():G.cars.filter(shop647).sort((a,b)=>dist(a,outside())-dist(b,outside()))[0];""")
swap647("return !!c?.own&&!inOtherUse(c)&&desk646(c)||!unsafe289(c)","return shop647(c)||!unsafe289(c)")
swap647("function openGarage(){let c=getServiceCar();if(!c){toast('Bring a vehicle closer to the garage.');return}","function openGarage(){let c=waiting647();if(!c){toast('Bring a car up to the shop first.');return}")
# Work done at the shop is a shop job: same order, hours and invoice.
swap647("function fitPart(c,label,price,commit){\n if(!atWorkshop(c)||purse607()<price||!keys646(c))return;","function fitPart(c,label,price,commit){\n if(!atWorkshop(c)||purse607()<price)return;\n if(shop647(c))return job479(c,{},label,price,()=>{commit();skill('mechanic',.24)});\n if(!keys646(c))return;")
swap647(" if(p.q.length)return toast('Finish what you are doing first.');\n confirmBox(label+'?',`${order479(c)}"," if(p.q.length)return toast('Finish what you are doing first.');\n if(!shop647(c))return toast(refuse646(c));\n confirmBox(label+'?',`${order479(c)}")
swap647("  if(!G.cars.includes(c)||purse607()<price||!keys646(c))return back();","  if(!G.cars.includes(c)||purse607()<price||!shop647(c)||!keys646(c))return back();")
swap647("allowed=shop&&desk646(c)&&c.own&&!inOtherUse(c);","allowed=shop&&shop647(c);")
swap647("return !c.own?'Gearbox work needs a car registered to you.':inOtherUse(c)?","return inOtherUse(c)||occupiedCar(c)?")
swap647(" if(!e||!c.own)return '';"," if(!e||!c.own&&!shop647(c))return '';")
swap647("blocked=!c.own||!atWorkshop(c)||c.flooded;","blocked=!atWorkshop(c)||c.flooded;")
swap647("  if(!atWorkshop(c)||c.flooded||purse607()<price||!estimate437(c,i)||!keys646(c))return back();","  const shop=shop647(c);if(!atWorkshop(c)||c.flooded||purse607()<price||!estimate437(c,i)||!keys646(c))return back();")
swap647("inSalt(c)||c.flooded||!c.own||inOtherUse(c)||G.heat||!G.cars.includes(c)","inSalt(c)||c.flooded||!c.own&&!shop||inOtherUse(c)||G.heat||!G.cars.includes(c)")
