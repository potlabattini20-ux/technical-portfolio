/* Straight-line distance, no route API call. Coordinates remain in session memory. */
function metres48(a,b){
 const valid=p=>p&&Number.isFinite(p.lat)&&Number.isFinite(p.lon)&&Math.abs(p.lat)<=90&&Math.abs(p.lon)<=180;
 if(!valid(a)||!valid(b))return null;
 const rad=n=>n*Math.PI/180, dlat=rad(b.lat-a.lat),dlon=rad(b.lon-a.lon);
 const h=Math.sin(dlat/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dlon/2)**2;
 return 12742000*Math.asin(Math.min(1,Math.sqrt(Math.max(0,h))));
}
function distanceLabel48(m){return !Number.isFinite(m)?'Distance unavailable':m<1000?`${Math.round(m)} m from you · straight line`:`${(m/1000).toFixed(1)} km from you · straight line`;}
