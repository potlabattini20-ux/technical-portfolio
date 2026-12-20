// Selected logic extracted from Kumar Enterprises V8.
// Adapted into a standalone module; original private records are excluded.
const receipt=a=>a.reduce((s,{r})=>s+r.amount,0);
const isReview=r=>r.flags.length>0;
const isPaid=r=>r.status==='Paid';
const isAwait=r=>r.status==='Awaiting update';
const isExempt=r=>r.status==='Prized / exempt';
const isUnpaid=r=>r.status==='Unpaid'||r.status==='Partial payment'&&!r.flags.length&&r.amount+(r.adjustment||0)<1000;
const balance=r=>Math.max(0,1000-r.amount-(r.adjustment||0));
function monthStats(a){return {receipt:receipt(a),paid:a.filter(({r})=>isPaid(r)).length,await:a.filter(({r})=>isAwait(r)).length,review:a.filter(({r})=>isReview(r)).length,unpaid:a.filter(({m,r})=>!m.prized&&isUnpaid(r)).length,unpaidAmount:a.filter(({m,r})=>!m.prized&&isUnpaid(r)).reduce((s,{r})=>s+balance(r),0),adjusted:a.reduce((s,{r})=>s+(r.adjustment||0),0),exempt:a.filter(({r})=>isExempt(r)).length}}
function csvCell(x){let s=String(x??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'}
export {monthStats,csvCell};
