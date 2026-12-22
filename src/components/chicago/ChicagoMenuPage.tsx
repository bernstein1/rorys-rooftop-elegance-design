import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useChicagoMeta } from "@/components/chicago/ChicagoHead";
import { useChicagoScroll } from "@/components/chicago/useChicagoScroll";
import { CHICAGO_IMAGES, CHICAGO_LIVE, CHICAGO_LOGO } from "@/lib/chicago/config";
import { CHICAGO_ALLERGY_NOTICE, CHICAGO_MENU_NOTICE, chicagoMenuStructuredData, type ChicagoMenuItem, type ChicagoMenuPage as Page } from "@/lib/chicago/menus";
import { trackChicago } from "@/lib/chicago/submissions";
import "@/components/chicago/Chicago.css";

const ItemRow = ({ item }: { item: ChicagoMenuItem }) => (
  <div className="flex justify-between items-start gap-4">
    <div className="flex-1">
      <h3 className="font-semibold text-lg">
        {item.name}
        {item.tags && <span className="ml-2 text-xs font-normal text-muted-foreground align-middle">{item.tags}</span>}
      </h3>
      {item.description && <p className="text-sm text-muted-foreground italic">{item.description}</p>}
      {item.addons && <p className="text-xs text-muted-foreground mt-1">{item.addons}</p>}
    </div>
    {item.price && <span className="font-bold text-lg text-primary whitespace-nowrap">{item.price}</span>}
  </div>
);

/** Same layout as the New York menu pages, with Chicago's own data, notices and buttons. */
export default function ChicagoMenuPage({ page, source }: { page: Page; source: string }) {
  useChicagoMeta();
  useChicagoScroll();
  const button = "inline-block px-10 py-4 rounded-full font-medium transition-all transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";
  return (
    <div className="min-h-screen bg-background chicago-menu-page">
      <SEO title={page.title} description={page.description} path={page.path} noindex={!CHICAGO_LIVE} image={CHICAGO_IMAGES.hero.src || CHICAGO_LOGO} jsonLd={chicagoMenuStructuredData(page)} />
      <Helmet><meta name="twitter:card" content="summary_large_image" /></Helmet>
      <Navigation />
      <main className="max-w-4xl mx-auto px-4 pt-32 pb-16">
        <h1 className="font-hero text-4xl md:text-6xl text-center mb-4">{page.heading}</h1>
        <p className="font-body text-center text-muted-foreground mb-2 text-sm uppercase tracking-wide">Rory's Rooftop Chicago · Fulton Market</p>
        <p className="font-body text-center text-foreground mb-2 text-sm">{CHICAGO_MENU_NOTICE}</p>
        <p className="font-body text-center text-muted-foreground mb-10 italic text-sm">{CHICAGO_ALLERGY_NOTICE}</p>

        {page.sections.map(section => (
          <section key={section.title} className="mb-12">
            <h2 className={`font-section-header text-2xl border-b-2 border-primary/20 pb-2 ${section.note ? "mb-2" : "mb-6"}`}>{section.title}</h2>
            {section.note && <p className="text-sm text-muted-foreground mb-6">{section.note}</p>}
            <div className={section.twoColumn ? "grid sm:grid-cols-2 gap-x-10 gap-y-4" : "grid gap-6"}>
              {section.items.map(item => <ItemRow key={item.name} item={item} />)}
            </div>
          </section>
        ))}

        <div className="text-center mt-16 p-8 bg-secondary/30 rounded-2xl">
          <h2 className="font-section-header text-2xl mb-4">Rory's Rooftop Chicago</h2>
          <p className="font-body text-muted-foreground mb-8">Opening spring 2027 above Randolph Street in Fulton Market.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/chicago#chicago-inquiry" onClick={() => trackChicago("chicago_cta_click", { target: "event", source })} className={`${button} bg-primary text-primary-foreground hover:bg-primary/90`}>Plan an event</Link>
            <Link to="/chicago#chicago-launch" onClick={() => trackChicago("chicago_cta_click", { target: "launch", source })} className={`${button} border border-primary text-primary hover:bg-primary/10`}>Join the launch list</Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
