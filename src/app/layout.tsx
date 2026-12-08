import "@/styles/globals.css";

import { type Metadata } from "next";
import { GeistSans } from "geist/font/sans";

import { Providers } from "@/components/providers";

export const metadata: Metadata = {
  title: "Artemecion",
  description: "Save your bills like the moogles would",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
  // The app has its own dark mode; this stops the Dark Reader extension from
  // rewriting inline styles before hydration, which React reports as a mismatch.
  other: { "darkreader-lock": "true" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="h-full">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
