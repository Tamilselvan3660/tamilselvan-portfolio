import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { SmoothScrollProvider } from "@/animations/SmoothScrollProvider";
import { ThemeProvider } from "@/hooks/useTheme";
import { PageShell } from "@/layouts/PageShell";
import { SITE_CONFIG } from "@/config/site";
import "@/styles/globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE_CONFIG.ownerName} — ${SITE_CONFIG.roleTitle}`,
    template: `%s | ${SITE_CONFIG.ownerName}`,
  },
  description: `${SITE_CONFIG.tagline} B.E. Computer Science and Engineering student at VSB Engineering College specializing in Full Stack Development, AI & Agentic Systems, and 3D Web.`,
  keywords: [
    "Tamilselvan",
    "Full Stack Developer",
    "AI Engineer",
    "Creative Technologist",
    "React Three Fiber",
    "Next.js Portfolio",
    "Agentic AI",
    "VSB Engineering College",
  ],
  authors: [{ name: SITE_CONFIG.ownerName }],
  creator: SITE_CONFIG.ownerName,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: `${SITE_CONFIG.ownerName} Portfolio`,
    title: `${SITE_CONFIG.ownerName} — ${SITE_CONFIG.roleTitle}`,
    description: SITE_CONFIG.tagline,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.ownerName} — ${SITE_CONFIG.roleTitle}`,
    description: SITE_CONFIG.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08080C" },
    { media: "(prefers-color-scheme: light)", color: "#FAF8F9" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#08080C] font-sans text-white antialiased">
        <ThemeProvider>
          <SmoothScrollProvider>
            <PageShell>{children}</PageShell>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
