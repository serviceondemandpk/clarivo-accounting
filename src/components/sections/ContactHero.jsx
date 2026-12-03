"use client";
import { usePathname, useRouter } from "next/navigation";
import { site } from "@/config/site";

export default function ContactHero() {
    const router = useRouter();
  const pathname = usePathname();
    const handleConsultationClick = (e) => {
    if (pathname === "/contact-us") {
      e.preventDefault();

      const contactSection = document.getElementById("contact-section");

      if (contactSection) {
        contactSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }
  };
  
  return (
    <section className="relative min-h-[780px] overflow-hidden bg-[#0b0f0d]">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/contact-hero.png')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Additional subtle dark gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/55" />

      {/* Content */}
      <div className="relative z-10 flex min-h-[780px] items-center justify-center px-5 py-24 sm:px-8">
        <div className="mx-auto flex max-w-[850px] flex-col items-center text-center">

          {/* Team / Avatar Row */}
          <div className="mb-8 flex items-center justify-center gap-3">
            
            {/* Avatars */}
            <div className="flex -space-x-2">
              <Avatar
                src="/images/avatar-1.jpg"
                alt="Maya"
              />

              <Avatar
                src="/images/avatar-2.jpg"
                alt="Priya"
              />

              <Avatar
                src="/images/avatar-3.jpg"
                alt="Daniel"
              />
            </div>

            <p className="ml-1 text-[14px] font-medium tracking-[-0.01em] text-white/75 sm:text-[15px]">
              Clarivo Accounting takes new client calls
            </p>
          </div>

          {/* Heading */}
          <h1 className="max-w-[700px] text-[58px] font-medium leading-[0.98] tracking-[-0.055em] sm:text-[76px] lg:text-[82px]">
            <span className="block text-white">
              Talk to a CPA
            </span>

            <span className="block text-white/55">
              this week
            </span>
          </h1>

          {/* Description */}
          <p className="mt-8 max-w-[650px] text-[16px] leading-[1.55] tracking-[-0.01em] text-white/75 sm:text-[18px]">
            Free 30 minute call. Bring last year’s return and we will show you
            what we would change.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
            
            <a
            href="/contact-us"
              onClick={handleConsultationClick}
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-[8px] bg-white px-5 text-[14px] font-semibold text-[#151916] transition hover:bg-white/90"
            >
              Book a free consultation
            </a>

            <a
              href={`tel:${site.contact.phone.replace(/[^\d+]/g, "")}`}
              className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] border border-white/30 bg-white/5 px-5 text-[14px] font-semibold text-white backdrop-blur-sm transition hover:bg-white/10"
            >
              Call {site.contact.phone}
            </a>

          </div>

          {/* Bottom Contact Info */}
          <div className="mt-7 flex items-center justify-center gap-4 text-[13px] text-white/55">
            <span>{site.contact.address}</span>

            <span className="h-1 w-1 rounded-full bg-white/40" />

            <span>By appointment</span>
          </div>

        </div>
      </div>
    </section>
  );
}

function Avatar({ src, alt }) {
  return (
    <div className="h-[42px] w-[42px] overflow-hidden rounded-full border border-black/60 bg-[#252b28]">
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover"
      />
    </div>
  );
}