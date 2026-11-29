export const privacyPolicySections = [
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

export const termsOfServiceSections = [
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

export const legalPages = {
  privacy: {
    eyebrow: "Privacy",
    title: "Privacy Policy",
    intro: "This policy explains how Clarivo Accounting handles information submitted through this website.",
    metaTitle: "Privacy Policy",
    metaDescription: "Learn what information Clarivo Accounting collects through this website, how it is used, and how to contact us about it.",
    openGraphDescription: "How Clarivo Accounting handles information submitted through this website.",
    sections: privacyPolicySections,
  },
  terms: {
    eyebrow: "Website terms",
    title: "Terms of Use",
    intro: "These terms apply to your use of the Clarivo Accounting website and its callback request form.",
    metaTitle: "Terms of Use",
    metaDescription: "Read the terms for using the Clarivo Accounting website and its callback request form.",
    openGraphDescription: "Terms for using the Clarivo Accounting website.",
    sections: termsOfServiceSections,
  },
};
