import type { StaticImageData } from "next/image";

type AssetModule = { default: StaticImageData };
type AssetContext = ((key: string) => AssetModule) & { keys: () => string[] };

const caseStudyAssets = (
  require as NodeRequire & {
    context: (
      directory: string,
      useSubdirectories?: boolean,
      regExp?: RegExp,
    ) => AssetContext;
  }
).context("../assets/casestudies", true, /\.(?:avif|gif|jpe?g|png|webp)$/i);

const API_URL = process.env.NEXT_PUBLIC_API_URL;
const caseStudyAssetPrefixes = [
  "frontend/src/assets/casestudies/",
  "src/assets/casestudies/",
];

export function resolveMediaPath(
  filePath: string,
): string | StaticImageData | undefined {
  const normalizedPath = filePath.replace(/\\/g, "/").replace(/^\.\/+/, "");
  const assetPrefix = caseStudyAssetPrefixes.find((prefix) =>
    normalizedPath.startsWith(prefix),
  );

  if (assetPrefix) {
    const assetKey = `./${normalizedPath.slice(assetPrefix.length)}`;

    if (!caseStudyAssets.keys().includes(assetKey)) {
      console.error(`Media asset is not present in the frontend bundle: ${filePath}`);
      return undefined;
    }

    return caseStudyAssets(assetKey).default;
  }

  if (/^https?:\/\//i.test(normalizedPath)) return normalizedPath;
  if (normalizedPath.startsWith("/")) return normalizedPath;
  if (!API_URL) return normalizedPath;

  return `${API_URL.replace(/\/$/, "")}/${normalizedPath}`;
}
