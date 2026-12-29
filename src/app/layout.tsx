import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Providers } from "@/components/providers";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeBootstrap } from "@/components/ThemeBootstrap";
import { themeInitScript } from "@/lib/theme-init";
import { buildCsp } from "@/lib/csp";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#06070F" },
    { media: "(prefers-color-scheme: light)", color: "#F4F2EE" },
  ],
};

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://devtechedge.github.io/pulsar"),
  title: {
    default: "Pulsar - The Signal Layer for Decentralized AI Compute",
    template: "%s · Pulsar",
  },
  description:
    "PULSAR is the utility token powering decentralized AI compute - pay $PULSAR to run models, earn $PULSAR by supplying GPU power. On Base.",
  keywords: [
    "Pulsar",
    "$PULSAR",
    "decentralized AI",
    "AI compute",
    "Base",
    "ERC-20",
    "GPU network",
    "inference",
    "utility token",
  ],
  authors: [{ name: "Pulsar Compute" }],
  creator: "Pulsar Compute",
  openGraph: {
    title: "Pulsar - The Signal Layer for Decentralized AI Compute",
    description:
      "Pay $PULSAR to run AI inference. Earn $PULSAR by supplying GPU power. Deflationary by design, on Base.",
    url: "https://devtechedge.github.io/pulsar",
    siteName: "Pulsar",
    type: "website",
    locale: "en_US",
    images: [{ url: 'https://devtechedge.github.io/pulsar/og.png', width: 1200, height: 630, alt: 'pulsar' }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pulsar - The Signal Layer for Decentralized AI Compute",
    description:
      "Pay $PULSAR to run AI inference. Earn $PULSAR by supplying GPU power. On Base.",
    creator: "@pulsarcompute",
    images: ['https://devtechedge.github.io/pulsar/og.png'],
  },
  icons: {
    icon: "favicon.svg",
    apple: "favicon.svg",
  },
  robots: { index: true, follow: true },
};

const contentSecurityPolicy = buildCsp(process.env.NODE_ENV !== "production");

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" data-theme="dark" style={{ colorScheme: "dark" }} suppressHydrationWarning>
      <head>
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <meta httpEquiv="Content-Security-Policy" content={contentSecurityPolicy} />
        {/* Inline FOUC-prevention script - sets theme class before paint.
            JSX defaults to "dark" so SSR + first paint is always dark (no FOUC).
            The script + ThemeBootstrap then upgrade to the user's preferred theme
            (stored or system) before React commits its hydration pass. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} font-body antialiased bg-background text-foreground min-h-screen min-w-0 flex flex-col overflow-x-hidden selection:bg-pulsar/30 selection:text-white`}
      >
        <ThemeBootstrap />
        <ThemeProvider>
          <Providers>{children}</Providers>
        </ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
