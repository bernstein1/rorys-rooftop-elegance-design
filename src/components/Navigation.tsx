import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, ChevronDown, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { CHICAGO_LIVE } from "@/lib/chicago/config";
import { CHICAGO_INQUIRY_HREF, CHICAGO_NAV_ITEMS, currentCity, showLocations } from "@/lib/chicago/navigation";
import { trackChicago } from "@/lib/chicago/submissions";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();
  const city = currentCity(pathname);
  // Chicago pages carry their own top menu; every other page keeps the New York one.
  const chicago = city === "Chicago";
  const locationsVisible = chicago || showLocations(CHICAGO_LIVE, window.location.hostname);
  // Chicago's longer menu switches to the mobile menu sooner instead of shrinking text.
  const desktopOnly = chicago ? "hidden min-[1440px]:flex items-center gap-1" : locationsVisible ? "hidden xl:flex items-center gap-3" : "hidden md:flex items-center space-x-8";
  const mobileOnly = chicago ? "min-[1440px]:hidden" : locationsVisible ? "xl:hidden" : "md:hidden";
  const locations = [
    { city: "New York", label: "New York", href: "/" },
    { city: "Chicago", label: "Chicago, opening spring 2027", href: "/chicago" },
  ];

  // Update menu and home links
  const navItems = chicago ? CHICAGO_NAV_ITEMS : [
    { name: "Home", href: "/" },
    { name: "Menu", href: "/menu" },
    { name: "Brunch", href: "/brunch" },
    { name: "Weddings", href: "/weddings" },
    { name: "Blog", href: "/blog" },
    { name: "FAQ", href: "/faq" },
  ];

  return (
    <nav
      className="w-full fixed top-0 left-0 z-50 shadow backdrop-blur transition-colors bg-secondary"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to={chicago ? "/chicago" : "/"}>
              <img
                src="/lovable-uploads/6ec2b153-5a0d-4d69-aa6d-d931b2fb9079.png"
                alt="Rory's Rooftop Bar Logo"
                className="h-12 md:h-14 w-auto object-contain"
                style={{ maxHeight: "56px" }}
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className={desktopOnly}>
            {locationsVisible && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="inline-flex items-center gap-1 text-lg text-foreground/90 hover:text-primary font-didot font-medium px-3 py-1 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                    Locations <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="bg-secondary text-foreground border-primary/20 font-didot">
                  {locations.map(location => (
                    <DropdownMenuItem key={location.city} asChild className="text-lg focus:bg-primary/10 focus:text-foreground cursor-pointer">
                      <Link to={location.href} aria-current={city === location.city ? "location" : undefined}>
                        <span className="w-4 mr-2">{city === location.city && <Check className="h-4 w-4" aria-hidden="true" />}</span>
                        {location.label}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-lg text-foreground/90 hover:text-primary font-didot font-medium transition-colors py-1 ${chicago ? "px-2 whitespace-nowrap" : "px-3"} ${
                  item.name === "Blog"
                    ? "story-link"
                    : ""
                }`}
              >
                {item.name}
              </Link>
            ))}
{chicago ? (
              <Button asChild className="ml-4 bg-primary text-primary-foreground shadow-md px-8 py-3" size="lg">
                <Link to={CHICAGO_INQUIRY_HREF} onClick={() => trackChicago("chicago_cta_click", { target: "event", source: "header" })}>Plan an Event</Link>
              </Button>
            ) : (
            <Button
              asChild
              className="ml-8 bg-primary text-primary-foreground shadow-md px-8 py-3"
              size="lg"
            >
              <a
                href="http://resy.com/link?venue_id=91610"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Make Reservation (opens in a new tab)"
              >
                Make Reservation
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </Button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className={mobileOnly}>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={isOpen}
              className="border border-primary text-primary"
            >
              {isOpen ? (
                <X className="h-7 w-7" aria-hidden="true" />
              ) : (
                <Menu className="h-7 w-7" aria-hidden="true" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className={mobileOnly}>
          <div className="px-3 pt-2 pb-4 space-y-1 sm:px-3 bg-background border-b border-border max-h-[calc(100dvh-5rem)] overflow-y-auto">
            {locationsVisible && (
              <div role="group" aria-label="Locations" className="border-b border-border pb-2 mb-2 font-didot">
                <p className="text-lg font-medium px-3 py-2 text-foreground">Locations</p>
                {locations.map(location => (
                  <Link key={location.city} to={location.href} aria-current={city === location.city ? "location" : undefined} onClick={() => setIsOpen(false)} className="flex items-center gap-2 text-lg px-3 py-2 rounded-md text-foreground/90 hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                    <span className="w-4">{city === location.city && <Check className="h-4 w-4" aria-hidden="true" />}</span>
                    {location.label}
                  </Link>
                ))}
              </div>
            )}
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="block text-lg font-didot font-medium px-3 py-2 rounded-md text-foreground/90 hover:bg-primary/10 hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
{chicago ? (
              <Button asChild className="mt-4 w-full bg-primary text-primary-foreground px-8 py-3" size="lg">
                <Link to={CHICAGO_INQUIRY_HREF} onClick={() => { setIsOpen(false); trackChicago("chicago_cta_click", { target: "event", source: "header" }); }}>Plan an Event</Link>
              </Button>
            ) : (
            <Button asChild className="mt-4 w-full bg-primary text-primary-foreground px-8 py-3" size="lg">
              <a
                href="http://resy.com/link?venue_id=91610"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Make Reservation (opens in a new tab)"
              >
                Make Reservation
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </Button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
