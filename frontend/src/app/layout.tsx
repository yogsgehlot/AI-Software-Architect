import "./globals.css";
import Providers from "@/providers";

export const metadata = {
  title: "AI Software Architect",
  description: "Enterprise AI Software Architect",
};

export default function RootLayout({ children, }: { children: React.ReactNode; }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}