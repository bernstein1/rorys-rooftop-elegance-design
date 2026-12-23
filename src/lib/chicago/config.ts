export const CHICAGO_LIVE = false;
export const CHICAGO_URL = "https://rorysrooftop.com/chicago";
export const CHICAGO_LOGO = "/lovable-uploads/6ec2b153-5a0d-4d69-aa6d-d931b2fb9079.png";
// The hero is an AI recreation of the real rooftop photo. Swap it by pointing this import at another pointer file and updating width/height below.
import heroPhoto from "@/assets/chicago/chicago-rooftop-hero-ai.webp.asset.json";
// The original real photo of the rooftop; used as the share image.
import heroOriginal from "@/assets/chicago/hero.jpeg.asset.json";
export const CHICAGO_SHARE_IMAGE = heroOriginal.url;
import cocktailToast from "@/assets/chicago/cocktail-toast.png.asset.json";
import burgerFries from "@/assets/chicago/burger-fries.png.asset.json";
import rooftopSeating from "@/assets/chicago/rooftop-summer-soft.webp.asset.json";
import exteriorPuttery from "@/assets/chicago/chicago-exterior-puttery.webp.asset.json";
const HERO_ALT = "Open-air rooftop at Rory's Rooftop Chicago with teal high-top seating, colorful lounge chairs and Fulton Market brick buildings beyond";
export type ChicagoImage = { src?: string; alt: string; width: number; height: number; objectPosition?: string };
// Hero, sunset and eventsCorporate show Chicago; rooftopWide is the Chicago building exterior; other slots reuse owner-approved photos without identifying them as Chicago.
export const CHICAGO_IMAGES = {
  hero: { src: heroPhoto.url, alt: HERO_ALT, width: 2560, height: 1592 },
  heroMobile: { src: heroPhoto.url, alt: HERO_ALT, width: 2560, height: 1592 },
  rooftopWide: { src: exteriorPuttery.url, alt: "Brick corner building with the Puttery sign on its top floor", width: 1541, height: 1020, objectPosition: "50% 45%" },
  sunset: { src: rooftopSeating.url, alt: "Chicago rooftop with teal chairs, high-top tables, cushioned lounge seating and overhead string lights", width: 1080, height: 810, objectPosition: "55% 55%" },
  cocktail: { src: "/lovable-uploads/6a6bcbe3-b86b-441d-a54c-3c7bd47ea431.png", alt: "Two hands toasting orange and pink cocktails in front of a bar lined with bottles", width: 1280, height: 1920, objectPosition: "50% 65%" },
  eventsCorporate: { src: rooftopSeating.url, alt: "Chicago rooftop with teal chairs, high-top tables, cushioned lounge seating and overhead string lights", width: 1080, height: 810, objectPosition: "55% 55%" },
  eventsSocial: { alt: "Social celebration at Rory's Rooftop Chicago", width: 1200, height: 900 },
  wedding: { src: "/lovable-uploads/wedding-ceremony.jpg", alt: "Rooftop wedding ceremony setup with rows of wooden chairs, a petal-lined aisle and a floral arch", width: 1920, height: 1440, objectPosition: "50% 45%" },
  gallery1: { src: "/lovable-uploads/97800ff3-e4bd-426e-974e-7ae6c3b68c9e.png", alt: "Avocado toast with poached egg alongside other brunch plates", width: 1280, height: 1920 },
  gallery2: { src: cocktailToast.url, alt: "Two hands toasting orange and pink cocktails at a bar lined with bottles", width: 760, height: 636, objectPosition: "50% 60%" },
  gallery3: { src: burgerFries.url, alt: "Cheeseburger with lettuce, tomato and sauce served with golden fries", width: 1440, height: 1084, objectPosition: "50% 50%" },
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
