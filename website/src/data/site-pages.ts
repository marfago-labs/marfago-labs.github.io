/** Version and freshness markers for static site pages (not blog posts). */
export const sitePageMeta = {
  about: {
    version: "1.5",
    published: new Date("2026-06-08"),
    lastUpdated: new Date("2026-12-02"),
  },
  blog: {
    version: "1.6",
    published: new Date("2026-06-08"),
    lastUpdated: new Date("2026-12-03"),
  },
  projects: {
    version: "1.3",
    published: new Date("2026-06-08"),
    lastUpdated: new Date("2026-08-23"),
  },
  ner: {
    version: "1.2",
    published: new Date("2026-06-08"),
    lastUpdated: new Date("2026-06-23"),
  },
} as const;
