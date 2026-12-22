// Chicago's own copy of the menus. Edit here freely: the New York pages keep their own data in src/pages/Menu.tsx and src/pages/Brunch.tsx.
// Left out on purpose because they are New York-specific: brunch days and hours, reservation links, venue wording,
// the two draft beers named after New York places, and the mini golf sentence in the bottomless brunch terms.
import { CHICAGO_DISH_PHOTOS, CHICAGO_URL, type ChicagoImage } from "./config";

export type ChicagoMenuItem = { name: string; tags?: string; description?: string; price?: string; addons?: string };
export type ChicagoMenuSection = { title: string; note?: string; twoColumn?: boolean; items: ChicagoMenuItem[] };
export type ChicagoMenuPage = { path: string; heading: string; title: string; description: string; sections: ChicagoMenuSection[] };

export const CHICAGO_MENU_NOTICE = "Opening spring 2027. Menu and prices subject to change.";
export const CHICAGO_ALLERGY_NOTICE = "Please notify your server of any food allergies or dietary restrictions. Gluten-friendly options available.";

const MENU_DATA: Record<string, ChicagoMenuItem[]> = {
  "Shareable PLATES": [
    { name: "Smoked Chicken Nachos", description: "smoked pulled chicken, jack cheese, sweet corn chow chow, poblano crema, fresno chiles, cilantro, house salsa roja", price: "$22", addons: "add guacamole 3" },
    { name: "House Cut Fries", description: "served with all the sauces", price: "$16" },
    { name: "Spicy Tuna Crispy Rice", description: "ahi tuna, gochujang aioli, avocado, sliced fresno, togarashi", price: "$16" },
    { name: "Shrimp Toast", description: "seasoned shrimp, crispy brioche, gochujang aioli, charred scallion aioli, micro cilantro", price: "$15" },
    { name: "Grilled Wings", description: "basil-pecorino ranch, house fresno hot sauce", price: "$18" },
  ],
  "Stacked HANDHELDS": [
    { name: "Ahi Tuna Burger", description: "seared ahi burger, smashed avocado, shredded romaine, pickled red onion, lemon-wasabi mayo, house-baked sesame seed bun", price: "$24" },
    { name: "Smash Burger", description: "double smash patty, cooper's sharp, house pickles, shredded lettuce, tomato, dijonnaise, house-baked sesame seed bun", price: "$25" },
    { name: "Rory's Chicken Club", description: "grilled chicken cutlet, applewood bacon, provolone, avocado, tomato, pickled red onions, arugula, pepperoncini aioli, toasted ciabatta", price: "$26" },
    { name: "Hot Chicken Sandwich", description: "crispy chicken thigh, sichuan peppercorn rub, green cabbage, sriracha pickles, charred scallion mayo, house-baked sesame seed bun", price: "$24" },
  ],
  "Signature ENTRÉES": [
    { name: "Pipette alla Vodka", description: "vodka sauce, fresno, pecorino, basil", price: "$25", addons: "add crispy or grilled chicken 8" },
    { name: "Miso Salmon", description: "miso glaze, broccolini, ginger rice, micro cilantro", price: "$27" },
    { name: "Steak Frites", description: "american wagyu flat iron steak, red chimichurri, house cut fries, charred scallion aioli", price: "$48" },
  ],
  "Fresh SALADS": [
    { name: "Kale Caesar", description: "massaged kale, miso caesar dressing, pecorino, panko breadcrumbs", price: "$18", addons: "add crispy or grilled chicken 8, or salmon 12" },
    { name: "Panzanella", description: "arugula, heirloom cherry tomatoes, pickled red onion, capers, grilled ciabatta, lemon-chili vinaigrette, whipped tahini", price: "$18", addons: "add crispy or grilled chicken 8, or salmon 12" },
  ],
  "Sweet FINISHES": [
    { name: "Skillet Cookie", description: "brown butter chocolate chip cookie, vanilla ice cream, sprinkles", price: "$18" },
  ],
  "Signature COCKTAILS": [
    { name: "Transfusion", description: "Vodka, Blackberry Liqueur, Lemon, Ginger Beer", price: "$18" },
    { name: "Tee Time Espresso", description: "Vanilla Vodka, Coffee Liqueur, Cold Brew, Sugarcane", price: "$18" },
    { name: "Green Jacket", description: "Gin, Cucumber Juice, Basil, Lime, Sugarcane", price: "$18" },
    { name: "Clubhouse Cooler", description: "Gin, Watermelon Syrup, Lemon, Seltzer", price: "$18" },
    { name: "Water Hazard", description: "Vodka, Blue Curacao, Lemon, Sugarcane, Saline, Seltzer", price: "$18" },
    { name: "Smoky Fairway", description: "Tequila, Mezcal, Pineapple, Lime", price: "$18" },
    { name: "Birdie Breeze", description: "Tequila, Hibiscus Syrup, Lemon, Seltzer", price: "$18" },
    { name: "Tropic Tides", description: "White Rum, Passion Fruit, Pineapple, Coconut", price: "$18" },
  ],
  "MOCKTAILS": [
    { name: "Berry Basil Smash", description: "Mixed Berries, Basil, Lemon, Simple Syrup, Seltzer", price: "$14" },
    { name: "Tropical Ginger Cooler", description: "Pineapple, Coconut, Lime, Ginger Beer", price: "$14" },
    { name: "Chip Crush", description: "Strawberry, Passionfruit, Orange, Seltzer", price: "$14" },
  ],
  "DRAFT BEER": [
    { name: "Michelob Ultra", price: "$10" },
    { name: "Miller Lite", price: "$10" },
    { name: "Modelo", price: "$10" },
    { name: "Heineken", price: "$10" },
    { name: "Kona Big Wave", price: "$10" },
    { name: "Dogfish Head 60-Minute IPA", price: "$10" },
    { name: "Bells Hazy Hearted IPA", price: "$10" },
    { name: "Sam Adam's Rotating", price: "$10" },
  ],
  "BOTTLES & CANS": [
    { name: "Sun Cruiser", price: "$10" },
    { name: "High Noon", price: "$10" },
    { name: "Budweiser", price: "$10" },
    { name: "Bud Light", price: "$10" },
    { name: "Athletic N/A Golden", price: "$10" },
    { name: "Athletic N/A IPA", price: "$10" },
  ],
  "WINE": [
    { name: "House Cabernet", price: "$14" },
    { name: "House Pinot Noir", price: "$14" },
    { name: "House Sauvignon Blanc", price: "$14" },
    { name: "House Chardonnay", price: "$14" },
    { name: "House Rosé", price: "$14" },
    { name: "House Prosecco", price: "$14" },
  ],
  "NON-ALCOHOLIC": [
    { name: "Icelandic Glacial Sparkling", price: "$9" },
    { name: "Icelandic Glacial Still", price: "$9" },
    { name: "Redbull", price: "$7" },
    { name: "Coca Cola", price: "$4" },
  ],
};

const ENTREES: ChicagoMenuItem[] = [
  {
    name: "Brioche Berry Explosion",
    tags: "vegan",
    description: "Brioche french toast topped with fresh fruit, berry coulis, served with syrup",
    price: "$18",
  },
  {
    name: "Short Stack",
    tags: "vegan",
    description: "3 classic buttermilk pancakes, served with syrup and butter",
    price: "$16",
  },
  {
    name: "Avocado Toast",
    tags: "vegan",
    description: "Artisan bread, poached egg, grape tomatoes, hot honey, everything bagel seasoning, chili flakes",
    price: "$18",
  },
  {
    name: "Steak & Eggs",
    tags: "GF",
    description: "8oz marinated skirt steak, 2 eggs, breakfast potatoes, salsa verde",
    price: "$32",
  },
  {
    name: "Brisket Breakfast Bowl",
    tags: "GF",
    description: "Brisket, potatoes, salsa verde, peppers, onions, pepper jack cheese, egg, topped with red dragon sauce and green onions",
    price: "$24",
  },
  {
    name: "Chilaquiles",
    tags: "vegan · GF",
    description: "Salsa Roja, corn tortillas, over easy egg, jalapeños, avocado, lime crema and green onions",
    price: "$18",
  },
];

const SANDWICHES: ChicagoMenuItem[] = [
  {
    name: "Sunrise Sandwich",
    tags: "vegan",
    description: "Artisan bread, egg whites, cheddar cheese, spinach, avocado, house sauce",
    price: "$20",
  },
  {
    name: "Breakfast Smashburger",
    description: "Two smash patties, bacon, egg, cheese, lettuce, tomato, pickle",
    price: "$25",
  },
  {
    name: "Chicken & Biscuits",
    description: "Fried chicken, buttermilk biscuit, pepper jack cheese, hot honey butter",
    price: "$20",
  },
  {
    name: "The Classic",
    description: "Bacon, egg, and American cheese",
    price: "$19",
  },
  {
    name: "The Sanctuary Sandwich",
    tags: "vegan",
    description: "Artisan bread, over easy eggs, lettuce, tomato, pickle, dijon aioli",
    price: "$19",
  },
  {
    name: "Breakfast Burrito",
    description: "Scrambled eggs, bacon, sausage, pepper jack and Monterey cheese blend, potatoes, pico de gallo, served with salsa",
    price: "$20",
  },
];

const SIDES: ChicagoMenuItem[] = [
  { name: "Eggs", tags: "vegan", price: "$6" },
  { name: "Bacon", price: "$6" },
  { name: "Sausage", price: "$6" },
  { name: "Toast", tags: "vegan", price: "$5" },
  { name: "Breakfast Potatoes", tags: "vegan", price: "$5" },
  { name: "Fresh Fruit", tags: "vegan", price: "$5" },
  { name: "Avocado", tags: "vegan", price: "$5" },
];

const BRUNCH_COCKTAILS: ChicagoMenuItem[] = [
  {
    name: "Bottomless Bloody Marys, Mimosas & Draft Miller Lite",
    price: "$25",
    description:
      "90 minute time limit. Everyone at table must participate. A food item must be ordered to activate promotion.",
  },
  {
    name: "Espresso Martini",
    description: "Tequila Reposado, Coffee Liqueur, Demerara Syrup, Cold Brew",
    price: "$16",
  },
  { name: "Aperol Spritz", price: "$16" },
  { name: "Hugo Spritz", price: "$16" },
];

export const CHICAGO_MENU_PAGES = {
  menu: {
    path: "/chicago/menu",
    heading: "Menu",
    title: "Menu | Rory's Rooftop Chicago, Fulton Market",
    description: "The Rory's Rooftop Chicago menu: shareable plates, handhelds, entrées, salads, cocktails, wine and beer. Opening spring 2027 in Fulton Market. Menu and prices subject to change.",
    sections: Object.entries(MENU_DATA).map(([title, items]) => ({ title, items })),
  },
  brunch: {
    path: "/chicago/brunch",
    heading: "Brunch",
    title: "Brunch Menu | Rory's Rooftop Chicago, Fulton Market",
    description: "The Rory's Rooftop Chicago brunch menu: entrees, sandwiches, sides and brunch cocktails. Opening spring 2027 in Fulton Market. Menu and prices subject to change.",
    sections: [
      { title: "Entrees", items: ENTREES },
      { title: "Sandwiches", note: "choice of: fresh fruit, breakfast potatoes or french fries", items: SANDWICHES },
      { title: "Sides", twoColumn: true, items: SIDES },
      { title: "Brunch Cocktails", items: BRUNCH_COCKTAILS },
    ],
  },
} satisfies Record<string, ChicagoMenuPage>;

/** Menu and breadcrumb structured data built only from the text the page shows. */
export function chicagoMenuStructuredData(page: ChicagoMenuPage) {
  const url = `https://rorysrooftop.com${page.path}`;
  return [
    {
      "@context": "https://schema.org", "@type": "Menu", "@id": `${url}#menu`, name: `Rory's Rooftop Chicago ${page.heading}`, url, description: CHICAGO_MENU_NOTICE,
      hasMenuSection: page.sections.map(section => ({
        "@type": "MenuSection", name: section.title, ...(section.note ? { description: section.note } : {}),
        hasMenuItem: section.items.map(item => ({
          "@type": "MenuItem", name: item.name, ...(item.description ? { description: item.description } : {}),
          ...(item.price ? { offers: { "@type": "Offer", price: item.price.replace("$", ""), priceCurrency: "USD" } } : {}),
        })),
      })),
    },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://rorysrooftop.com/" },
      { "@type": "ListItem", position: 2, name: "Rory's Rooftop Chicago", item: CHICAGO_URL },
      { "@type": "ListItem", position: 3, name: page.heading, item: url },
    ] },
  ];
}

const previewItem = (page: keyof typeof CHICAGO_MENU_PAGES, name: string) => {
  const item = (CHICAGO_MENU_PAGES[page].sections as ChicagoMenuSection[]).flatMap(section => section.items).find(entry => entry.name === name);
  if (!item) throw new Error(`Chicago menu preview item not found: ${name}`);
  return item.name;
};
type PreviewSlot = "gallery2" | "gallery3" | "gallery4";
type PreviewItem = { name: string; to: string; slot: PreviewSlot; image?: ChicagoImage };
/**
 * Homepage menu preview. Names come from the Chicago menu data above.
 * `image` comes from CHICAGO_DISH_PHOTOS in the config and may only be a close-up of that same dish or drink (never a venue photo); without it the brand artwork slot shows.
 */
export const CHICAGO_MENU_PREVIEW: PreviewItem[] = [
  { name: previewItem("menu", "Tropic Tides"), to: "/chicago/menu", slot: "gallery2" },
  { name: previewItem("menu", "Smash Burger"), to: "/chicago/menu", slot: "gallery3" },
  { name: previewItem("brunch", "Avocado Toast"), to: "/chicago/brunch", slot: "gallery4", image: CHICAGO_DISH_PHOTOS.avocadoToast },
];
