import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SERVICE_AREAS, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site-metadata";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Local screens. Local discovery.`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: ["Granville County advertising", "local digital advertising", "local business and event advertising", "Oxford NC business advertising", "digital signage network"],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${SITE_NAME} — Local screens. Local discovery.`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    images: [{ url: "/images/branding/aeb334e8-99ab-440c-9b70-3e9984120fde.png", alt: "Granville Digital Network logo over a black and white Main Street scene" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/branding/aeb334e8-99ab-440c-9b70-3e9984120fde.png"],
    title: `${SITE_NAME} — Local screens. Local discovery.`,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  manifest: "/site.webmanifest",
  appleWebApp: {
    capable: true,
    title: SITE_NAME,
    statusBarStyle: "black-translucent",
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  category: "business",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0d173b" },
  ],
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "AdvertisingAgency",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    areaServed: [
      { "@type": "AdministrativeArea", name: "Granville County, North Carolina" },
      ...SERVICE_AREAS.map((name) => ({ "@type": "City", name: `${name}, North Carolina` })),
    ],
    serviceType: ["Local digital advertising", "Digital signage advertising", "Local business and event promotion"],
  };

  return (
    <html lang="en">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      </body>
    </html>
  );
}
