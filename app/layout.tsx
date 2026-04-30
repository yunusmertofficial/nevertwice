import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nevertwice — Postmortem action items that actually get done",
  description:
    "Nevertwice enforces postmortem follow-through with automated escalation, recurring incident detection, and completion gates that block sign-off until prior fixes ship. Stop documenting the same root cause twice.",
  keywords: [
    "postmortem",
    "incident management",
    "SRE",
    "action items",
    "on-call",
    "reliability",
    "follow-up",
  ],
  openGraph: {
    title: "Nevertwice — Postmortem action items that actually get done",
    description:
      "Stop documenting the same root cause twice. Automated escalation, recurrence detection, and completion gates.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
