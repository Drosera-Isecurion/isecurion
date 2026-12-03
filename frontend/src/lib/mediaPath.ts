
import type { StaticImageData } from "next/image";

type AssetModule = { default: StaticImageData };
type AssetContext = ((key: string) => AssetModule) & {
  keys: () => string[];
};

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

const assetKeys = caseStudyAssets.keys();

export function resolveMediaPath(
  filePath: string,
): string | StaticImageData | undefined {
  if (!filePath) return undefined;

  const normalizedPath = filePath.replace(/\\/g, "/").trim();

  // External image URLs
  if (/^https?:\/\//i.test(normalizedPath)) {
    return normalizedPath;
  }

  // Match images using their filename, including absolute server paths
  const filename = normalizedPath.split("/").pop();

  if (filename) {
    const assetKey = assetKeys.find(
      (key) => key.toLowerCase() === `./${filename}`.toLowerCase(),
    );

    if (assetKey) {
      return caseStudyAssets(assetKey).default;
    }
  }

  // Existing public directory paths
  if (normalizedPath.startsWith("/")) {
    return normalizedPath;
  }

  // Backend media paths
  if (!API_URL) return normalizedPath;

  return `${API_URL.replace(/\/$/, "")}/${normalizedPath}`;
}
