import type { CollectionEntry } from "astro:content";
import { getCollection } from "astro:content";

import { sectionMeta, type SectionKey } from "../data/navigation";

export type DocEntry = CollectionEntry<"docs">;

export type NavItem = {
  title: string;
  href: string;
  description: string;
};

export type NavGroup = {
  key: SectionKey;
  title: string;
  description: string;
  items: NavItem[];
};

export function slugFromId(id: string) {
  return id.replace(/\.mdx?$/, "");
}

export function hrefForEntry(entry: DocEntry) {
  return `/docs/${slugFromId(entry.id)}/`;
}

export function sortDocs(entries: DocEntry[]) {
  return [...entries].sort((left, right) => {
    if (left.data.section !== right.data.section) {
      return (
        Object.keys(sectionMeta).indexOf(left.data.section) -
        Object.keys(sectionMeta).indexOf(right.data.section)
      );
    }

    if (left.data.order !== right.data.order) {
      return left.data.order - right.data.order;
    }

    return left.data.title.localeCompare(right.data.title);
  });
}

export function buildNavigation(entries: DocEntry[]): NavGroup[] {
  const groups = Object.entries(sectionMeta).map(([key, meta]) => ({
    key: key as SectionKey,
    title: meta.title,
    description: meta.description,
    items: [] as NavItem[],
  }));

  for (const entry of sortDocs(entries)) {
    const group = groups.find((candidate) => candidate.key === entry.data.section);
    if (!group) continue;

    group.items.push({
      title: entry.data.sidebarTitle ?? entry.data.title,
      href: hrefForEntry(entry),
      description: entry.data.description,
    });
  }

  return groups.filter((group) => group.items.length > 0);
}

export async function getPublishedDocs() {
  return sortDocs(await getCollection("docs", ({ data }) => !data.draft));
}

export function getPrevNext(entries: DocEntry[], currentId: string) {
  const index = entries.findIndex((entry) => entry.id === currentId);

  return {
    previous: index > 0 ? entries[index - 1] : undefined,
    next: index >= 0 && index < entries.length - 1 ? entries[index + 1] : undefined,
  };
}
