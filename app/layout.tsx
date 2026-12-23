import "./globals.css";
export const metadata = { title: "Haven & Hue Apartments — Barnawa, Kaduna",
  description: "One and two-bedroom short-let apartments on Egypt Road, behind Bridge Park, Barnawa, Kaduna." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
