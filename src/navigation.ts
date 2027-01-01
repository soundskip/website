export const versions = [
  {
    id: "v1",
    status: "Experimental",
    searchWeight: 1.5,
    spec: "https://github.com/soundskip/protocol/blob/main/v1/SPEC.md",
  },
  {
    id: "v0",
    status: "Legacy",
    searchWeight: 0.5,
    spec: "https://github.com/soundskip/protocol/blob/main/SPEC.md",
  },
].map((version) => ({
  ...version,
  pages: [
    { id: `protocol/${version.id}/overview`, label: "Overview" },
    {
      id: `protocol/${version.id}/request-segments`,
      label: "Request segments",
    },
    { id: `protocol/${version.id}/matching`, label: "Matching rules" },
  ],
}));

export const groups = [
  {
    name: "Get started",
    tab: "Guide",
    pages: [
      { id: "introduction", label: "Introduction" },
      { id: "how-it-works", label: "How it works" },
      { id: "compare", label: "Compare approaches" },
    ],
  },
  {
    name: "Protocol",
    tab: "Protocol",
    versions,
    pages: versions.flatMap((version) => version.pages),
  },
  {
    name: "Project",
    tab: "Project",
    pages: [
      { id: "privacy", label: "Privacy" },
      { id: "apps", label: "Supported apps" },
      { id: "mission", label: "Our mission" },
      { id: "brand", label: "Brand" },
    ],
  },
];

export const pages = groups.flatMap((group) => group.pages);
export function versionOf(id: string) {
  return versions.find((version) =>
    version.pages.some((page) => page.id === id),
  );
}

export function searchLabel(page: (typeof pages)[number]) {
  const version = versionOf(page.id);
  return version ? `${version.id} · ${page.label}` : page.label;
}

export function url(id: string) {
  return id === "introduction" ? "/" : `/${id}/`;
}
