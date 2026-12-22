/** Host classification controls discovery only, never access or authorization. */
export function isLovablePreview(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
  if (/^[a-z0-9-]+\.(?:lovableproject|lovableproject-dev)\.com$/.test(host)) return true;
  if (!/\.(?:lovable\.app|gpt-eng\.com|gptengineer\.run)$/.test(host)) return false;
  const label = host.split(".")[0];
  if (/^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/.test(label)) return true;
  if (/^project--[0-9a-f-]{36}-dev$/.test(label)) return true;
  return /^live--[0-9a-f-]{36}(?:-thr[_-][a-z0-9]+)?$/.test(label) && host.split(".").length === 4;
}

export function showLocations(chicagoLive: boolean, hostname: string): boolean {
  return chicagoLive || isLovablePreview(hostname);
}

export function currentCity(pathname: string): "New York" | "Chicago" {
  return pathname === "/chicago" || pathname.startsWith("/chicago/") ? "Chicago" : "New York";
}