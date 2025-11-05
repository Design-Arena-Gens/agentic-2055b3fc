export const metadata = {
  title: "NovaLearn ? Next-generation learning, powered by AI",
  description: "A modern education platform delivering personalized, mastery-based learning for every student.",
  metadataBase: new URL("https://agentic-2055b3fc.vercel.app"),
  openGraph: {
    title: "NovaLearn ? Next-generation learning",
    description: "Personalized, mastery-based learning for every student.",
    url: "https://agentic-2055b3fc.vercel.app",
    siteName: "NovaLearn",
    images: [
      { url: "/og.png", width: 1200, height: 630, alt: "NovaLearn" }
    ],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "NovaLearn ? Next-generation learning",
    description: "Personalized, mastery-based learning for every student.",
    images: ["/og.png"]
  }
};

import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
