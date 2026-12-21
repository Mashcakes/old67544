function basket91(){
 const cart={ing_grain:1,ing_veg:1,ing_protein:1,ing_dairy:1,ing_fruit:1,ing_fish:1},keys=Object.keys(cart);
 return ['market','bodega','saltMarket','harbor'].map(id=>{
  const ready=keys.every(k=>stock(id,k)>0),cost=keys.reduce((n,k)=>n+price(k,id),0);
  return {id,cost,ready,cart:{...cart}}
 }).sort((a,b)=>Number(b.ready)-Number(a.ready)||a.cost-b.cost)
}
function budget91(){
 const v=houseCost91(),quotes=basket91(),s=G.flags.rent,fish=supply91('ing_fish'),field=supply91('ing_veg');
 const line=fish>1.12?'Low catch · higher fish prices':field>1.14?'Weather is pushing up produce prices':fish<.91?'Strong catch · lower fish prices':'Normal deliveries';
 return `<div class="detail91">${s?`<details><summary>${ic('home',17)}<span>${homeLot().parcel?'Home upkeep':'Rent'} & utilities</span><b>${money(v.total)}/day</b></summary><div>${timeFact('Housing',money(v.base))}${timeFact('Power & temperature control',money(v.power))}${timeFact('Water & sewer',money(v.water))}${v.credit?timeFact('Housing credit','−'+money(v.credit)):''}<small>Estimate for tonight. Changes with the weather, working appliances and household size.</small></div></details>`:''}<details><summary>${ic('bag',17)}<span>Compare groceries</span><b>${quotes[0].ready?'From '+money(quotes[0].cost):'Sold out'}</b></summary><div><strong>${line}</strong><p>One portion each of grain, vegetables, protein, dairy, fruit and fish. Tap a store to review your basket before ordering. Delivery is extra.</p>${quotes.map(({id,cost,ready,cart})=>`<button ${action(()=>show('orders',{store:id,cart}))} ${ready?'':'disabled'}><span>${esc(L[id].n)}</span><b>${ready?money(cost):'Sold out'}</b>${ic('right',16)}</button>`).join('')}</div></details></div>`
}