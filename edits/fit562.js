// Selected donor kits for the fictional fleet, not a list of factory options.
// Use the same axle multiplication for the road, sound, comparison and tach.
const kit562=(name,fee,axle,back,...ratios)=>({name,fee,axle,reverse:back*axle,box:box508(axle,...ratios)});
const kits562={
 0:kit562('Aster C56',690,3.94,3.25,3.54,2.05,1.33,.97,.73),
 1:kit562('Hondo City 6',840,4.11,3.67,3.64,2.08,1.36,1.02,.83,.69),
 2:kit562('Wolfsburg Works MQ',1070,3.94,3.61,3.36,2.09,1.47,1.09,.87,.72),
 13:kit562('Portsche G6',1990,3.89,3.33,3.31,1.95,1.41,1.13,.95,.81),
 16:kit562('Tremont Magnum',1370,3.90,2.90,2.97,2.10,1.46,1,.74,.50),
 19:kit562('Mazuno Club 6',820,2.87,4.70,5.09,2.99,2.04,1.59,1.29,1),
 30:kit562('Forde Track Six',1530,3.55,3.33,3.24,2.10,1.42,1,.81,.62),
 37:kit562('Aster S54',535,3.94,3.25,3.29,1.96,1.32,1.03,.82),
 39:kit562('Tremont TK',1080,3.55,2.87,2.87,1.89,1.28,1,.68),
 40:kit562('Forde M5',730,3.55,3.40,3.91,2.24,1.49,1,.80),
 41:kit562('Tremont Street 5',795,3.42,2.76,3.27,1.98,1.34,1,.72),
 47:kit562('Subaro Rally 5',985,4.11,3.42,3.45,1.95,1.37,.97,.74),
 48:kit562('Bavaria Z5',890,3.73,3.71,3.83,2.20,1.40,1,.81)
};
const fitted562=c=>c.build?.swap562?kits562[c.type]:null;
function boxName562(c){
 if(electric(c))return 'Single-speed electric';
 if(plant469(c).hybrid)return 'Hybrid eCVT';
 if(belt508(c))return 'Continuously variable';
 return top508(c)+'-speed '+(stick508(c)?'manual':twin508(c)?'dual-clutch':'automatic')
}
function changeBox562(c){
 if(!kits562[c.type])return;
 const b=rig(c),old=b.trans;
 b.trans=b.stored562||0;b.stored562=old;b.swap562=!b.swap562;
 response508.delete(c);settle478(c);
 if(driving?.id===c.id)driving=null;
 saveTimer=38;hudTimer=0
}
