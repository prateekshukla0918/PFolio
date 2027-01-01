import "@fontsource-variable/manrope";
import "@fontsource-variable/space-grotesk";
import "./styles.css";
import { profile } from "../config/data";
import { origin } from "../config/site";
const title = profile.name + " — " + profile.role + " | PRATEEK.EXE";
export const metadata = {
  metadataBase: new URL(origin),
  title,
  description: profile.summary,
  openGraph: {
    title,
    description: profile.summary,
    images: [
      {
        url: "/studio-preview.jpg",
        width: 1200,
        height: 630,
        alt: "Prateek Shukla’s 3D engineering studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.summary,
    images: ["/studio-preview.jpg"],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: profile.name,
              url: origin,
              knowsAbout: [
                "AI engineering",
                "Distributed systems",
                "Full-stack development",
                "DevOps",
              ],
              sameAs: Object.values(profile.links),
            }),
          }}
        />
      </body>
    </html>
  );
}
