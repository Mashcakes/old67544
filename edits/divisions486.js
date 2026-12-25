// Sports by gender, finishing what stage 386 began. Since 386 every sport
// has had Women's, Men's and Open rosters. Two things were left mixed:
//  · tackle football had an Open bracket and Open public games. It is now
//    Men's or Women's only, as in the leagues it parodies. Flag football,
//    like the other sports, keeps its co-ed Open bracket, which is real.
//  · a cheer squad was always three women and two men. Squads now follow
//    the two divisions real cheer has: All-Girl, where every member is a
//    woman, and Co-ed. A woman cheers All-Girl; anyone else cheers Co-ed.
// Nobody is locked out of a sport or of cheer, and saved careers carry on.
const mixed486=id=>id!=='stadium';
const entries486=id=>{const all=entries386().filter(k=>k!=='open'||mixed486(id));return all.length?all:['woman','man']};
const own486=(id,k)=>entries486(id).includes(k)||k!=='open'&&mixed486(id)?k:k==='open'&&!mixed486(id)?entries486(id)[0]:k;
function settle486(){
 const u=G.uni;if(u?.team==='stadium'&&u.squad386==='open')u.squad386=own486('stadium','open');
 const d=G.athletes141?.[p.id];if(d?.id==='stadium'&&d.squad386==='open'&&!mixed486('stadium'))d.squad386=own486('stadium','open')
}
const allGirl486=()=>p?.f?.gender==='woman';
const division486=()=>allGirl486()?'All-Girl':'Co-ed';
// The two crew members who are men on a Co-ed squad, as women on an All-Girl one.
const sisters486={2:['Kaia Bell',21],4:['Sami Vega',6]};
