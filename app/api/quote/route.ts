import { NextRequest, NextResponse } from "next/server";
import { quote, RATES, type AptKey } from "../../../src/lib/rates";
// Server-side price calculation. Availability/holds join once Neon is connected.
export async function POST(req: NextRequest) {
  const { apt, checkIn, checkOut } = await req.json().catch(() => ({}));
  if (!(apt in RATES) || !checkIn || !checkOut)
    return NextResponse.json({ error: "apt, checkIn and checkOut are required." }, { status: 400 });
  const q = quote(apt as AptKey, checkIn, checkOut);
  return NextResponse.json(q, { status: "error" in q ? 400 : 200 });
}
