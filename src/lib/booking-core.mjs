// Haven & Hue booking-engine core. Dates are ISO yyyy-mm-dd, half-open [checkIn, checkOut):
// checkout morning is free for the next guest. Money in kobo integers.
const day = (iso) => { const [y,m,d]=iso.split('-').map(Number); return Date.UTC(y,m-1,d)/86400000; };
const iso = (n) => new Date(n*86400000).toISOString().slice(0,10);
export function nightsBetween(checkIn, checkOut){
  const n = day(checkOut)-day(checkIn);
  if(!Number.isInteger(n)||n<=0) throw new Error('Check-out must be after check-in');
  return n;
}
export function overlaps(aIn,aOut,bIn,bOut){ return day(aIn)<day(bOut) && day(bIn)<day(aOut); }
export function quote({checkIn,checkOut,basePriceKobo,originalPriceKobo=null,rateOverrides={},feesKobo=0,taxKobo=0}){
  const nights=nightsBetween(checkIn,checkOut); const lines=[];
  for(let i=0;i<nights;i++){ const date=iso(day(checkIn)+i);
    lines.push({date, priceKobo: rateOverrides[date] ?? basePriceKobo}); }
  const subtotalKobo=lines.reduce((s,l)=>s+l.priceKobo,0);
  const savingsKobo=originalPriceKobo? Math.max(0,(originalPriceKobo-basePriceKobo)*nights):0;
  return {nights,lines,subtotalKobo,feesKobo,taxKobo,savingsKobo,totalKobo:subtotalKobo+feesKobo+taxKobo};
}
export function isHoldActive(hold, now=new Date()){
  return hold?.status==='hold' && hold.holdExpiresAt && new Date(hold.holdExpiresAt)>now;
}
export function availableUnits({unitIds,reservations,blocks=[],checkIn,checkOut,now=new Date()}){
  nightsBetween(checkIn,checkOut);
  const busy=new Set();
  for(const r of reservations){
    const live=r.status==='confirmed'||r.status==='pending_payment'||isHoldActive(r,now);
    if(live && overlaps(checkIn,checkOut,r.checkIn,r.checkOut)) busy.add(r.unitId);
  }
  for(const b of blocks) if(overlaps(checkIn,checkOut,b.startsOn,b.endsOn)) busy.add(b.unitId);
  return unitIds.filter(id=>!busy.has(id));
}
export const formatNaira=(kobo)=>'₦'+(kobo/100).toLocaleString('en-NG');
