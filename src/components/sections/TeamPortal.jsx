import SectionHeading from "@/components/ui/SectionHeading";
import OptimizedImage from "@/components/ui/OptimizedImage";

function TeamRoleCard({ role }) {
  return (
    <article className="team-role-card">
      <div className="team-role-card__image"><OptimizedImage alt={role.alt} className="object-cover" fill sizes="(max-width: 768px) 90vw, 30vw" src={role.image} /></div>
      <h3>{role.title}</h3><p>{role.detail}</p>
    </article>
  );
}

function WorkspacePreview({ demo }) {
  return (
    <section className="portal-section" id="portal">
      <div className="container portal-section__content">
        <SectionHeading eyebrow={demo.eyebrow} title={demo.title} dark />
        <div className="portal-preview-panel">
          <OptimizedImage alt="A warm, modern accounting office" className="portal-section__image portal-preview-panel__background" fill sizes="(max-width: 768px) calc(100vw - 80px), 90vw" src="/images/clarivo-office-background.jpg" />
          <div aria-hidden="true" className="portal-preview-panel__shade" />
          <div className="portal-dashboard-surface">
            <OptimizedImage alt="Clarivo Accounting client dashboard with tax returns, document requests, deadlines, and account tools" className="portal-dashboard-image" fill sizes="(max-width: 768px) 80vw, 75vw" src="/images/clarivo-dashboard-preview.png" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function TeamPortal({ copy, demo, teamRoles }) {
  return (
    <>
      <section className="team-section section-dark" id="about">
        <div className="container"><SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} dark /><div className="team-role-grid">{teamRoles.map((role) => <TeamRoleCard key={role.title} role={role} />)}</div></div>
      </section>
      <WorkspacePreview demo={demo} />
    </>
  );
}
