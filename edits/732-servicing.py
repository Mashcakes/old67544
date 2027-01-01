# Use the existing purchase, handover, titled property, household move,
# calendar, messages and bank. c.loan still means a temporary work vehicle.
edit(286,'</style>',part('accounts732.css')+'\n</style>')
unique690("cash>G.cash,'key'):btn('Find showroom'", "cash>G.cash,'key')+offer732(l,i,o.col,o.trim717,cash):btn('Find showroom'")
unique690('function buyRide(l,id,col,edition=0){','function buyRide(l,id,col,edition=0,term=0){')
unique690("credit=bikeRebate(id),fee=carValue(id)-credit+trim.cost;", """credit=bikeRebate(id),price=carValue(id)-credit+trim.cost;
 if(![0,36,60].includes(term))return;
 const quote=term&&quote732(id,price,term),fee=quote?quote.down:price;
 if(quote&&issue732(id,fee))return toast(issue732(id,fee));""")
unique690("if(purse607()<fee||G.cars.length>=390)return toast('No purchase", "if((quote?G.bank+G.cash:purse607())<fee||G.cars.length>=390)return toast('No purchase")
unique690("confirmBox('Buy '+d.n+(trim.cost?' · '+trim.name:'')+'?',money(fee)+", "confirmBox((quote?'Sign for ':'Buy ')+d.n+(trim.cost?' · '+trim.name:'')+'?',(quote?terms732(quote):money(fee))+")
unique690('if(!dealerAvailable(l)||purse607()<fee)return;\n  const deal=', 'if(!dealerAvailable(l)||(quote?!!issue732(id,fee):purse607()<fee))return;\n  const deal=')
unique690("livedStep('notes','Pick up '+d.n,.18,fee,closestFixture", "livedStep('notes','Pick up '+d.n,.18,quote?0:fee,closestFixture")
unique690('if(p.lot!==l.id||purse607()<fee)return;\n   const c=makeCar', 'if(p.lot!==l.id||(quote?!!issue732(id,fee,true):purse607()<fee))return;\n   const c=makeCar')
unique690('if(!spend(fee,d.n))return;', "if(!(quote?jointPay(fee,'Down payment · '+d.n):spend(fee,d.n)))return;")
unique690('G.cars.push(c);if(!lightRide(c))vehicleTerm(c);exitLot();','G.cars.push(c);if(!lightRide(c))vehicleTerm(c);if(quote)sign732(c,quote);exitLot();')
unique690(" },'Buy & collect')", " },quote?'Sign & collect':'Buy & collect')")
unique690('restore729(g,raw);','restore729(g,raw);read732(g,raw);')
unique690('collectMortgage();if(G.harbor358)', 'collectMortgage();next732();if(G.harbor358)')
unique690('if(G.next729<=now()+1e-6)clock729();', 'if(G.next729<=now()+1e-6)clock729();if(G.recovery732?.check<=now())follow732();')
unique690('if(G.town.loan)html+=tile(\'home\',\'Mortgage · \'+money(G.town.loan.owed)', "html+=accountsLink732();\n if(G.town.loan)html+=tile('home','Mortgage · '+money(G.town.loan.owed)")
unique690('${orderList702()}${cards710()}${lotLinks729()}', '${orderList702()}${cards710()}${lotLinks729()}${accountsLink732()}')
unique690("list.length+G.cars.filter(c=>c.own&&c.bay710).length+jobs163()", "list.length+G.cars.filter(c=>c.own&&c.bay710).length+autoNotes732().filter(q=>q.held).length+jobs163()")
unique690('function payLoan(v,auto=false){','function payLoan(v,auto=false,nightly=false){')
unique690(" if(!q.owed){endDoc358('finance',q.id,'Paid off')", " if(!nightly)mortgageStatus732(q,v);\n if(!q.owed){endDoc358('finance',q.id,'Paid off')")
unique690("const paid=Math.min(bill,G.cash+G.bank);payLoan(paid,true);", "const paid=Math.min(bill,G.cash+G.bank);payLoan(paid,true,true);")
unique690("if(bill>paid){q.missed=bill-paid;msg('Palmera Trust','Mortgage shortfall · '+money(q.missed)+' carried forward. Review the loan in Bank.');stress(5)}", "if(bill>paid){q.missed=bill-paid;stress(5)}\n mortgageStatus732(q,paid)")
unique690('const v=nextPayment(),available=Math.min(q.owed,G.cash+G.bank);', 'const v=nextPayment(),available=Math.min(q.owed,G.cash+G.bank);\n  html+=homeStatus732(q);')
unique690("Savings are used first, then cash.',()=>{\n  if(signIssue358()||!loanOffice()", "Savings are used first, then cash.'+(l.parcel.type==='house'?' Continued nonpayment can lead to foreclosure. See Bank for payment help.':''),()=>{\n  if(signIssue358()||!loanOffice()")
unique690("'Missed payments',1000", "'Past due · $',1e7")
unique690("h+=group371('Investments','Share adjustments", "h+=debug732(quick);\n h+=group371('Investments','Share adjustments")
unique690("investments credit',finances371", "investments credit financing recovery loan default foreclosure repo',finances371")
# A move forced by a sale must take the same papers, appliances, garage and
# household as a voluntary move. Share those exact mutations, not the dialog.
def extract732(first,last,call,definition,includeLast=False):
    a=[i for i,s in enumerate(src) if first in s];assert len(a)==1,(first,a)
    i=a[0];start=src[i].index(first);j=next(n for n in range(i,len(src)) if last in src[n][start if i==n else 0:]);end=src[j].index(last,start if i==j else 0)
    body='\n'.join(src[i:j+1])[start:];body=body[:body.index(last)]
    if includeLast:body+=last;end+=len(last)
    setlines(i+1,j+1,src[i][:start]+call+src[j][end:])
    before(2423,definition+'{\n'+body+'\n}')
extract732('  collect267();unpack226(move);','logMemory(\'We moved to \'+l.n', '  transfer732(l,move,previous);', 'function transfer732(l,move,previous)')
extract732('delete G.property.deeds[l.id];if(G.property.garage392)', 'delete G.municipal.contracts[l.id]', 'dropTitle732(l)', 'function dropTitle732(l)',True)
unique690("if(k==='medical')return go('Medical statement'","if(k==='finance'&&id.startsWith('motor:'))return go('Motor accounts',()=>show('accounts732'),'money');\n if(k==='medical')return go('Medical statement'")
before(2423,part('lender732.js')+'\n'+part('mortgage732.js')+'\n'+part('accounts732.js'))
