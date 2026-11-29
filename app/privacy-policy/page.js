import PolicyPage from "@/components/legal/PolicyPage";

export const metadata = {
  title: "Privacy Policy",
  description: "Learn what information Clarivo Accounting collects through this website, how it is used, and how to contact us about it.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: { type: "article", url: "/privacy-policy", title: "Privacy Policy | Clarivo Accounting", description: "How Clarivo Accounting handles information submitted through this website.", images: [{ url: "/images/clarivo-hero.jpg", width: 1536, height: 1024, alt: "Clarivo Accounting tax advisor consultation" }] },
  twitter: { card: "summary_large_image", title: "Privacy Policy | Clarivo Accounting", description: "How Clarivo Accounting handles information submitted through this website.", images: ["/images/clarivo-hero.jpg"] },
};

const sections = [
  {
    title: "Information you submit",
    paragraphs: ["When you request a callback, we collect your name, email address, phone number, selected service, and any optional message you provide. Please do not submit Social Security numbers, tax documents, bank details, passwords, or other sensitive financial information through this website form."],
  },
  {
    title: "How we use information",
    paragraphs: ["We use callback request details to respond to your inquiry, understand which service you are asking about, and manage follow-up. We do not use this form to prepare a tax return or to provide confidential document exchange."],
  },
  {
    title: "Service providers and disclosure",
    paragraphs: ["The form is processed by this website and its configured database provider (Supabase) so your request can be received. Hosting and infrastructure providers may also process technical information needed to deliver and protect the site. We do not sell callback form information or share it for third-party advertising. Information may be disclosed when required by law or to protect the site and its users."],
  },
  {
    title: "Retention and security",
    paragraphs: ["We keep request information for as long as reasonably needed to respond, manage the relationship, and meet applicable recordkeeping requirements. The site uses reasonable technical measures, but no internet transmission or storage system can be guaranteed completely secure."],
  },
  {
    title: "Cookies and analytics",
    paragraphs: ["This site does not currently use advertising pixels or behavior analytics. Our hosting provider may create technical logs such as an IP address, browser type, requested page, and request time for security and operation. Browser and infrastructure behavior can vary by device and deployment."],
  },
  {
    title: "Your choices and requests",
    paragraphs: ["You can ask us to correct or delete information you submitted, subject to records we are required or permitted to keep. To make a request, use the callback form on our contact section and state that it concerns your privacy request. We may need to verify the request before acting."],
  },
  {
    title: "Changes and contact",
    paragraphs: ["We may update this policy as the site or its services change. The date at the top shows when this page was last revised. For a question about this policy, use the contact form linked below."],
  },
];

export default function PrivacyPolicyPage() {
  return <PolicyPage eyebrow="Privacy" title="Privacy Policy" intro="This policy explains how Clarivo Accounting handles information submitted through this website." sections={sections} />;
}
