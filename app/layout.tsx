import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OpenLaptop Parts — Open-Source Component Marketplace",
  description: "Marketplace connecting makers of open-source laptop components with builders. Compatibility checker, assembly guides, and maker tools for $19/month."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4dca6f39-02ea-4499-9a3a-31e436cef77a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] font-sans antialiased">{children}</body>
    </html>
  );
}
