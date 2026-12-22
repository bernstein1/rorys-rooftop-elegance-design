import { useEffect, useRef, useState } from "react";
import useTripleSeatEmbed from "@/hooks/useTripleSeatEmbed";
import { chicagoTag, trackChicago } from "@/lib/chicago/submissions";

type JQueryField = { val: (value?: string) => string | JQueryField };
type FakeForm = { find: (selector: string) => JQueryField; append: (html: string) => unknown };
type TSApi = { custom_pre_submit_hook?: (form: FakeForm) => void; custom_success_callback?: (message: string, id: unknown) => void };
export default function ChicagoInquiry() {
  const { status, error } = useTripleSeatEmbed({ containerId: "chicago-tripleseat", leadFormId: 44808, publicKey: "ea1b9e9398812b6177ebfb0f6c6077f9dd47cd76", inline: true, loadTimeoutMs: 15000 });
  const [received, setReceived] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (status !== "ready") return;
    const container = document.getElementById("chicago-tripleseat");
    const ts = (window as Window & { TS?: TSApi }).TS;
    if (!container || !ts) return;
    // The existing Tripleseat form is adapted only within the Chicago container.
    container.querySelectorAll(".ts_extension, .ts_company, .ts_email_opt_out, .ts_contact_preference, .ts_start_time, .ts_end_time, .ts_referral_source, #other_referral_text, h2").forEach(el => el.remove());
    const relabel = (id: string, text: string) => { const label = container.querySelector(`label[for='${id}']`); if (label) label.textContent = text; };
    relabel("lead_guest_count", "Guest count");
    relabel("lead_additional_information", "Notes");
    relabel("lead_event_description", "Event type");
    container.querySelectorAll<HTMLInputElement>("input[aria-required='true']").forEach(input => { input.required = true; });
    const email = container.querySelector<HTMLInputElement>("#lead_email_address"); if (email) email.type = "email";
    const phone = container.querySelector<HTMLInputElement>("#lead_phone_number"); if (phone) phone.type = "tel";
    const count = container.querySelector<HTMLInputElement>("#lead_guest_count"); if (count) { count.type = "number"; count.min = "1"; count.step = "1"; }
    const submit = container.querySelector<HTMLInputElement>("#lead_submit"); if (submit) submit.value = "Send Chicago inquiry";
    const previousPre = ts.custom_pre_submit_hook;
    const previousSuccess = ts.custom_success_callback;
    ts.custom_pre_submit_hook = fakeForm => {
      const notes = fakeForm.find("[name='lead[additional_information]']"); notes.val(chicagoTag(String(notes.val() ?? "")));
      // The shared form requires a company; Chicago does not ask for one, so the tag fills it.
      fakeForm.append('<input type="hidden" name="lead[company]" value="Location: Chicago" />');
      const type = fakeForm.find("[name='lead[event_description]']"); type.val(`Location: Chicago | ${String(type.val() ?? "").trim()}`);
    };
    ts.custom_success_callback = (_message, id) => { if (id) { setReceived(true); trackChicago("chicago_event_inquiry_submit"); } };
    return () => { ts.custom_pre_submit_hook = previousPre; ts.custom_success_callback = previousSuccess; };
  }, [status]);
  return <div className="chi-inquiry">
    <p className="chi-kicker">Location: Chicago</p>
    <p>Tell us what you have in mind. This is an inquiry, not a confirmed booking.</p>
    <p className="chi-form-status" role="status">{received ? "Your Chicago inquiry has been received." : status === "ready" ? "" : error ? "The inquiry form could not load. Please refresh to try again." : "Loading the Chicago inquiry form…"}</p>
    <form ref={formRef} aria-label="Chicago event inquiry" onSubmit={e => { e.preventDefault(); if (formRef.current?.reportValidity()) formRef.current.querySelector<HTMLInputElement>("#lead_submit")?.click(); }}>
      <div id="chicago-tripleseat" hidden={received} />
    </form>
  </div>;
}
