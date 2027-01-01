import { getCollection, render } from "astro:content";
import { pages, url, versionOf } from "../navigation";

export async function GET() {
  const docs = await getCollection("docs");
  const entries = await Promise.all(
    pages.map(async ({ id, label }) => {
      const doc = docs.find((doc) => doc.id === id)!;
      const { headings } = await render(doc);
      const version = versionOf(id);
      const title = version ? `${version.id} · ${label}` : label;
      const [intro, ...sections] = (doc.body ?? "")
        .replace(/^import .*;$/gm, "")
        .replace(/^<[A-Z].*\/>$/gm, "")
        .split(/^## .+$/m);
      return [
        {
          title,
          group: "",
          href: url(id),
          text: [doc.data.title, doc.data.description, intro].join(" "),
        },
        ...headings
          .filter((h) => h.depth === 2)
          .map((heading, i) => ({
            title: heading.text,
            group: title,
            href: url(id) + "#" + heading.slug,
            text: sections[i],
          })),
      ];
    }),
  );
  return Response.json(entries.flat());
}
