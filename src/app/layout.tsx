import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/ui/SmoothScroll";
import CustomCursor from "@/components/ui/CustomCursor";
import MeshBackground from "@/components/ui/MeshBackground";
import { PROFILE } from "@/utils/constants";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: `${PROFILE.name} | Premium Developer Portfolio`,
  description: PROFILE.bio,
  keywords: [
    "Mandava Sumanth",
    "Java Developer",
    "Spring Boot Developer",
    "Backend Developer",
    "AI Agent Engineer",
    "Portfolio",
    "Next.js Portfolio"
  ],
  authors: [{ name: PROFILE.name }],
  creator: PROFILE.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sumanth-portfolio.vercel.app",
    title: `${PROFILE.name} | Premium Developer Portfolio`,
    description: PROFILE.bio,
    siteName: `${PROFILE.name} Portfolio`,
    images: [
      {
        url: "https://sumanth-portfolio.vercel.app/images/profile.webp",
        width: 1200,
        height: 630,
        alt: `${PROFILE.name} Developer Workspace`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} | Premium Developer Portfolio`,
    description: PROFILE.bio,
    images: ["https://sumanth-portfolio.vercel.app/images/profile.webp"],
    creator: "@sumanth_mandava_07",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0F19",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured Data (JSON-LD) for Search Engine Optimization
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": PROFILE.name,
    "url": "https://sumanth-portfolio.vercel.app",
    "image": "https://sumanth-portfolio.vercel.app/images/profile.webp",
    "sameAs": [
      PROFILE.github,
      PROFILE.linkedin,
      PROFILE.leetcode,
      PROFILE.instagram
    ],
    "jobTitle": "Backend Developer",
    "worksFor": {
      "@type": "Organization",
      "name": "Freelance"
    },
    "alumniOf": {
      "@type": "EducationalOrganization",
      "name": "RVR AND JC COLLEGE OF ENGINEERING"
    },
    "description": PROFILE.bio
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased min-h-screen bg-bg-void text-gray-100 flex flex-col">
        {/* Particle and Mesh Backdrop */}
        <MeshBackground />
        
        {/* Floating Custom Cursor */}
        <CustomCursor />
        
        {/* Lenis Smooth Scroll Container */}
        <SmoothScroll>
          <div className="flex-1 flex flex-col relative z-10 select-none">
            {children}
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
