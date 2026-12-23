import crypto from "crypto";
export const paystackConfigured = () => Boolean(process.env.PAYSTACK_SECRET_KEY);
export async function initializePayment(opts:{email:string;amountKobo:number;reference:string;callbackUrl:string}) {
  const res = await fetch("https://api.paystack.co/transaction/initialize", {
    method:"POST",
    headers:{ Authorization:`Bearer ${process.env.PAYSTACK_SECRET_KEY}`,"Content-Type":"application/json" },
    body: JSON.stringify({ email:opts.email, amount:opts.amountKobo, reference:opts.reference,
      currency:"NGN", callback_url:opts.callbackUrl }) });
  const data = await res.json();
  if (!data.status) throw new Error(data.message || "Paystack initialize failed");
  return data.data as { authorization_url:string; access_code:string; reference:string };
}
export function verifyWebhook(rawBody:string, signature:string|null) {
  if (!signature || !process.env.PAYSTACK_SECRET_KEY) return false;
  const hash = crypto.createHmac("sha512", process.env.PAYSTACK_SECRET_KEY).update(rawBody).digest("hex");
  return crypto.timingSafeEqual(Buffer.from(hash), Buffer.from(signature));
}
