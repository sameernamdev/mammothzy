import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mammothzy",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header>
          <h2>Mammothzy</h2>
        </header>

        {children}

        <footer>© 2026 Mammothzy</footer>
      </body>
    </html>
  );
}
