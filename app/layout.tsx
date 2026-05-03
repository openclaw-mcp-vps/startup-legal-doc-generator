import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LegalDocs for Startups — Generate NDAs, Contracts & Privacy Policies",
  description: "Generate customized legal documents for your startup in minutes. NDAs, contractor agreements, privacy policies and more — no lawyer required."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b748e86d-5bf1-4931-9ece-5681859e37d9"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
