import SiteLayout from "@/components/layout/SiteLayout";
import Guides from "@/components/sections/Guides";
import { site } from "@/config/site";
import { getHomeContent } from "@/lib/api/content";

export async function generateMetadata() {
  const { homeCopy } = await getHomeContent();
  const title = `${homeCopy.guides.title.join(" ")} | ${site.shortName}`;
  const description = "Practical, plain-English guides to tax preparation, bookkeeping, and payroll records for individuals and small businesses.";
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: "/guides" },
  };
}

export default async function GuidesPage() {
  const { homeCopy, guides } = await getHomeContent();

  return (
    <SiteLayout>
      <Guides copy={homeCopy.guides} guides={guides} headingAs="h1" />
    </SiteLayout>
  );
}
