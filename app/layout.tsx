import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "ServicesPege | Courses, achats et ménage à domicile en Guadeloupe",
  description: "ServicesPege vous accompagne pour vos courses, achats et prestations de ménage à domicile à Pointe-à-Pitre, Les Abymes, Le Gosier et Baie-Mahault.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000")
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="fr"><body>{children}</body></html>;
}
