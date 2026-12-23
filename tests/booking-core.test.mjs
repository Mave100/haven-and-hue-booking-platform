import test from 'node:test'; import assert from 'node:assert/strict';
import {nightsBetween,overlaps,quote,availableUnits,formatNaira} from '../src/lib/booking-core.mjs';
test('nights + checkout day reuse',()=>{assert.equal(nightsBetween('2027-01-15','2027-01-18'),3);
 assert.equal(overlaps('2027-01-15','2027-01-18','2027-01-18','2027-01-20'),false);
 assert.equal(overlaps('2027-01-15','2027-01-18','2027-01-17','2027-01-20'),true);
 assert.throws(()=>nightsBetween('2027-01-18','2027-01-18'));});
test('1BR promo quote 3 nights',()=>{const q=quote({checkIn:'2027-01-15',checkOut:'2027-01-18',basePriceKobo:5000000,originalPriceKobo:5800000});
 assert.equal(q.totalKobo,15000000); assert.equal(q.savingsKobo,2400000); assert.equal(formatNaira(q.totalKobo),'₦150,000');});
test('mixed nightly rates (weekend override)',()=>{const q=quote({checkIn:'2027-01-15',checkOut:'2027-01-17',basePriceKobo:7000000,rateOverrides:{'2027-01-16':8000000}});
 assert.equal(q.subtotalKobo,15000000); assert.equal(q.savingsKobo,0);});
test('double-booking prevention + expired hold releases',()=>{
 const now=new Date('2026-12-23T10:00:00Z');
 const res=[{unitId:'u1',status:'confirmed',checkIn:'2027-01-15',checkOut:'2027-01-18'},
            {unitId:'u2',status:'hold',checkIn:'2027-01-15',checkOut:'2027-01-18',holdExpiresAt:'2026-12-23T09:00:00Z'}];
 assert.deepEqual(availableUnits({unitIds:['u1','u2'],reservations:res,checkIn:'2027-01-16',checkOut:'2027-01-17',now}),['u2']);
 assert.deepEqual(availableUnits({unitIds:['u1'],reservations:res,checkIn:'2027-01-18',checkOut:'2027-01-19',now}),['u1']);});
