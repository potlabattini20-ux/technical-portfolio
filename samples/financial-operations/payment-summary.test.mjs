import test from 'node:test';
import assert from 'node:assert/strict';
import {monthStats,csvCell} from './payment-summary.mjs';
// All fixtures are invented and contain no customer information.
const row=(status,amount,flags=[],prized=false,adjustment=0)=>({m:{prized},r:{status,amount,flags,adjustment}});
test('separates collected cash, confirmed unpaid and unresolved records',()=>{
 const result=monthStats([row('Paid',1000),row('Unpaid',0),row('Awaiting update',0),row('Partial payment',400,['Verify date']),row('Prized / exempt',0,[],true)]);
 assert.deepEqual(result,{receipt:1400,paid:1,await:1,review:1,unpaid:1,unpaidAmount:1000,adjusted:0,exempt:1});
});
test('excludes exempt accounts from unpaid balance',()=>{
 assert.equal(monthStats([row('Unpaid',0,[],true)]).unpaidAmount,0);
});
test('verified adjustment reduces unpaid amount',()=>{
 assert.equal(monthStats([row('Partial payment',400,[],false,200)]).unpaidAmount,400);
});
test('CSV escaping and formula-prefix protection',()=>{
 assert.equal(csvCell('a"b'),'"a""b"');
 assert.equal(csvCell('=1+1'),'"\'=1+1"');
 assert.equal(csvCell(null),'""');
});
