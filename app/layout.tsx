import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PayRemind – Automated Payment Reminders for Freelancers",
  description: "Stop chasing invoices. Automated escalating payment reminders via email and Slack for freelancers and small agencies."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="73c66297-ca6b-431e-a831-46eeca21b4c7"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
