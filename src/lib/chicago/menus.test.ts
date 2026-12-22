import { describe, expect, it } from "vitest";
import { CHICAGO_ALLERGY_NOTICE, CHICAGO_MENU_NOTICE, CHICAGO_MENU_PAGES, chicagoMenuStructuredData } from "./menus";
import { CHICAGO_NAV_ITEMS } from "./navigation";

const pages = Object.values(CHICAGO_MENU_PAGES);
describe("Chicago menu pages", () => {
  it("carries nothing specific to New York", () => {
    expect(JSON.stringify([CHICAGO_MENU_PAGES, CHICAGO_MENU_NOTICE, CHICAGO_ALLERGY_NOTICE])).not.toMatch(/new york|nyc|high line|meatpacking|resy|golf|brooklyn|coney island|saturday|sunday|12pm|646|!/i);
  });
  it("shows the opening notice and keeps the allergy notice", () => {
    expect(CHICAGO_MENU_NOTICE).toBe("Opening spring 2027. Menu and prices subject to change.");
    expect(CHICAGO_ALLERGY_NOTICE).toContain("food allergies");
  });
  it("keeps New York prices for copied items", () => {
    const find = (page: keyof typeof CHICAGO_MENU_PAGES, name: string) => CHICAGO_MENU_PAGES[page].sections.flatMap(s => s.items as { name: string; price?: string }[]).find(i => i.name === name)?.price;
    expect(find("menu", "Smash Burger")).toBe("$25");
    expect(find("menu", "Steak Frites")).toBe("$48");
    expect(find("brunch", "Steak & Eggs")).toBe("$32");
    expect(find("brunch", "Bottomless Bloody Marys, Mimosas & Draft Miller Lite")).toBe("$25");
  });
  it("gives each page its own title, description and address", () => {
    for (const key of ["title", "description", "path"] as const) expect(new Set(pages.map(p => p[key])).size).toBe(pages.length);
  });
  it("outputs menu structured data that matches the listed items", () => {
    for (const page of pages) {
      const [menu] = chicagoMenuStructuredData(page) as [{ "@type": string; hasMenuSection: { name: string; hasMenuItem: { name: string; description?: string; offers?: { price: string } }[] }[] }, unknown];
      expect(menu["@type"]).toBe("Menu");
      expect(menu.hasMenuSection.map(s => s.name)).toEqual(page.sections.map(s => s.title));
      expect(menu.hasMenuSection.flatMap(s => s.hasMenuItem.map(i => [i.name, i.description, i.offers && `$${i.offers.price}`])))
        .toEqual(page.sections.flatMap(s => (s.items as { name: string; description?: string; price?: string }[]).map(i => [i.name, i.description, i.price])));
    }
  });
  it("lists the Chicago top menu in the requested order", () => {
    expect(CHICAGO_NAV_ITEMS.map(i => [i.name, i.href])).toEqual([
      ["Menu", "/chicago/menu"], ["Brunch", "/chicago/brunch"], ["The Rooftop", "/chicago#the-rooftop"], ["Private Events", "/chicago#private-events"],
      ["Weddings", "/chicago#weddings"], ["Getting Here", "/chicago#getting-here"], ["FAQ", "/chicago#faq"],
    ]);
  });
});
