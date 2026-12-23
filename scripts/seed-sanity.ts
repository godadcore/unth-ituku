import { createClient } from "@sanity/client";
import {
  adminUnits,
  careSteps,
  departmentHeads,
  departments,
  expandedManagement,
  films,
  gallery,
  hospital,
  leaders,
  news,
  patientRights,
  publishedFacts,
  schools,
  services,
  values,
} from "../src/lib/content";

const token = process.env.SANITY_WRITE_TOKEN;
if (!token) {
  throw new Error("SANITY_WRITE_TOKEN is missing");
}

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "u9ziwy8t",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "unth",
  apiVersion: "2025-02-19",
  token,
  useCdn: false,
});

function key(prefix: string, index: number) {
  return `${prefix}-${index + 1}`;
}

async function seed() {
  const tx = client.transaction();

  tx.createOrReplace({
    _id: "unthSettings",
    _type: "unthSettings",
    ...hospital,
    welcomeFilmId: films.welcome.id,
    welcomeFilmTitle: films.welcome.title,
    storyFilmId: films.story.id,
    storyFilmTitle: films.story.title,
    foundationFilmSrc: films.foundation.src,
    foundationFilmTitle: films.foundation.title,
    publishedFacts: publishedFacts.map((item, index) => ({ _key: key("fact", index), ...item })),
    careSteps: careSteps.map((item, index) => ({ _key: key("step", index), ...item })),
    gallery: gallery.map((item, index) => ({ _key: key("shot", index), ...item })),
    leaders: leaders.map((item, index) => ({ _key: key("leader", index), ...item })),
    expandedManagement: expandedManagement.map((item, index) => ({ _key: key("manager", index), ...item })),
    departmentHeads: departmentHeads.map((item, index) => ({ _key: key("head", index), ...item })),
    adminUnits: adminUnits.map((item, index) => ({ _key: key("unit", index), ...item })),
    values,
    patientRights,
    departments,
  });

  services.forEach((service, index) => {
    tx.createOrReplace({
      _id: `unthService-${service.slug}`,
      _type: "unthService",
      order: index + 1,
      name: service.name,
      slug: { _type: "slug", current: service.slug },
      kicker: service.kicker,
      summary: service.summary,
      image: service.image,
      imageAlt: service.imageAlt,
      facts: service.facts.map((item, factIndex) => ({ _key: key("fact", factIndex), ...item })),
      sections: service.sections.map((section, sectionIndex) => ({
        _key: key("section", sectionIndex),
        title: section.title,
        copy: section.copy,
        items: section.items,
      })),
    });
  });

  news.forEach((item, index) => {
    tx.createOrReplace({
      _id: `unthNews-${index + 1}`,
      _type: "unthNews",
      order: index + 1,
      date: item.date,
      title: item.title,
      copy: item.copy,
      href: item.href,
    });
  });

  schools.forEach((school, index) => {
    tx.createOrReplace({
      _id: `unthSchool-${index + 1}`,
      _type: "unthSchool",
      order: index + 1,
      name: school.name,
      copy: school.copy,
    });
  });

  await tx.commit();
  const counts = await client.fetch(`{
    "settings": count(*[_type == "unthSettings"]),
    "services": count(*[_type == "unthService"]),
    "news": count(*[_type == "unthNews"]),
    "schools": count(*[_type == "unthSchool"])
  }`);
  console.log(JSON.stringify(counts));
}

seed().catch((error) => {
  console.error(error instanceof Error ? error.message : "Seed failed");
  process.exit(1);
});
