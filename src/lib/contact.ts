import site from "@/data/site";

export function emailLink(
  subject = "Project Enquiry — KreepyCode",
  body?: string
) {
  const params = new URLSearchParams({ subject });
  if (body) params.set("body", body);
  return `mailto:${site.contact.email}?${params.toString().replace(/\+/g, "%20")}`;
}

export function gmailComposeLink(
  subject = "Project Enquiry — KreepyCode",
  body?: string
) {
  const params = new URLSearchParams({
    view: "cm",
    to: site.contact.email,
    su: subject,
  });
  if (body) params.set("body", body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export function whatsappLink(
  message = "Hi! I'd like to discuss a website or web app project with KreepyCode."
) {
  return `https://wa.me/${site.contact.phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
