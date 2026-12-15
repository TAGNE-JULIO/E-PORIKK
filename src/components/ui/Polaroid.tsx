import Image from "next/image";

type PolaroidProps = {
  image?: string;
  label: string;
  rotate: number;
  speed?: number;
  alt?: string;
};

export function Polaroid({ image, label, rotate, speed = 20, alt = label }: PolaroidProps) {
  const initials = label
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <li className="parallaxe" style={{ ["--vitesse" as string]: String(speed) }}>
      <figure className="flex flex-col items-center text-center">
        <div className="snap straighten w-full max-w-[7.5rem] p-1.5" style={{ rotate: `${rotate}deg` }}>
          <div className="relative aspect-square overflow-hidden bg-ink/10 flex items-center justify-center">
            {image ? (
              <Image
                src={image}
                alt={alt}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 30vw, (max-width: 1024px) 22vw, 120px"
              />
            ) : (
              <span className="font-display text-lg font-bold text-gi-deep dark:text-gi select-none">
                {initials || "EP"}
              </span>
            )}
          </div>
        </div>
        <figcaption className="mt-2.5 text-sm leading-tight font-bold text-balance text-ink">{label}</figcaption>
      </figure>
    </li>
  );
}
