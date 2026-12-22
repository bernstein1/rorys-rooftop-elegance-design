import { useEffect, useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import EmailSignup from "@/components/EmailSignup";
import ChicagoHead from "@/components/chicago/ChicagoHead";
import ChicagoMedia from "@/components/chicago/ChicagoMedia";
import ChicagoInquiry from "@/components/chicago/ChicagoInquiry";
import { CHICAGO_FAQS } from "@/lib/chicago/config";
import { trackChicago } from "@/lib/chicago/submissions";
import "@/components/chicago/Chicago.css";

function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || !window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => { if (entries.some(entry => entry.isIntersecting)) { node.classList.add("chi-revealed"); observer.disconnect(); } }, { threshold: .1 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref}>{children}</div>;
}
function CTA({ target = "event", source, children }: { target?: "event" | "launch"; source: string; children?: ReactNode }) {
  return <a className={`chi-button ${target === "launch" ? "chi-button-secondary" : ""}`} href={target === "event" ? "#chicago-inquiry" : "#chicago-launch"} onClick={() => trackChicago("chicago_cta_click", { target, source })}>{children || (target === "event" ? "Plan an event" : "Join the launch list")}</a>;
}
const events = [
  ["Corporate happy hours", "Bring the team above Randolph Street. Send us your plans for a client gathering, a company celebration or an after-work happy hour."],
  ["Birthdays", "A new year, a new rooftop. Tell us about the birthday you have in mind and the people you want around you."],
  ["Engagement parties", "Raise a glass to what comes next. Start planning an open-air celebration with your favorite people in Fulton Market."],
  ["Full rooftop buyouts", "Make the rooftop the setting for your gathering. Ask the team about a full rooftop buyout for your proposed date."],
];
export default function Chicago() {
  return <div className="chicago-page">
    <ChicagoHead />
    <Navigation />
    <main id="main">
      <section className="chi-hero" aria-labelledby="chicago-title">
        <ChicagoMedia slot="hero" label="Above Randolph" hero />
        <div className="chi-wrap">
          <p className="chi-kicker">Fulton Market · Opening spring 2027</p>
          <h1 id="chicago-title">Rory's Rooftop Chicago</h1>
          <p>A rooftop bar above Randolph Street, opening spring 2027 in Fulton Market.</p>
          <div className="chi-actions"><CTA source="hero" /><CTA source="hero" target="launch" /></div>
          <div className="chi-hero-bottom"><span>932 W Randolph St</span><span>A new rooftop. A new city.</span></div>
        </div>
      </section>
      <section className="chi-section"><div className="chi-wrap"><Reveal>
        <p className="chi-kicker">Meet your next rooftop</p>
        <p className="chi-answer">Rory's Rooftop Chicago is an open-air rooftop bar and private event venue at 932 W Randolph St in the Fulton Market district of Chicago's West Loop. It opens in spring 2027 and is the second Rory's, after Rory's Rooftop in New York's Meatpacking District.</p>
        <dl className="chi-facts">
          <div><dt>Address</dt><dd>932 W Randolph St<br />Chicago</dd></div>
          <div><dt>Neighborhood</dt><dd>Fulton Market<br />West Loop</dd></div>
          <div><dt>Opening</dt><dd>Spring 2027</dd></div>
          <div><dt>Nearest train</dt><dd>Morgan<br />Green &amp; Pink Lines</dd></div>
          <div><dt>Good for</dt><dd>Drinks, private events<br />&amp; wedding celebrations</dd></div>
        </dl>
      </Reveal></div></section>
      <section className="chi-section chi-editorial"><div className="chi-wrap"><Reveal>
        <div className="chi-section-heading"><div><p className="chi-kicker">The rooftop</p><h2>Stay for<br />the skyline.</h2></div><p>Drinks with your people. Sunset above Randolph. Open-air evenings and a whole new skyline season.</p></div>
        <div className="chi-rooftop-grid"><ChicagoMedia slot="rooftopWide" label="Open-air, all yours" /><ChicagoMedia slot="sunset" label="Sunset season" /><ChicagoMedia slot="cocktail" label="Another round, above it all" /></div>
      </Reveal></div></section>
      <section className="chi-section chi-editorial"><div className="chi-wrap"><Reveal>
        <div className="chi-split"><div><p className="chi-kicker">Private events</p><h2>A little above<br />the everyday.</h2><p>For the planners, the hosts and the people who bring everyone together. Start with an idea. We’ll talk about the rooftop.</p><div className="chi-actions"><CTA source="private_events" /></div></div><div>{events.map(([title, text]) => <article className="chi-event" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div>
        <div className="chi-event-images"><ChicagoMedia slot="eventsCorporate" label="Out of office, onto the rooftop" /><ChicagoMedia slot="eventsSocial" label="Your people. Your occasion." /></div>
      </Reveal></div></section>
      <section className="chi-section chi-editorial"><div className="chi-wrap"><Reveal><div className="chi-split">
        <ChicagoMedia slot="wedding" label="The beginning of something" />
        <div><p className="chi-kicker">Weddings</p><h2>Your next<br />chapter, elevated.</h2><p>Welcome parties, rehearsal dinners, receptions and after-parties. Bring us your plans for a wedding celebration above Fulton Market.</p><p>Get a feel for Rory’s with <Link className="chi-inline-link" to="/weddings">our New York weddings page</Link> as an example. Chicago details will be discussed with the team.</p><div className="chi-actions"><CTA source="weddings">Plan a wedding celebration</CTA></div></div>
      </div></Reveal></div></section>
      <section className="chi-section chi-form-section" id="chicago-inquiry"><div className="chi-wrap"><div className="chi-split">
        <div><p className="chi-kicker">Start a conversation</p><h2>Let’s make<br />it your occasion.</h2><p>Planning a corporate event, a social celebration or a wedding gathering in Chicago? Share the details here.</p><p>Opening spring 2027. Availability and arrangements are discussed with the team.</p></div><ChicagoInquiry />
      </div></div></section>
      <section className="chi-section"><div className="chi-wrap"><Reveal><div className="chi-split">
        <div><p className="chi-kicker">Getting here</p><h2>Meet us on<br />Randolph.</h2><p>932 W Randolph St<br />Fulton Market, Chicago’s West Loop</p><p><strong>By train</strong><br />Morgan station on the Green and Pink Lines.</p><p><strong>By bus</strong><br />Take the 8 Halsted bus to Randolph.</p><p><strong>By rideshare</strong><br />Drop off at Sangamon and Randolph.</p><p><strong>Parking</strong><br />Paid garages, lots and metered street parking are nearby.</p><a className="chi-button" href="https://www.google.com/maps/dir/?api=1&destination=932%20W%20Randolph%20St%2C%20Chicago%2C%20IL" target="_blank" rel="noopener noreferrer">Get directions<span className="sr-only"> (opens in a new tab)</span></a></div>
        <ChicagoMedia slot="map" label="932 W Randolph St" />
      </div></Reveal></div></section>
      <section className="chi-section chi-editorial"><div className="chi-wrap"><Reveal><p className="chi-kicker">A few things to know</p><h2>Chicago, answered.</h2><div className="chi-faq">{CHICAGO_FAQS.map(({ question, answer }) => <article key={question}><h3>{question}</h3><p>{answer}</p></article>)}</div></Reveal></div></section>
      <div className="chi-wrap"><div className="chi-gallery"><ChicagoMedia slot="gallery1" label="Above the city" /><ChicagoMedia slot="gallery2" label="Golden hour" /><ChicagoMedia slot="gallery3" label="Good company" /><ChicagoMedia slot="gallery4" label="See you in spring" /></div></div>
      <EmailSignup location="Chicago" />
    </main>
    <Footer />
    <div className="chi-mobile-bar" aria-label="Chicago quick actions"><CTA source="mobile_bar" /><CTA source="mobile_bar" target="launch" /></div>
  </div>;
}
