import { describe, expect, it } from "vitest";
import { currentCity, showLocations } from "./navigation";

describe("Locations discovery", () => {
  it.each([
    "localhost", "127.0.0.1",
    "id-preview--4a1efce0-117d-41b3-92ed-2ca013fd033b.lovable.app",
    "id-preview-6--4a1efce0-117d-41b3-92ed-2ca013fd033b.lovable.app",
    "id-preview-dee05c3--4a1efce0-117d-41b3-92ed-2ca013fd033b.lovable.app",
    "preview-3--rorys.workspace.lovable.app",
    "project--4a1efce0-117d-41b3-92ed-2ca013fd033b-dev.lovable.app",
    "4a1efce0-117d-41b3-92ed-2ca013fd033b.lovableproject.com",
    "live--4a1efce0-117d-41b3-92ed-2ca013fd033b-thr_abc.workspace.lovable.app",
  ])("shows Locations in preview before launch: %s", host => expect(showLocations(false, host)).toBe(true));
  it.each([
    "rorysrooftop.com", "www.rorysrooftop.com", "rorys-rooftop-elegance-design.lovable.app",
    "project--4a1efce0-117d-41b3-92ed-2ca013fd033b.lovable.app",
    "id-preview--rorys.example.com", "rorys.lovable.app", "preview--rorys.lovable.app.evil.com",
  ])("hides Locations on public hosts until launch: %s", host => {
    expect(showLocations(false, host)).toBe(false);
    expect(showLocations(true, host)).toBe(true);
  });
  it("marks Chicago only on Chicago pages and keeps other pages New York", () => {
    expect(currentCity("/chicago")).toBe("Chicago");
    expect(currentCity("/chicago/")).toBe("Chicago");
    for (const path of ["/", "/menu", "/weddings", "/chicago-other"]) expect(currentCity(path)).toBe("New York");
  });
});