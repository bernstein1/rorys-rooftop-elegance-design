export const CHICAGO_LIVE = false;
export const CHICAGO_URL = "https://rorysrooftop.com/chicago";
export const CHICAGO_LOGO = "/lovable-uploads/6ec2b153-5a0d-4d69-aa6d-d931b2fb9079.png";
// Swap the hero photo by replacing this pointer file (same name) and updating width/height below.
import heroPhoto from "@/assets/chicago/hero.jpeg.asset.json";
const HERO_ALT = "Open-air rooftop at Rory's Rooftop Chicago with teal high-top seating, colorful lounge chairs and Fulton Market brick buildings beyond";
export type ChicagoImage = { src?: string; alt: string; width: number; height: number };
// Replace src with real Chicago photography only. Keep dimensions accurate to each original.
export const CHICAGO_IMAGES = {
  hero: { src: heroPhoto.url, alt: HERO_ALT, width: 701, height: 436 },
  heroMobile: { src: heroPhoto.url, alt: HERO_ALT, width: 701, height: 436 },
  rooftopWide: { alt: "Open-air rooftop at Rory's Rooftop Chicago", width: 1600, height: 1000 },
  sunset: { alt: "Sunset from Rory's Rooftop Chicago", width: 900, height: 1100 },
  cocktail: { alt: "Drinks at Rory's Rooftop Chicago", width: 900, height: 1100 },
  eventsCorporate: { alt: "Corporate gathering at Rory's Rooftop Chicago", width: 1200, height: 900 },
  eventsSocial: { alt: "Social celebration at Rory's Rooftop Chicago", width: 1200, height: 900 },
  wedding: { alt: "Wedding celebration at Rory's Rooftop Chicago", width: 1400, height: 1000 },
  gallery1: { alt: "Rory's Rooftop Chicago rooftop details", width: 800, height: 1000 },
  gallery2: { alt: "Open-air gathering at Rory's Rooftop Chicago", width: 800, height: 1000 },
  gallery3: { alt: "Evening at Rory's Rooftop Chicago", width: 800, height: 1000 },
  gallery4: { alt: "Rory's Rooftop Chicago above Fulton Market", width: 800, height: 1000 },
  map: { alt: "Entrance to Rory's Rooftop Chicago at 932 W Randolph St", width: 1200, height: 900 },
} satisfies Record<string, ChicagoImage>;
// Close-up photos of dishes and drinks that are also on the Chicago menu. Never a photo of the New York venue.
export const CHICAGO_DISH_PHOTOS = {
  avocadoToast: { src: "/lovable-uploads/97800ff3-e4bd-426e-974e-7ae6c3b68c9e.png", alt: "Avocado toast with poached egg alongside other brunch plates", width: 1280, height: 1920 },
} satisfies Record<string, ChicagoImage>;
export const CHICAGO_FAQS = [
  { question: "Where is Rory's Rooftop Chicago?", answer: "Rory's Rooftop Chicago is at 932 W Randolph St in Fulton Market, in Chicago's West Loop." },
  { question: "When does it open?", answer: "Rory's Rooftop Chicago opens in spring 2027. Join the launch list for opening updates." },
  { question: "Can I book a private event now?", answer: "You can send a private event inquiry now. Share your proposed date, guest count and plans so the team can discuss your event. An inquiry is not a confirmed booking." },
  { question: "Can I host a wedding there?", answer: "Send an inquiry about welcome parties, rehearsal dinners, receptions or after-parties at Rory's Rooftop Chicago. The team can discuss your plans ahead of the spring 2027 opening." },
  { question: "Is it related to Rory's in New York?", answer: "Yes. Chicago is the second Rory's, after Rory's Rooftop in New York's Meatpacking District." },
  { question: "How do I get there by train?", answer: "Take the Green or Pink Line to Morgan station, then walk to 932 W Randolph St in Fulton Market." },
];
export function chicagoStructuredData() {
  return [
    { "@context": "https://schema.org", "@type": "BarOrPub", "@id": `${CHICAGO_URL}#business`, name: "Rory's Rooftop Chicago", url: CHICAGO_URL, description: "An open-air rooftop bar and private event venue in Fulton Market, Chicago's West Loop, opening spring 2027.", address: { "@type": "PostalAddress", streetAddress: "932 W Randolph St", addressLocality: "Chicago", addressRegion: "IL", addressCountry: "US" } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://rorysrooftop.com/" }, { "@type": "ListItem", position: 2, name: "Rory's Rooftop Chicago", item: CHICAGO_URL }] },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: CHICAGO_FAQS.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
  ];
}
