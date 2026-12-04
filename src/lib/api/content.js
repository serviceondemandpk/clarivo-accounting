import "server-only";

import { guidePages, legalPages, mockHomeContent, servicePages } from "@/data/mock";

const apiBaseUrl = process.env.CONTENT_API_URL?.replace(/\/$/, "");

/** Reads content from the configured CMS; local mock content is the development fallback. */
async function getContent(path, fallback) {
  if (!apiBaseUrl) return fallback;

  try {
    const response = await fetch(`${apiBaseUrl}${path}`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 300 },
    });
    if (!response.ok) throw new Error(`Content API returned ${response.status} for ${path}`);
    return await response.json();
  } catch (error) {
    console.error("Content API request failed; serving local mock content.", error);
    return fallback;
  }
}

export function getHomeContent() {
  return getContent("/content/home", mockHomeContent);
}

export function getServicePages() {
  return getContent("/content/services", servicePages);
}

export function getGuidePages() {
  return getContent("/content/guides", guidePages);
}

export async function getServicePage(slug) {
  const pages = await getServicePages();
  return pages.find((service) => service.slug === slug) ?? null;
}

export async function getGuidePage(slug) {
  const pages = await getGuidePages();
  return pages.find((guide) => guide.slug === slug) ?? null;
}

export function getLegalContent(page) {
  const content = legalPages[page] ?? null;
  return content ? getContent(`/content/legal/${page}`, content) : null;
}
