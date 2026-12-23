import { cacheLife, cacheTag } from "next/cache";
import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "@/sanity/env";
import { fallbackContent, type Service, type SiteContent } from "@/lib/content";

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
});

const query = `{
  "settings": *[_type == "unthSettings" && _id == "unthSettings"][0],
  "services": *[_type == "unthService"] | order(order asc) {
    "slug": slug.current,
    name, kicker, summary, image, imageAlt, facts, sections
  },
  "news": *[_type == "unthNews"] | order(order asc) { date, title, copy, href },
  "schools": *[_type == "unthSchool"] | order(order asc) { name, copy }
}`;

type SettingsDoc = {
  name?: string;
  shortName?: string;
  place?: string;
  motto?: string;
  phoneDisplay?: string;
  phoneHref?: string;
  email?: string;
  altEmail?: string;
  address?: string;
  road?: string;
  welcomeFilmId?: string;
  welcomeFilmTitle?: string;
  storyFilmId?: string;
  storyFilmTitle?: string;
  foundationFilmSrc?: string;
  foundationFilmTitle?: string;
  publishedFacts?: SiteContent["publishedFacts"];
  careSteps?: SiteContent["careSteps"];
  gallery?: SiteContent["gallery"];
  leaders?: SiteContent["leaders"];
  expandedManagement?: SiteContent["expandedManagement"];
  departmentHeads?: SiteContent["departmentHeads"];
  adminUnits?: SiteContent["adminUnits"];
  values?: string[];
  patientRights?: string[];
  departments?: string[];
};

function listOr<T>(value: T[] | undefined, fallback: T[]) {
  return value && value.length > 0 ? value : fallback;
}

function mapService(item: Partial<Service> & { slug?: string }): Service | null {
  if (!item.slug || !item.name) return null;
  return {
    slug: item.slug,
    name: item.name,
    kicker: item.kicker || "",
    summary: item.summary || "",
    facts: item.facts || [],
    sections: item.sections || [],
    image: item.image || "/photos/clinicians.jpg",
    imageAlt: item.imageAlt || item.name,
  };
}

export async function getSiteContent(): Promise<SiteContent> {
  "use cache";
  cacheLife("hours");
  cacheTag("unth");

  try {
    const data = await client.fetch<{
      settings: SettingsDoc | null;
      services: Array<Partial<Service> & { slug?: string }>;
      news: SiteContent["news"];
      schools: SiteContent["schools"];
    }>(query);

    const settings = data.settings;
    if (!settings) return fallbackContent;

    const services = (data.services || []).map(mapService).filter((item): item is Service => Boolean(item));

    return {
      hospital: {
        name: settings.name || fallbackContent.hospital.name,
        shortName: settings.shortName || fallbackContent.hospital.shortName,
        place: settings.place || fallbackContent.hospital.place,
        motto: settings.motto || fallbackContent.hospital.motto,
        phoneDisplay: settings.phoneDisplay || fallbackContent.hospital.phoneDisplay,
        phoneHref: settings.phoneHref || fallbackContent.hospital.phoneHref,
        email: settings.email || fallbackContent.hospital.email,
        altEmail: settings.altEmail || fallbackContent.hospital.altEmail,
        address: settings.address || fallbackContent.hospital.address,
        road: settings.road || fallbackContent.hospital.road,
      },
      films: {
        welcome: {
          id: settings.welcomeFilmId || fallbackContent.films.welcome.id,
          title: settings.welcomeFilmTitle || fallbackContent.films.welcome.title,
        },
        story: {
          id: settings.storyFilmId || fallbackContent.films.story.id,
          title: settings.storyFilmTitle || fallbackContent.films.story.title,
        },
        foundation: {
          src: settings.foundationFilmSrc || fallbackContent.films.foundation.src,
          title: settings.foundationFilmTitle || fallbackContent.films.foundation.title,
        },
      },
      gallery: listOr(settings.gallery, fallbackContent.gallery),
      leaders: listOr(settings.leaders, fallbackContent.leaders),
      expandedManagement: listOr(settings.expandedManagement, fallbackContent.expandedManagement),
      departmentHeads: listOr(settings.departmentHeads, fallbackContent.departmentHeads),
      adminUnits: listOr(settings.adminUnits, fallbackContent.adminUnits),
      publishedFacts: listOr(settings.publishedFacts, fallbackContent.publishedFacts),
      careSteps: listOr(settings.careSteps, fallbackContent.careSteps),
      services: services.length > 0 ? services : fallbackContent.services,
      schools: listOr(data.schools, fallbackContent.schools),
      news: listOr(data.news, fallbackContent.news),
      values: listOr(settings.values, fallbackContent.values),
      patientRights: listOr(settings.patientRights, fallbackContent.patientRights),
      departments: listOr(settings.departments, fallbackContent.departments),
    };
  } catch {
    return fallbackContent;
  }
}
