# Leafline. An issue is tied to the city's simulation week, not the system date.
# Only shelf records are saved. Editions don't consume the world's RNG stream.
after(1580,part('editions363.js'))
after(1580,part('circulation363.js'))
edit(1092,'g.retail357=read357(raw.retail357,g);','g.retail357=read357(raw.retail357,g);g.leaf363=readLeaf363(g,raw.leaf363);')
edit(1650,'function dailyCity(){','function dailyCity(){\n if(G.leaf363)morning363();')
edit(1475,'bag===G?.inv&&G.modern&&p?load300():0','bag===G?.inv&&G.modern&&p?load300()+printLoad363():0')
