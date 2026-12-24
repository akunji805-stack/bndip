import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BNDIP — Bangladesh National Development Intelligence Platform",
  description:
    "National Decision Intelligence, Cross-Sector Monitoring & Public Accountability Prototype",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="bn" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}
