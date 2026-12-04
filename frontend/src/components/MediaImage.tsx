import Image, { type ImageProps } from "next/image";
import { resolveMediaPath } from "../lib/mediaPath";

type MediaImageProps = Omit<ImageProps, "src"> & {
  filePath: string;
};

export function MediaImage({ filePath, ...imageProps }: MediaImageProps) {
  const src = resolveMediaPath(filePath);
  if (!src) return null;

  return <Image {...imageProps} src={src} />;
}
