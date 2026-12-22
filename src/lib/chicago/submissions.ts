export const chicagoTag = (value: string) => `Location: Chicago\n${value.replace(/^Location: Chicago\s*/i, "").trim()}`;
export const chicagoLaunchRow = (email: string) => ({ Email: email.trim(), Name: "Location: Chicago | Launch list" });
export function trackChicago(event: "chicago_event_inquiry_submit" | "chicago_launch_list_submit" | "chicago_cta_click", details: Record<string, string> = {}) {
  const target = window as Window & { dataLayer?: unknown[] };
  (target.dataLayer ??= []).push({ event, location: "Chicago", ...details });
}
