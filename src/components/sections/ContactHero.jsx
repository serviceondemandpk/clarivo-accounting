"use client";
import { usePathname } from "next/navigation";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { site } from "@/config/site";

export default function ContactHero({ headingAs: Heading = "h2", compact = false, id }) {
  const pathname = usePathname();
  const sectionHeight = compact
    ? "min-h-[430px] sm:min-h-[470px]"
    : "min-h-[700px] sm:min-h-[780px]";
  const sectionPadding = compact ? "py-10 sm:py-12" : "py-20 sm:py-24";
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
    <section id={id} className={`relative ${sectionHeight} overflow-hidden bg-[#0b0f0d]`}>
      {/* Background Image */}
      <OptimizedImage
        alt=""
        aria-hidden="true"
        className="object-cover object-center"
        fill
        sizes="100vw"
        src="/images/contact-hero.png"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Additional subtle dark gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/55" />

      {/* Content */}
      <div className={`relative z-10 flex ${sectionHeight} items-center justify-center px-5 ${sectionPadding} sm:px-8`}>
        <div className="mx-auto flex max-w-[850px] flex-col items-center text-center">

          {/* Team / Avatar Row */}
          <div className={`${compact ? "mb-5" : "mb-8"} flex items-center justify-center gap-3`}>

            {/* Avatars */}
            <div className="flex -space-x-2">
              <Avatar
                src="/images/avatar-1.jpg"
                alt="Clarivo advisor"
              />

              <Avatar
                src="/images/avatar-2.jpg"
                alt="Clarivo bookkeeper"
              />

              <Avatar
                src="/images/avatar-3.jpg"
                alt="Clarivo tax specialist"
              />
            </div>

            {!compact && (
              <p className="ml-1 text-[14px] font-medium tracking-[-0.01em] text-white/75 sm:text-[15px]">
                Clarivo Accounting LLC takes new client calls
              </p>
            )}
          </div>

          {/* Heading */}
          <Heading className="page-title max-w-[700px]">
            <span className="block text-white">
              Talk to our team
            </span>

            <span className="block text-white/55">
              this week
            </span>
          </Heading>

          {/* Description */}
          <p className={`${compact ? "mt-5" : "mt-8"} max-w-[650px] text-[16px] leading-[1.55] tracking-[-0.01em] text-white/75 sm:text-[18px]`}>
            Free 30 minute call. Bring last year’s return and we will show you
            what we would change.
          </p>

          {/* Buttons */}
          <div className={`${compact ? "mt-7" : "mt-10"} flex flex-col items-center gap-3 md:flex-row`}>

            <a
              href="/contact-us"
              onClick={handleConsultationClick}
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-[8px] bg-white px-5 text-base font-semibold text-[#151916] transition hover:bg-white/90 sm:text-lg"
            >
              Book a free consultation
            </a>

            <a
              href={`tel:${site.contact.phone.replace(/[^\d+]/g, "")}`}
              className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] border border-white/30 bg-white/5 px-5 text-base font-semibold text-white backdrop-blur-sm transition hover:bg-white/10 sm:text-lg"
            >
              Call {site.contact.phone}
            </a>

          </div>

          {/* Bottom Contact Info */}
          <div className={`${compact ? "mt-5" : "mt-7"} flex flex-col items-center justify-center gap-2 text-center text-[15px] text-white/65 sm:flex-row sm:gap-4`}>
            <span>{site.contact.address}</span>

            <span className="hidden h-1 w-1 rounded-full bg-white/40 sm:block" />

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
        width={42} height={42} loading="lazy" className="h-full w-full object-cover"
      />
    </div>
  );
}
