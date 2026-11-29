import PolicyPage from "@/components/legal/PolicyPage";

export const metadata = {
  title: "Terms of Use",
  description: "Read the terms for using the Clarivo Accounting website and its callback request form.",
  alternates: { canonical: "/terms-of-service" },
  openGraph: { type: "article", url: "/terms-of-service", title: "Terms of Use | Clarivo Accounting", description: "Terms for using the Clarivo Accounting website.", images: [{ url: "/images/clarivo-hero.jpg", width: 1536, height: 1024, alt: "Clarivo Accounting tax advisor consultation" }] },
  twitter: { card: "summary_large_image", title: "Terms of Use | Clarivo Accounting", description: "Terms for using the Clarivo Accounting website.", images: ["/images/clarivo-hero.jpg"] },
};

const sections = [
  {
    title: "Using this website",
    paragraphs: ["You may use this website for lawful purposes and to learn about Clarivo Accounting's services. Do not interfere with the site's operation, attempt unauthorized access, submit false information, or use the site to transmit harmful code."],
  },
  {
    title: "Information is general",
    paragraphs: ["Website content is general information and is not tax, accounting, legal, or financial advice for your particular situation. Tax rules and filing requirements depend on individual facts and can change. Do not rely on website content as a substitute for advice from a qualified professional who has reviewed your circumstances."],
  },
  {
    title: "No professional relationship from browsing",
    paragraphs: ["Viewing this website or submitting a callback request does not create an accountant-client or other professional relationship. A relationship begins only after Clarivo Accounting confirms acceptance of the work and both parties agree to written engagement terms."],
  },
  {
    title: "Callback requests",
    paragraphs: ["A callback request is an inquiry, not an appointment or commitment to provide services. Availability, scope, timing, and fees are confirmed separately. Do not send tax returns, identification numbers, bank information, passwords, or confidential documents through the website form."],
  },
  {
    title: "Content and third-party sites",
    paragraphs: ["Website text, design, and imagery are provided for this site and may not be copied or reused without permission, except where the law allows. Links to third-party websites are provided for convenience; Clarivo Accounting does not control their content or privacy practices."],
  },
  {
    title: "Availability and liability",
    paragraphs: ["We work to keep the site available and information current, but do not promise uninterrupted access or that every page will always be complete or error-free. To the extent permitted by applicable law, Clarivo Accounting is not responsible for indirect loss arising from use of this general-information website. These terms do not limit rights that cannot legally be limited."],
  },
  {
    title: "Updates and contact",
    paragraphs: ["These terms may change as the website or services change. Continued use after an update means the updated terms apply to future use of the website. Questions can be sent through the contact form."],
  },
];

export default function TermsOfServicePage() {
  return <PolicyPage eyebrow="Website terms" title="Terms of Use" intro="These terms apply to your use of the Clarivo Accounting website and its callback request form." sections={sections} />;
}
