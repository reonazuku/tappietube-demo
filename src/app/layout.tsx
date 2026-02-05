import "./globals.css";
export const metadata = { title: "TappieTube", description: "Magic TV for Kids" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ja"><body>{children}</body></html>;
}
