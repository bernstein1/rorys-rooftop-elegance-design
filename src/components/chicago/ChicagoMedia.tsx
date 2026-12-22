import { CHICAGO_IMAGES, CHICAGO_LOGO, type ChicagoImage } from "@/lib/chicago/config";
export default function ChicagoMedia({ slot, label, hero = false }: { slot: keyof typeof CHICAGO_IMAGES; label: string; hero?: boolean }) {
  const image: ChicagoImage = CHICAGO_IMAGES[slot];
  const mobile: ChicagoImage = CHICAGO_IMAGES.heroMobile;
  return <div className={`chi-media chi-media-${slot}`}>
    {image.src ? <picture>
      {hero && mobile.src && mobile.src !== image.src && <source media="(max-width: 767px)" srcSet={mobile.src} width={mobile.width} height={mobile.height} />}
      <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading={hero ? "eager" : "lazy"} {...(hero ? { fetchpriority: "high" } : {})} />
    </picture> : <div className="chi-art" aria-label={`${label} — Rory's brand artwork, Chicago photography coming soon`} role="img">
      <span className="chi-art-ring" aria-hidden="true" />
      <img src={CHICAGO_LOGO} alt="" width="240" height="160" loading={hero ? "eager" : "lazy"} />
      <span className="chi-art-label" aria-hidden="true">{label}<small>Chicago · Spring 2027</small></span>
    </div>}
  </div>;
}
