import type { ProductImage } from "../../data/products";
export function Image({
  image,
  eager = false,
  className = "",
}: {
  image: ProductImage;
  eager?: boolean;
  className?: string;
}) {
  return (
    <img
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={eager ? "high" : undefined}
      className={className}
    />
  );
}
