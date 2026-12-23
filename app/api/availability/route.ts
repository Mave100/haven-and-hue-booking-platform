import { NextRequest, NextResponse } from "next/server";
import { db, dbConfigured } from "../../../src/lib/db";
// GET /api/availability?apt=one&checkIn=2026-12-27&checkOut=2026-12-30
export async function GET(req: NextRequest) {
  if (!dbConfigured()) return NextResponse.json({ configured:false, available:null,
    note:"Database not connected yet — availability confirmed on WhatsApp." });
  const p = req.nextUrl.searchParams, apt=p.get("apt"), ci=p.get("checkIn"), co=p.get("checkOut");
  if (!apt||!ci||!co) return NextResponse.json({error:"apt, checkIn, checkOut required"},{status:400});
  const sql = db();
  const rows = await sql`
    SELECT u.id FROM apartment_units u
    JOIN apartment_categories c ON c.id=u.category_id
    WHERE c.slug=${apt} AND u.is_active
      AND NOT EXISTS (SELECT 1 FROM reservations r WHERE r.unit_id=u.id
        AND r.status IN ('confirmed','pending_payment','hold')
        AND (r.hold_expires_at IS NULL OR r.hold_expires_at > now())
        AND daterange(r.check_in,r.check_out) && daterange(${ci}::date,${co}::date))
      AND NOT EXISTS (SELECT 1 FROM availability_blocks b WHERE b.unit_id=u.id
        AND daterange(b.starts_on,b.ends_on) && daterange(${ci}::date,${co}::date))`;
  return NextResponse.json({ configured:true, available: rows.length>0, unitsFree: rows.length });
}
