import Image from "next/image";
import { cn, shouldBypassImageOptimization } from "@/lib/utils";

interface MediaFrameProps {
  src: string;
  alt: string;
  aspectClassName?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export function MediaFrame({
  src,
  alt,
  aspectClassName = "aspect-[16/10]",
  className,
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
}: MediaFrameProps) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden bg-media",
        aspectClassName,
        className
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        loading={priority ? "eager" : undefined}
        unoptimized={shouldBypassImageOptimization(src)}
        sizes={sizes}
        className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />
    </div>
  );
}
