import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, Bus, Car, Clock, MapPin, SquareParking, TrainFront } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import EmailSignup from "@/components/EmailSignup";
import ChicagoHead from "@/components/chicago/ChicagoHead";
import ChicagoMedia from "@/components/chicago/ChicagoMedia";
import ChicagoInquiry from "@/components/chicago/ChicagoInquiry";
import { useChicagoScroll } from "@/components/chicago/useChicagoScroll";
import { CHICAGO_FAQS, CHICAGO_IMAGES, CHICAGO_LOGO, type ChicagoImage } from "@/lib/chicago/config";
import { CHICAGO_MENU_NOTICE, CHICAGO_MENU_PREVIEW } from "@/lib/chicago/menus";
import { CHICAGO_INQUIRY_HREF } from "@/lib/chicago/navigation";
import { trackChicago } from "@/lib/chicago/submissions";
import "@/components/chicago/Chicago.css";

// This page mirrors the New York homepage section by section (same classes), with Chicago content only.
const DIRECTIONS = "https://www.google.com/maps/dir/?api=1&destination=932%20W%20Randolph%20St%2C%20Chicago%2C%20IL";

// Forwards the button styling it receives, like any link inside the shared Button.
const InquiryLink = forwardRef<HTMLAnchorElement, { source: string } & Omit<ComponentPropsWithoutRef<"a">, "href">>(({ source, ...props }, ref) => (
  <Link ref={ref} {...props} to={CHICAGO_INQUIRY_HREF} onClick={() => trackChicago("chicago_cta_click", { target: "event", source })} />
));
InquiryLink.displayName = "InquiryLink";

function Hero() {
  const hero: ChicagoImage = CHICAGO_IMAGES.hero;
  const mobile: ChicagoImage = CHICAGO_IMAGES.heroMobile;
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {hero.src ? (
        <picture>
          {mobile.src && mobile.src !== hero.src && <source media="(max-width: 767px)" srcSet={mobile.src} width={mobile.width} height={mobile.height} />}
          <img src={hero.src} alt={hero.alt} width={hero.width} height={hero.height} {...{ fetchpriority: "high" }} decoding="async" className="chi-hero-photo absolute inset-0 w-full h-full object-cover" />
        </picture>
      ) : <div className="absolute inset-0 bg-primary" />}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black/60 pointer-events-none" />

      <div className="relative z-10 text-center max-w-3xl mx-auto px-4 flex flex-col items-center">
        <img src={CHICAGO_LOGO} alt="Rory's Rooftop Bar Logo" width={320} height={320} decoding="async" className="h-32 md:h-40 w-auto mx-auto mb-1 drop-shadow-lg" style={{ maxHeight: "160px" }} />
        <p aria-hidden="true" className="font-didot text-2xl md:text-3xl text-[#469D93] mb-1 drop-shadow-md">Chicago</p>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 animate-fade-in-up drop-shadow-md">
          Elevate Your Experience
          <span className="sr-only"> at Rory's Rooftop Chicago</span>
        </h1>
        <p className="font-didot text-2xl md:text-3xl text-white mb-6 animate-fade-in-up drop-shadow-md">Opening 2027</p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in">
          <Button asChild size="lg" className="bg-primary text-primary-foreground px-12 py-3 shadow-lg">
            <InquiryLink source="hero">Plan an Event</InquiryLink>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-primary text-primary px-12 py-3">
            <Link to="/chicago/menu">View Menu</Link>
          </Button>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-7 h-7 text-white opacity-85" aria-hidden="true" />
      </div>
    </section>
  );
}

const facts = [
  ["Address", "932 W Randolph St, Chicago"],
  ["Neighborhood", "Fulton Market, West Loop"],
  ["Opening", "Spring 2027"],
  ["Nearest train", "Morgan, Green & Pink Lines"],
  ["Good for", "Drinks, private events & wedding celebrations"],
];
function About() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              About Our Rooftop Bar
              <br />
              <span className="text-primary">in Fulton Market</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Rory's Rooftop Chicago is an open-air rooftop bar and private event venue at 932 W Randolph St in the Fulton Market district of Chicago's West Loop. It opens in spring 2027 and is the second Rory's, after Rory's Rooftop in New York's Meatpacking District.
            </p>
            <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
              {facts.map(([term, detail]) => (
                <div key={term}>
                  <dt className="text-sm font-semibold text-primary uppercase tracking-wide">{term}</dt>
                  <dd className="text-lg text-muted-foreground">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative">
            <ChicagoMedia slot="rooftopWide" label="Open-air, all yours" className="w-full h-96 rounded-lg shadow-2xl" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg pointer-events-none"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

const features = [
  { title: "ANOTHER ROUND, ABOVE IT ALL", description: "Drinks with your people.", cta: "DRINK MENU", to: "/chicago/menu", slot: "cocktail" },
  { title: "SUNSET SEASON", description: "Sunset above Randolph.", cta: "BRUNCH MENU", to: "/chicago/brunch", slot: "sunset" },
  { title: "STAY FOR THE SKYLINE", description: "Open-air evenings and a whole new skyline season.", cta: "FOOD MENU", to: "/chicago/menu", slot: "gallery1" },
] as const;
function RooftopFeatures() {
  return (
    <section id="the-rooftop" className="py-20 bg-secondary scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-didot text-3xl md:text-4xl text-primary text-center mb-12">Rooftop Experience</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map(feature => (
            <Card key={feature.title} className="bg-secondary border-0 shadow-lg overflow-hidden text-center flex flex-col">
              <div className="w-full h-80 mb-6">
                <ChicagoMedia slot={feature.slot} label={feature.title} bare className="w-full h-full rounded-lg" />
              </div>
              <div className="p-6 pt-0 flex flex-col flex-1">
                <h3 className="text-primary mb-4 font-didot text-2xl">{feature.title}</h3>
                <p className="font-body text-foreground mb-6 leading-relaxed">{feature.description}</p>
                <Button asChild variant="outline" className="w-full mt-auto">
                  <Link to={feature.to}>{feature.cta}</Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function MenuPreview() {
  return (
    <section id="menu" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Signature Sips & <span className="text-primary">Bites</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">A preview of the Chicago menu. {CHICAGO_MENU_NOTICE}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-10">
          {CHICAGO_MENU_PREVIEW.map(item => (
            <Card key={item.name} className="relative overflow-hidden group h-80 rounded-lg shadow-lg border-0">
              {item.image
                ? <img src={item.image.src} alt={item.image.alt} width={item.image.width} height={item.image.height} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                : <ChicagoMedia slot={item.slot} label={item.name} bare className="!absolute inset-0 w-full h-full" />}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-didot text-white drop-shadow-lg">
                  <Link to={item.to} className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:underline">{item.name}</Link>
                </h3>
              </div>
            </Card>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button asChild size="lg" variant="outline">
            <Link to="/chicago/menu">View Full Menu</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

const events = [
  ["Corporate happy hours", "Bring the team above Randolph Street. Send us your plans for a client gathering, a company celebration or an after-work happy hour."],
  ["Birthdays", "A new year, a new rooftop. Tell us about the birthday you have in mind and the people you want around you."],
  ["Engagement parties", "Raise a glass to what comes next. Start planning an open-air celebration with your favorite people in Fulton Market."],
  ["Full rooftop buyouts", "Make the rooftop the setting for your gathering. Ask the team about a full rooftop buyout for your proposed date."],
];
function PrivateEvents() {
  return (
    <section id="private-events" className="py-20 bg-background scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <ChicagoMedia slot="eventsCorporate" label="Out of office, onto the rooftop" className="w-full h-96 rounded-lg shadow-2xl" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg pointer-events-none"></div>
          </div>
          <div className="bg-secondary p-8 md:p-12 rounded-lg">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">PRIVATE EVENTS</h2>
            <p className="text-lg text-foreground leading-relaxed mb-8">
              For the planners, the hosts and the people who bring everyone together. Start with an idea. We’ll talk about the rooftop.
            </p>
            <ul className="space-y-4 text-foreground mb-8">
              {events.map(([title, text]) => (
                <li key={title} className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <div>
                    <h3 className="text-xl font-semibold text-primary">{title}</h3>
                    <p className="text-foreground">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Button size="lg" variant="outline" asChild>
              <InquiryLink source="private_events">INQUIRE TODAY</InquiryLink>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

const travel = [
  [TrainFront, "By train", "Morgan station on the Green and Pink Lines."],
  [Bus, "By bus", "Take the 8 Halsted bus to Randolph."],
  [Car, "By rideshare", "Drop off at Sangamon and Randolph."],
  [SquareParking, "Parking", "Paid garages, lots and metered street parking are nearby."],
] as const;
function Visit() {
  return (
    <section id="getting-here" className="py-20 bg-muted/30 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Visit <span className="text-primary">Rory's Rooftop Chicago</span>
          </h2>
          <p className="text-lg text-muted-foreground">Meet us on Randolph, in Fulton Market.</p>
        </div>
        <div className="grid lg:grid-cols-3 gap-8">
          <Card className="p-6">
            <div className="flex items-start space-x-4">
              <MapPin className="w-6 h-6 text-primary mt-1" aria-hidden="true" />
              <div>
                <h3 className="text-lg font-semibold mb-2">Location</h3>
                <p className="text-muted-foreground">932 W Randolph St<br />Fulton Market, Chicago’s West Loop</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <h3 className="sr-only">Getting here</h3>
            <div className="space-y-3">
              {travel.map(([Icon, title, text]) => (
                <div key={title} className="flex items-start">
                  <Icon className="text-primary mr-3 mt-1 shrink-0" aria-hidden="true" />
                  <p className="text-muted-foreground"><span className="font-medium text-foreground">{title}</span><br />{text}</p>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-start space-x-4">
              <Clock className="w-6 h-6 text-primary mt-1" aria-hidden="true" />
              <div>
                <h3 className="text-lg font-semibold mb-3">Opening</h3>
                <p className="text-muted-foreground">Opening spring 2027</p>
              </div>
            </div>
          </Card>
        </div>
        <div className="flex flex-col sm:flex-row gap-6 justify-center mt-10">
          <Button asChild size="lg" className="px-12 py-3 shadow-lg">
            <InquiryLink source="visit">Plan an Event</InquiryLink>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={DIRECTIONS} target="_blank" rel="noopener noreferrer">
              Get Directions
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

function Weddings() {
  return (
    <section id="weddings" className="py-20 bg-background scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Weddings
              <br />
              <span className="text-primary">Your next chapter, elevated</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Welcome parties, rehearsal dinners, receptions and after-parties. Bring us your plans for a wedding celebration above Fulton Market.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Get a feel for Rory’s with <Link className="text-primary hover:underline font-medium" to="/weddings">our New York weddings page</Link> as an example. Chicago details will be discussed with the team.
            </p>
            <Button size="lg" variant="outline" asChild>
              <InquiryLink source="weddings">PLAN A WEDDING CELEBRATION</InquiryLink>
            </Button>
          </div>
          <div className="relative">
            <ChicagoMedia slot="wedding" label="The beginning of something" className="w-full h-96 rounded-lg shadow-2xl" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg pointer-events-none"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Inquiry() {
  return (
    <section id="chicago-inquiry" className="py-20 bg-secondary scroll-mt-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Plan an <span className="text-primary">Event</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Planning a corporate event, a social celebration or a wedding gathering in Chicago? Share the details here. Opening spring 2027. Availability and arrangements are discussed with the team.
          </p>
        </div>
        <Card className="p-6 md:p-8"><ChicagoInquiry /></Card>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="py-20 bg-background scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Chicago, <span className="text-primary">Answered</span>
          </h2>
        </div>
        <div className="grid lg:grid-cols-2 gap-8">
          {CHICAGO_FAQS.map(({ question, answer }) => (
            <Card key={question} className="p-6">
              <h3 className="text-lg font-semibold mb-2">{question}</h3>
              <p className="text-muted-foreground">{answer}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Chicago() {
  useChicagoScroll();
  return (
    <div id="main" className="min-h-screen bg-background chicago-page">
      <ChicagoHead />
      <Navigation />
      <main>
        <Hero />
        <About />
        <RooftopFeatures />
        <EmailSignup location="Chicago" />
        <MenuPreview />
        <PrivateEvents />
        {/* No Instagram section: Chicago has no account yet. */}
        <Visit />
        <Weddings />
        <Inquiry />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
