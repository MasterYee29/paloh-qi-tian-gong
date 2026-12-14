import "./globals.css";
export const metadata = {
  title: "巴罗齐天宫 | Paloh Qi Tian Gong",
  description:
    "Explore Paloh’s Qi Tian Gong in Johor, Malaysia. Discover the story of the Great Sage, take a 3D temple tour and explore temple gifts.",
  icons: { icon: "/favicon.svg" },
};
export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <link
          rel="preload"
          href="/brush.woff"
          as="font"
          type="font/woff"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
