import type { Metadata } from "next";
import "./globals.css";
import s from "./layout/layout.module.scss";
import { GlobalContextProvider } from "./context/global.context";
import { SmoothScrollContextProvider } from "./layout/SmoothScroll/SmoothScroll";
import { LayoutOverlays } from "./layout/LayoutOverlays/LayoutOverlays";
import { cn } from "@/lib/utils";
import { SEO } from "@/helpers/seo";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { prime_regular } from "@/fonts/fonts";
import {
  Header,
  Footer,
  BlurWrapper,
  MenuWindow,
} from "./layout/index";

export const metadata: Metadata = SEO.rootMetadata();

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
    >
      <body 
        className={cn(
          "min-h-full flex flex-col",
          prime_regular.className,
        )}
      >
        <JsonLd data={SEO.localBusinessJsonLd()} />
        <GlobalContextProvider>
          <SmoothScrollContextProvider>
            <MenuWindow />
            <BlurWrapper className={s.wrapper}>
              <Header />
              <main className="min-h-screen">
                {children}
              </main>
              <Footer />
            </BlurWrapper>
            <LayoutOverlays />
          </SmoothScrollContextProvider>
        </GlobalContextProvider>
      </body>
    </html>
  );
}
