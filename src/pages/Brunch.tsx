import SEO from "@/components/SEO";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

type MenuItem = {
  name: string;
  tags?: string;
  description?: string;
  price?: string;
};

const ENTREES: MenuItem[] = [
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

const SANDWICHES: MenuItem[] = [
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

const SIDES: MenuItem[] = [
  { name: "Eggs", tags: "vegan", price: "$6" },
  { name: "Bacon", price: "$6" },
  { name: "Sausage", price: "$6" },
  { name: "Toast", tags: "vegan", price: "$5" },
  { name: "Breakfast Potatoes", tags: "vegan", price: "$5" },
  { name: "Fresh Fruit", tags: "vegan", price: "$5" },
  { name: "Avocado", tags: "vegan", price: "$5" },
];

const BRUNCH_COCKTAILS: MenuItem[] = [
  {
    name: "Bottomless Bloody Marys, Mimosas & Draft Miller Lite",
    price: "$25",
    description:
      "90 minute time limit. Everyone at table must participate. Does not extend into mini golf courses. A food item must be ordered to activate promotion.",
  },
  {
    name: "Espresso Martini",
    description: "Tequila Reposado, Coffee Liqueur, Demerara Syrup, Cold Brew",
    price: "$16",
  },
  { name: "Aperol Spritz", price: "$16" },
  { name: "Hugo Spritz", price: "$16" },
];

const ItemRow = ({ item }: { item: MenuItem }) => (
  <div className="flex justify-between items-start gap-4">
    <div className="flex-1">
      <h3 className="font-semibold text-lg">
        {item.name}
        {item.tags && <span className="ml-2 text-xs font-normal text-muted-foreground align-middle">{item.tags}</span>}
      </h3>
      {item.description && <p className="text-sm text-muted-foreground italic">{item.description}</p>}
    </div>
    {item.price && <span className="font-bold text-lg text-primary whitespace-nowrap">{item.price}</span>}
  </div>
);

export default function Brunch() {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={"Brunch Menu | Rory's Rooftop Bar NYC"}
        description={"Brunch at Rory's Rooftop NYC — Saturdays & Sundays, 12pm–4pm. Bottomless brunch cocktails, entrees, sandwiches, and skyline views in the Meatpacking District."}
        path="/brunch"
      />
      <Navigation />
      <main className="max-w-4xl mx-auto px-4 pt-32 pb-16">
        <h1 className="font-hero text-4xl md:text-6xl text-center mb-4">Brunch</h1>
        <p className="font-body text-center text-muted-foreground mb-2 text-sm uppercase tracking-wide">
          Saturdays & Sundays · Served 12pm–4pm
        </p>
        <p className="font-body text-center text-muted-foreground mb-10 italic text-sm">
          Please notify your server of any food allergies or dietary restrictions. Gluten-friendly options available.
        </p>

        <section className="mb-12">
          <h2 className="font-section-header text-2xl border-b-2 border-primary/20 pb-2 mb-6">Entrees</h2>
          <div className="grid gap-6">
            {ENTREES.map((item) => (
              <ItemRow key={item.name} item={item} />
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="font-section-header text-2xl border-b-2 border-primary/20 pb-2 mb-2">Sandwiches</h2>
          <p className="text-sm text-muted-foreground mb-6">choice of: fresh fruit, breakfast potatoes or french fries</p>
          <div className="grid gap-6">
            {SANDWICHES.map((item) => (
              <ItemRow key={item.name} item={item} />
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="font-section-header text-2xl border-b-2 border-primary/20 pb-2 mb-6">Sides</h2>
          <div className="grid sm:grid-cols-2 gap-x-10 gap-y-4">
            {SIDES.map((item) => (
              <ItemRow key={item.name} item={item} />
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="font-section-header text-2xl border-b-2 border-primary/20 pb-2 mb-6">Brunch Cocktails</h2>
          <div className="grid gap-6">
            {BRUNCH_COCKTAILS.map((item) => (
              <ItemRow key={item.name} item={item} />
            ))}
          </div>
        </section>

        <div className="text-center mt-16 p-8 bg-secondary/30 rounded-2xl">
          <h2 className="font-section-header text-2xl mb-4">Ready to Experience Rory's?</h2>
          <p className="font-body text-muted-foreground mb-8">
            Join us for weekend brunch with skyline views in the heart of the Meatpacking District.
          </p>
          <a
            href="https://resy.com/rorysrooftop"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-primary text-primary-foreground px-10 py-4 rounded-full font-medium hover:bg-primary/90 transition-all transform hover:scale-105"
          >
            Make a Reservation
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
