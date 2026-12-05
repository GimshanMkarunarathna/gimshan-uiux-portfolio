import type { Metadata, Viewport } from "next";
import { Outfit, Yellowtail } from "next/font/google";
import { me } from "@/data";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

const yellowtail = Yellowtail({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-yellowtail",
  display: "swap",
});

const siteUrl = me.site;

const TITLE = "Gimshan Menaka — UI/UX, Front-End & Digital Marketing";
const DESCRIPTION =
  "Portfolio of Gimshan Menaka — a Colombo-based UI/UX designer, front-end developer, and digital marketing creative building intuitive digital products.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#070606" },
    { media: "(prefers-color-scheme: light)", color: "#f6f1ec" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: TITLE,
    template: "%s | Gimshan Menaka",
  },
  description: DESCRIPTION,
  keywords: [
    "Gimshan Menaka",
    "UI/UX Designer",
    "Front-End Developer",
    "Digital Marketing",
    "Creative Content",
    "React",
    "Next.js",
    "Flutter",
    "Figma",
    "Firebase",
    "Portfolio",
    "Colombo",
    "Sri Lanka",
  ],
  authors: [{ name: me.name, url: siteUrl }],
  creator: me.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: me.name,
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${me.name} — UI/UX Designer, Front-End Developer & Digital Marketing Creative`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }] },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: me.name,
  url: siteUrl,
  email: `mailto:${me.email}`,
  jobTitle: "UI/UX Designer, Front-End Developer & Digital Marketing Creative",
  address: { "@type": "PostalAddress", addressLocality: "Colombo", addressCountry: "LK" },
  sameAs: [me.linkedin, me.github],
};

const themeScript = `(function(){try{if(localStorage.getItem("theme")==="light"){document.documentElement.dataset.theme="light"}}catch(e){}})();`;

export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${yellowtail.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link
          rel="preload"
          as="image"
          href="/images/shan-1024.webp"
          imageSrcSet={me.photoSrcSet}
          imageSizes="(max-width: 800px) 80vw, 45vw"
          fetchPriority="high"
        />
      </head>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
