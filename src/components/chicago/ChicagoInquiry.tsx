import { useEffect, useRef, useState } from "react";
import useTripleSeatEmbed from "@/hooks/useTripleSeatEmbed";
import { chicagoTag, trackChicago } from "@/lib/chicago/submissions";
import { CHICAGO_LEAD_FORM_ID, CHICAGO_TRIPLESEAT_PUBLIC_KEY, CHICAGO_HOSTED_FORM_URL } from "@/lib/chicago/inquiry";

type JQueryField = { val: (value?: string) => string | JQueryField };
type FakeForm = { find: (selector: string) => JQueryField };
type TSApi = { custom_pre_submit_hook?: (form: FakeForm) => void; custom_success_callback?: (message: string, id: unknown) => void };
export default function ChicagoInquiry() {
  const { status, error } = useTripleSeatEmbed({ containerId: "chicago-tripleseat", leadFormId: CHICAGO_LEAD_FORM_ID, publicKey: CHICAGO_TRIPLESEAT_PUBLIC_KEY, inline: true, loadTimeoutMs: 15000 });
  const [received, setReceived] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (status !== "ready") return;
    const container = document.getElementById("chicago-tripleseat");
    const ts = (window as Window & { TS?: TSApi }).TS;
    if (!container) return;
    // Keep all fields and labels supplied by Chicago's form, including tracking inputs.
    container.querySelectorAll<HTMLInputElement>("input[name='lead_form_id']").forEach(input => { input.value = String(CHICAGO_LEAD_FORM_ID); });
    container.querySelectorAll<HTMLInputElement>("input[aria-required='true']").forEach(input => { input.required = true; });
    const email = container.querySelector<HTMLInputElement>("#lead_email_address"); if (email) email.type = "email";
    const phone = container.querySelector<HTMLInputElement>("#lead_phone_number"); if (phone) phone.type = "tel";
    const submit = container.querySelector<HTMLInputElement>("#lead_submit"); if (submit) submit.value = "Send Chicago inquiry";
    if (!ts) return;
    const previousPre = ts.custom_pre_submit_hook;
    const previousSuccess = ts.custom_success_callback;
    ts.custom_pre_submit_hook = fakeForm => {
      const notes = fakeForm.find("[name='lead[additional_information]']"); notes.val(chicagoTag(String(notes.val() ?? "")));
    };
    ts.custom_success_callback = (_message, id) => { if (id) { setReceived(true); trackChicago("chicago_event_inquiry_submit"); } };
    return () => { ts.custom_pre_submit_hook = previousPre; ts.custom_success_callback = previousSuccess; };
  }, [status]);
  return <div className="chi-inquiry">
    <p className="chi-kicker">Location: Chicago</p>
    <p>Tell us what you have in mind. This is an inquiry, not a confirmed booking.</p>
    <p className="chi-form-status" role="status">{received ? "Your Chicago inquiry has been received." : status === "ready" ? "" : error ? "The inquiry form could not load. Please use the link below to open it in a new tab." : "Loading the Chicago inquiry form…"}</p>
    <form ref={formRef} aria-label="Chicago event inquiry" onSubmit={e => { e.preventDefault(); if (formRef.current?.reportValidity()) formRef.current.querySelector<HTMLInputElement>("#lead_submit")?.click(); }}>
      <div id="chicago-tripleseat" hidden={received} />
    </form>
    <p className="mt-4 text-sm"><a href={CHICAGO_HOSTED_FORM_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">Trouble with the form? Open it in a new tab</a></p>
  </div>;
}
