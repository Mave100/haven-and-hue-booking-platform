import { NextRequest, NextResponse } from "next/server";
import { verifyWebhook } from "../../../../src/lib/paystack";
import { db, dbConfigured } from "../../../../src/lib/db";
// Paystack calls this after payment. Signature + amount verified; idempotent.
export async function POST(req: NextRequest) {
  const raw = await req.text();
  if (!verifyWebhook(raw, req.headers.get("x-paystack-signature")))
    return NextResponse.json({error:"bad signature"},{status:401});
  const evt = JSON.parse(raw);
  if (evt.event === "charge.success" && dbConfigured()) {
    const sql = db(), ref = evt.data.reference, amount = evt.data.amount;
    await sql`UPDATE reservations SET status='confirmed'
      WHERE reference=${ref} AND total_kobo=${amount} AND status IN ('hold','pending_payment')`;
  }
  return NextResponse.json({ received:true });
}
