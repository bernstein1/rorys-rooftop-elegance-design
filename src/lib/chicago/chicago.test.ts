import { describe, it, expect } from "vitest";
import { CHICAGO_LIVE, CHICAGO_FAQS, CHICAGO_IMAGES, chicagoStructuredData } from "./config";
import { chicagoTag, chicagoLaunchRow, trackChicago } from "./submissions";
describe("Chicago launch rules", () => {
  it("keeps Chicago hidden and noindex before launch", () => expect(CHICAGO_LIVE).toBe(false));
  it("tags inquiry notes once with Chicago even if edited", () => { expect(chicagoTag("Birthday")).toBe("Location: Chicago\nBirthday"); expect(chicagoTag("Location: Chicago\nBirthday")).toBe("Location: Chicago\nBirthday"); });
  it("keeps Chicago launch signups identifiable without changing the schema", () => expect(chicagoLaunchRow(" person@example.com ")).toEqual({ Email: "person@example.com", Name: "Location: Chicago | Launch list" }));
  it("never emits New York conversion names or personal details", () => { (window as Window & { dataLayer: unknown[] }).dataLayer = []; trackChicago("chicago_cta_click", { source: "hero", target: "event" }); expect((window as Window & { dataLayer: unknown[] }).dataLayer).toEqual([{ event: "chicago_cta_click", location: "Chicago", source: "hero", target: "event" }]); });
  it("uses exactly the visible FAQs and a separate Chicago business identity", () => { const data = chicagoStructuredData(); expect(data[2].mainEntity).toEqual(CHICAGO_FAQS.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } }))); expect(data[0]["@id"]).toBe("https://rorysrooftop.com/chicago#business"); expect(data[0]).not.toHaveProperty("telephone"); });
  it("starts every named photo slot empty rather than using other-city imagery", () => { expect(Object.keys(CHICAGO_IMAGES)).toHaveLength(13); expect(Object.values(CHICAGO_IMAGES).every(image => !(image as {src?:string}).src && image.width > 0 && image.height > 0 && image.alt.length > 0)).toBe(true); });
});
