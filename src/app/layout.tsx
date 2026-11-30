import type { Metadata } from "next";
import { Inter } from "next/font/google";
import HomeCursor from "./home-cursor";
import HomeFooter from "./home-footer";
import SiteLoader from "./site-loader";
import SiteHeader from "./site-header";
import SiteScroll from "./site-scroll";
import { siteName } from "./site";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./hero-utilities.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const allowIndexing = process.env.VOUGE_ALLOW_INDEXING === "true";

export const metadata: Metadata = {
  metadataBase: new URL("https://vougewebdesign.com"),
  title: { default: siteName, template: `%s | ${siteName}` },
  robots: { index: allowIndexing, follow: allowIndexing },
  icons: { icon: { url: "/vouge-icon.png", type: "image/png" } },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <HomeCursor />
        <SiteLoader />
        <SiteScroll />
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <HomeFooter />
      </body>
    </html>
  );
}
