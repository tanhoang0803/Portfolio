import { createClient } from "contentful";
import type { EntrySkeletonType } from "contentful";
import type { Document } from "@contentful/rich-text-types";
import { documentToPlainTextString } from "@contentful/rich-text-plain-text-renderer";
import type { Project } from "@/types";
import { PROJECTS } from "@/constants/projects";

const CONTENT_TYPE = "portfolioTanQHoang";

function getClient() {
  const space = process.env.CONTENTFUL_SPACE_ID;
  const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN;
  if (!space || !accessToken) return null;
  return createClient({ space, accessToken });
}

interface ContentfulProjectFields {
  title: string;
  slug: string;
  description: Document;
  techTags?: string[];
  liveUrl?: string;
  gitHubUrl?: string;
  featured: boolean;
}

type ProjectSkeleton = EntrySkeletonType<ContentfulProjectFields, typeof CONTENT_TYPE>;

// Still published in Contentful, but no longer shown on the site
const RETIRED_SLUGS = new Set([
  "telemedicine-booking-platform",
  "recipe-finder-and-meal-planner",
  "smart-fleet-predictive-iot-engine",
]);

export async function getProjects(): Promise<Project[]> {
  const client = getClient();
  if (!client) return PROJECTS;

  try {
    const entries = await client.getEntries<ProjectSkeleton>({
      content_type: CONTENT_TYPE,
    });

    const fromCms = entries.items
      .filter((item) => !RETIRED_SLUGS.has(item.fields.slug))
      .map((item) => ({
        id: item.sys.id,
        title: item.fields.title,
        description: item.fields.description
          ? documentToPlainTextString(item.fields.description as Document).trim()
          : "",
        techTags: (item.fields.techTags as string[] | undefined) ?? [],
        liveUrl: item.fields.liveUrl ?? "",
        githubUrl: item.fields.gitHubUrl ?? "",
        featured: false,
      }));

    return [...PROJECTS, ...fromCms];
  } catch {
    return PROJECTS;
  }
}
