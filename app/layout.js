import "./globals.css";
import { card } from "../data/card";

export const metadata = { 
  title: `Merry Christmas, ${card.name}`,
  description: card.intro,
};
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
