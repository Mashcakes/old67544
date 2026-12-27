# An open serving belongs to the person, not the world clock or the queue.
# Keep the original drink and nutrition paths. Scripted meals already have a
# duration (including the simulated break inside an accelerated wait).
before(1280,part('portions514.js'))
edit(1280,'function useItem(k,bag=G.inv,vehicle=null){','function useItem(k,bag=G.inv,vehicle=null,served514=false){')
edit(1282,'let d=ITEMS[k],c=vehicle||car()||nearestCar(7);', '''let d=ITEMS[k],c=vehicle||car()||nearestCar(7);
if(!served514&&!finishingStep&&solid514(k))return open514(k,bag);''')
original514=src[1283-1]
assert original514.startswith('if(d[3]){changeNeed(d[3]);drink341(k);') and original514.endswith('}')
before(1280,'function finish514(k){'+original514.split('changeNeed(d[3]);',1)[1])
line(1283,'if(d[3]){changeNeed(d[3]);finish514(k)}')
edit(1576,"else if(['wc','tap','wash'].includes(id))changeNeed(effects);else useItem(id);", "else if(['wc','tap','wash'].includes(id))changeNeed(effects);else useItem(id,G.inv,null,true);")
edit(1411,"if(!eat&&!spaceFor(k))return toast('Make space for your order.');", """if(eat&&solid514(k)&&p.meal514)return toast('Finish the open serving or choose Take away.');
 if(!eat&&!spaceFor(k))return toast('Make space for your order.');""")
edit(1061,'if(v.play231)a.play231=readPlay231(v.play231);','''if(v.play231)a.play231=readPlay231(v.play231);
if(v.meal514&&solid514(v.meal514.k))a.meal514=readMeal514(v.meal514);''')
edit(2959,'used482();housemates489(dt);', 'used482();if(p.meal514)eatTick514(dt);housemates489(dt);')
edit(1610,'${loadMeter()}${inBag364()}', '${loadMeter()}${mealCard514()}${inBag364()}')
edit(1889,'${stats}</div><h3>Within reach</h3>', '${stats}</div>${mealCard514()}<h3>Within reach</h3>')
edit(1496,"if(dialogue?.phone)return 'dial';const h=handMotion;", "if(dialogue?.phone)return 'dial';if(p?.meal514&&eating514())return 'bite';const h=handMotion;")
edit(1496, 'let u=playingNow?(t-h.start)/h.duration:.5;', 'let u=playingNow?(t-h.start)/h.duration:.5;')
edit(1496,'else if(!playingNow&&q?.elapsed)u=q.elapsed/q.total}', '''else if(!playingNow&&q?.elapsed)u=q.elapsed/q.total;
  if(act==='bite'&&!pose&&p?.meal514&&eating514())u=p.meal514.t/pace514
 }''')
edit(1889,"eyesShut=mode==='breathe'&&sit>.93;break", """if(a===p&&q.idle198&&p.meal514&&sit>.88&&eating514()){kind='bite';sipTime=p.meal514.t/pace514;tilt=.052}
  eyesShut=mode==='breathe'&&sit>.93;break""")
edit(2992,'function prompts(){const list=prompts498();return list||prompts0498()}', '''function prompts(){
 const list=prompts498()||prompts0498();if(!G||!p?.meal514||p.meal514.paused||!eating514()||list.length>=4||list.some(x=>x[0]==='r'))return list;
 return list.concat([['r','Pause meal',toggle514]])
}''')
