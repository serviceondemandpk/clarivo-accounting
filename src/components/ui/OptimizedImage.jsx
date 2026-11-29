import Image from "next/image";

/** Shared image defaults: responsive sizes are supplied by each image's layout. */
export default function OptimizedImage({ quality = 75, loading = "lazy", priority = false, ...props }) {
  return <Image {...props} quality={quality} loading={priority ? undefined : loading} priority={priority} />;
}
