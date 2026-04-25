// Centralized tracking helpers. Pushes standardized events to GTM dataLayer.
// Configure these GTM triggers in your container:
//   - Custom Event: form_submit_success  -> Google Ads Conversion + GA4 Event
//   - Custom Event: whatsapp_click       -> GA4 Event (and optional Ads conversion)
//   - Custom Event: call_click           -> GA4 Event (and optional Ads conversion)

type DLEvent = Record<string, unknown> & { event: string };

const push = (data: DLEvent) => {
  if (typeof window === "undefined") return;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (window as any).dataLayer = (window as any).dataLayer || [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (window as any).dataLayer.push(data);
};

export const trackWhatsAppClick = (source = "generic") => {
  push({ event: "whatsapp_click", click_source: source });
};

export const trackCallClick = (source = "generic") => {
  push({ event: "call_click", click_source: source });
};

export const trackFormSubmitSuccess = (
  formName: string,
  data?: { name?: string; phone?: string; location?: string }
) => {
  // All conversion firing (GA4 + Google Ads) is handled inside GTM,
  // triggered by this single dataLayer event.
  push({
    event: "form_submit_success",
    form_name: formName,
    lead_name: data?.name,
    lead_phone: data?.phone,
    lead_location: data?.location,
  });
};
