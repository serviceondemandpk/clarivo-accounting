import SectionHeading from "@/components/ui/SectionHeading";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { teamRoles } from "@/data/home";

function TeamRoleCard({ role }) {
  return (
    <article className="team-role-card">
      <div className="team-role-card__image"><OptimizedImage alt={role.alt} className="object-cover" fill sizes="(max-width: 768px) 90vw, 30vw" src={role.image} /></div>
      <h3>{role.title}</h3><p>{role.detail}</p>
    </article>
  );
}

function WorkspacePreview() {
  return (
    <section className="portal-section" id="portal">
      <OptimizedImage alt="A calm, modern accounting office" className="portal-section__image" fill sizes="100vw" src="/images/clarivo-office-background.jpg" />
      <div aria-hidden="true" className="portal-section__overlay" />
      <div className="container portal-section__content">
        <SectionHeading eyebrow="A clearer view of your work" title="Tax documents, questions, and next steps—all in one place." dark />
        <div className="portal-mockup">
          <div className="portal-mockup__sidebar"><div className="portal-mockup__brand"><span>c.</span><div><strong>Clarivo</strong><small>Client workspace · Preview</small></div></div><span className="portal-mockup__nav-active">Overview</span><span>Requests</span><span>Documents</span><span>Messages</span></div>
          <div className="portal-mockup__main"><div className="portal-mockup__top"><div><small>YOUR ACCOUNT</small><h3>Good morning</h3></div><span>Example workspace</span></div><div className="portal-mockup__tiles"><div className="portal-mockup__tile"><small>Tax preparation</small><strong>In progress</strong><span className="portal-mockup__progress"><i /></span><small>Document checklist</small></div><div className="portal-mockup__tile"><small>Monthly books</small><strong>Ready to review</strong><small>Latest period · Example</small></div><div className="portal-mockup__tile portal-mockup__tile--wide"><small>DOCUMENT REQUESTS</small><span>Income records <b>Received</b></span><span>Business expenses <b>To review</b></span><span>Questions for your accountant <b>Open</b></span></div></div></div>
        </div>
      </div>
    </section>
  );
}

export default function TeamPortal() {
  return (
    <>
      <section className="team-section section-dark" id="about">
        <div className="container"><SectionHeading eyebrow="Your business. One accounting team." title="Your tax work and books, connected." description="Get support across the parts of your business finances that work best together." dark /><div className="team-role-grid">{teamRoles.map((role) => <TeamRoleCard key={role.title} role={role} />)}</div></div>
      </section>
      <WorkspacePreview />
    </>
  );
}
