import type React from "react"
import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import "./globals.css"
import Script from "next/script"
import { ThemeProvider } from "@/components/theme-provider"

// Bundled so builds never depend on fetching from Google Fonts.
const hanken = localFont({ src: "./fonts/hanken.woff2", weight: "500 800", variable: "--font-hanken", display: "swap" })
const mono = localFont({ src: "./fonts/jetbrains-mono.woff2", weight: "400 600", variable: "--font-mono", display: "swap" })

const description = "Physical AI, AI safety, BCI and backend. I build the software behind machines that sense and move, and the checks that keep them safe."

export const metadata: Metadata = {
  metadataBase: new URL("https://pranayjoshi-portfolio.vercel.app"),
  title: "Pranay Joshi",
  description,
  icons: { icon: "/favicon.svg" },
  openGraph: { title: "Pranay Joshi", description, type: "website", images: ["/projects/armed.jpg"] },
  twitter: { card: "summary_large_image", creator: "@pranayjoshi_4", title: "Pranay Joshi", description, images: ["/projects/armed.jpg"] },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08090b" },
    { media: "(prefers-color-scheme: light)", color: "#ebe9e4" },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${hanken.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} storageKey="pj-theme" disableTransitionOnChange>
          {children}
        </ThemeProvider>
        <Script id="ms-clarity" strategy="afterInteractive">{`
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "zjlfe6prln");
        `}</Script>
      </body>
    </html>
  )
}
