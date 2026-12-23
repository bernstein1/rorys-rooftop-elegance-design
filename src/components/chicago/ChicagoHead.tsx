import { useLayoutEffect } from "react";
import { Helmet } from "react-helmet-async";
import SEO from "@/components/SEO";
import { CHICAGO_IMAGES, CHICAGO_LIVE, CHICAGO_LOGO, CHICAGO_SHARE_IMAGE, chicagoStructuredData, type ChicagoImage } from "@/lib/chicago/config";
/** Keeps the starting page's New York metadata from mixing with a Chicago page's own. */
export function useChicagoMeta() {
  useLayoutEffect(() => {
    const originals = Array.from(document.head.querySelectorAll<HTMLMetaElement>('meta:not([data-rh])')).filter(meta => /^(description|keywords|author|twitter:)/.test(meta.name) || meta.getAttribute("property")?.startsWith("og:"));
    originals.forEach(meta => meta.remove());
    return () => { originals.forEach(meta => document.head.appendChild(meta)); };
  }, []);
}
export default function ChicagoHead() {
  useChicagoMeta();
  const hero: ChicagoImage = CHICAGO_IMAGES.hero;
  const mobile: ChicagoImage = CHICAGO_IMAGES.heroMobile;
  const split = Boolean(hero.src && mobile.src && mobile.src !== hero.src);
  return <>
    <SEO title="Rory's Rooftop Chicago | Fulton Market Rooftop Bar & Events" description="A rooftop bar and private event venue at 932 W Randolph St in Chicago's Fulton Market, opening spring 2027. Plan an event or join the launch list." path="/chicago" noindex={!CHICAGO_LIVE} image={CHICAGO_SHARE_IMAGE} jsonLd={chicagoStructuredData()} />
    <Helmet>
      <meta name="twitter:card" content="summary_large_image" />
      <link rel="preload" as="image" href={hero.src || CHICAGO_LOGO} media={split ? "(min-width: 768px)" : undefined} />
      {split && <link rel="preload" as="image" href={mobile.src} media="(max-width: 767px)" />}
    </Helmet>
  </>;
}
