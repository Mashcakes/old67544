// The last curb is a real parking place, not an admission trigger. Keep a
// second stretcher aboard until the rear step and shared approach are free.
function intake433(v){
 if(v.next433>worldTime)return false;
 v.next433=worldTime+.52;
 const start=localPoint(v.c,-.186,-4.16),end=L.clinic.entry;
 for(const r of runs201.values())if(r!==v&&r.q.phase===4&&r.foot432){
  const b=cotPose432(r);
  if(r.q.age<5.6||dist(b,start)<3.48)return false
 }
 if(!canStand(start,.414))return false;
 const path=footPath(start,end);
 if(!path?.length||dist(path.at(-1),end)>.28)return false;
 let last=start;
 for(const here of path){if(!footSegment(last,here,'',.342))return false;last=here}
 return true
}