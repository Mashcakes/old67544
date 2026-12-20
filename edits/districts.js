// The original 9x9 city still uses its original coordinates and address IDs.
const EDGE=-2,WORLD_MIN=road(EDGE)-14,MAP_CENTER=(road(EDGE)+road(9))/2,MAP_SPAN=(9-EDGE)*SPAN+52;
const isQuad=(i,j)=>i===2&&(j===1||j===2);
const outerName=(i,j)=>i<0?(j<2?'Vista Heights':j<5?'Little Sol':'Cannery Point'):i<2?'Vista Heights':i<6?'Northgate':'Coral Bluffs';
const zoneCode=(i,j)=>j<0?['RPRRSSDSRRB','RRRSPSDRSRB'][j-EDGE][i-EDGE]:i<0?['RR','SR','SS','SD','PS','IS','SI','II','IS'][j][i-EDGE]:grid[j][i];
function* cityBlocks(){for(let old of [true,false])for(let j=EDGE;j<9;j++)for(let i=EDGE;i<9;i++)if((j>=0&&i>=0)===old)yield [i,j]}
// Neighborhood activity is based on land use and time of day. Costs apply at local checkouts.
const areas={
 'Vista Heights':[.23,1.14,'vista','Hillside homes and a ridge park. Weekend walkers fill the cafés.'],
 'Northgate':[.56,1.06,'foundry','A commercial hub with offices and a night market.'],
 'Coral Bluffs':[.39,1.12,'bluffs','Surf breaks, guest suites and cafés above the bay.'],
 'Little Sol':[1.38,.96,'sol','Late dining and live music. The busiest streets are around the dance clubs.'],
 'Cannery Point':[1.75,.87,'cannery','Freight yards and warehouses. The night shift brings more vehicle and cargo reports.'],
 'Westgate Campus':[.34,.94,'college','University housing, sports grounds and the academic quad.'],
 'Downtown':[.89,1.09,'bank','Offices, banks and theaters. Busy through both rush hours.'],
 'Harbor Row':[1.49,.91,'harbor','Dock work and inexpensive shops around the port.'],
 'Old Quarter':[.82,.99,'bodega','Family businesses, neighborhood restaurants and apartments.'],
 'Civic Center':[.25,1,'office','Public services and the city’s main offices.'],
 'Westgate':[.46,1,'home','Residential streets west of the city center.'],
 'Cedar Hollow':[.31,1.04,'north','Hillside homes near a scenic lookout.'],
 'Sunset Terrace':[.53,.97,'southpark','Parks and family homes south of downtown.'],
 'Market Row':[1.03,1,'market','Busy stores, workshops and nightlife.'],
 'Palmera Beach':[.67,1.11,'beach','Day visitors flock to the pier and the beach.'],
 'Mercy Heights':[.29,1.05,'clinic','Medical services and nearby residences.'],
 'Orchard Hill':[.46,1.02,'cafe','Neighborhood cafés and small businesses.'],
 'Fairmount Park':[.31,1,'park','A picnic lawn and walking paths.']
};
const newAreaLabels=[[-1,-1.45,'VISTA HEIGHTS'],[3.6,-1.72,'NORTHGATE'],[7,-1.62,'CORAL BLUFFS'],[-1.4,3,'LITTLE SOL'],[-1.26,6.7,'CANNERY POINT']];
function areaWeight(name){let factor=areas[name]?.[0]||.25,night=G.h>=20||G.h<5;
 return factor*(name==='Little Sol'||name==='Market Row'?night?1.66:.86:night?1.19:busyHour()?1.1:.95)*(G.weather==='Rain'?.88:1)
}
function localPrice(id){let q=L[id];return q?areas[district(q.x,q.z)]?.[1]||1:1}
function pedestrianTraits(f,k){let r=rng(G.seed*7+1799*k+1741);f.age=int(r(18,72));f.look=pickSeed(r,outfitsFor(f.gender));f.shoes=int(r(0,4));f.orientation=pickSeed(r,[f.orientation,f.orientation,f.orientation,'any',f.gender,'none']);f.likes=[...interests].sort(()=>r()-.5).slice(0,3);f.trait=pickSeed(r,Object.keys(traits))}
