import { CHICAGO_IMAGES, CHICAGO_LOGO, type ChicagoImage } from "@/lib/chicago/config";
/** A Chicago photo slot: the real photo when the config has one, otherwise brand artwork in the same box. */
export default function ChicagoMedia({ slot, label, className = "", bare = false }: { slot: keyof typeof CHICAGO_IMAGES; label: string; className?: string; bare?: boolean }) {
  const image: ChicagoImage = CHICAGO_IMAGES[slot];
  return <div className={`chi-media chi-media-${slot} ${bare ? "chi-media-bare" : ""} ${className}`}>
    {image.src ? <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" style={{ objectPosition: image.objectPosition ?? "center" }} />
      : <div className="chi-art" aria-label={`${label} — Rory's brand artwork, Chicago photography coming soon`} role="img">
        <span className="chi-art-ring" aria-hidden="true" />
        <img src={CHICAGO_LOGO} alt="" width="240" height="160" loading="lazy" />
        <span className="chi-art-label" aria-hidden="true">{label}<small>Chicago · Spring 2027</small></span>
      </div>}
  </div>;
}
