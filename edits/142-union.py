# Expand the existing ground, not a second stadium with a different clock.
# The press gallery is on the broadcast side, clear of both field cameras.
before(2493,part('grandstand142.js'))
edit(2552,'pave94();works114();', 'pave94();works114();buildUnion142();')
edit(2493,"facadeType(0,11.69,-44.05,'WESTGATE'", "facadeType(0,11.69,-44.05,'UNION STADIUM'")
edit(2493,'if(near(l)){\n  g.fillStyle=\'#479357\';', '''if(near(l)){
  g.fillStyle='#343d53';g.fillRect(l.x-39,l.z-43,81,86);
  g.fillStyle='#b8aca1';g.fillRect(l.x+30,l.z-31,11,62);
  g.fillStyle='#479357';''')
edit(2493,'function stadiumScore(s){','function stadiumScore(s){\n ribbon142(s);')
section(2179,'function stadiumFans(s){','// Clock model.', '''function stadiumFans(s){
 if(glReady)homeEnd142(s)
}''')
edit(2353,'if(glReady){', '''if(glReady){
 if(attend142){for(let i=0;i<attend142;i++)meshes.push(terrace142[i]);attend142=0}''')
edit(2179,'const f=m.half;if(f&&glReady)cheeringFans(f);', "const f=m.half;if(f&&glReady){cheeringFans(f);if(m.site==='stadium')stadiumScore(f)}")
# Give each visiting team a stable cast for the rematch. Keep the home
# lineup, the player's own profile and the public fixture seeds independent.
edit(2179,'r=rng(f.roster141??(f.seed+92994)),team=[];\n for(let side=0;side<2;side++){', '''team=[];let r=rng(f.roster141??(f.seed+92994));
 for(let side=0;side<2;side++){
  if(side&&f.opp141)r=rng(mix69(f.roster141,f.opp141,142));''')
edit(2179,"f.mode==='pro'?side?'#802c48':'#148280'", "f.mode==='pro'?side?away142[f.opp141]:'#148280'")
edit(2179,"const hat=side?'#34507b':'#ffb75b',h=f.height||1;", "const hat=side?f.pal.shirt==='#235db2'?'#34507b':f.pal.shirt:'#ffb75b',h=f.height||1;")
edit(2179,"const progress=s.pitch?", "const specialist=f.role141===(v.offense??v.side)?positions141[f.id][f.role141]+' · ':'';\n  const progress=s.pitch?")
edit(2179,"<small>${f.names[v.offense??v.side]} · ${progress}</small>", "<small>${specialist}${f.names[v.offense??v.side]} · ${progress}</small>")
edit(1498,'resetDistricts();marketClock();crewDeadlines();','resetDistricts();marketClock();crewDeadlines();if(G.athletes141)clubClock141();')
edit(2179,"const b=book128(),before=rank128(b),kind=m.kind", "const b=select140(m.school140),before=rank128(b),kind=m.kind")
edit(2179,"if(kind==='learn')return '';\n const hold=hold140(b)", "if(kind==='learn')return b.school140&&!enrolled()?'Current Westgate students only.':'';\n const hold=hold140(b)")
