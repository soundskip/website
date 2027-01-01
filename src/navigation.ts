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
    pages: [
      { id: "protocol/v0/overview", label: "Overview" },
      { id: "protocol/v0/request-segments", label: "Request segments" },
      { id: "protocol/v0/matching", label: "Matching rules" },
      { id: "protocol/v1/overview", label: "Experimental v1" },
    ],
  },
  {
    name: "Project",
    tab: "Project",
    pages: [
      { id: "privacy", label: "Privacy" },
      { id: "apps", label: "Supported apps" },
      { id: "mission", label: "Our mission" },
    ],
  },
];

export const pages = groups.flatMap((group) => group.pages);
export function url(id: string) {
  return id === "introduction" ? "/" : `/${id}/`;
}
