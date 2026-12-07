import FlowerArt from "../flowers/FlowerArt";
import type { FlowerType } from "../../types";

interface Props {
  image?: string;
  alt: string;
  flower: FlowerType;
  color: string;
}

export default function ProductImage({ image, alt, flower, color }: Props) {
  if (image)
    return (
      <img
        src={image}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover"
      />
    );
  return (
    <FlowerArt
      type={flower}
      color={color}
      className="mt-auto block h-auto w-[82%]"
    />
  );
}
