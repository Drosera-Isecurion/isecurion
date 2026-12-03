import JsonLd from "./JsonLd";

type Block = Record<string, unknown>;

/** Prints the article's own schema from src/lib/seo/schemas/insights/<slug>.json, exactly as stored */
export default async function InsightJsonLd({ slug }: { slug: string }) {
  let blocks: Block[] = [];
  try {
    const mod = await import(`../../lib/seo/schemas/insights/${slug}.json`);
    const data = mod.default ?? mod;
    blocks = Array.isArray(data) ? data : [data];
  } catch {
    blocks = [];
  }
  return (
    <>
      {blocks.map((data, i) => (
        <JsonLd key={i} id={`schema-insight-${i + 1}`} data={data} />
      ))}
    </>
  );
}
