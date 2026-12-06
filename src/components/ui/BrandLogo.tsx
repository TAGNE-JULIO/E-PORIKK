import Image from "next/image";
import { BRAND_LOGO_INTRINSIC, BRAND_LOGO_SRC } from "@/lib/brand";
import { cn } from "@/lib/cn";

type BrandLogoProps = {
  variant?: "header" | "footer";
  className?: string;
  priority?: boolean;
};

export function BrandLogo({ variant = "header", className, priority }: BrandLogoProps) {
  const isHeader = variant === "header";
  const { width, height } = BRAND_LOGO_INTRINSIC;

  return (
    <Image
      src={BRAND_LOGO_SRC}
      alt=""
      width={width}
      height={height}
      quality={100}
      unoptimized
      priority={priority ?? isHeader}
      className={cn(
        "w-auto object-contain object-left [image-rendering:-webkit-optimize-contrast]",
        isHeader
          ? "h-[5rem] max-w-[min(94vw,24rem)] sm:h-[110px] md:h-[130px] lg:h-[150px] lg:max-w-[min(48vw,34rem)] xl:max-w-[38rem]"
          : "h-[4.5rem] w-full max-w-[min(100%,28rem)] sm:h-20 md:h-24 lg:h-[130px]",
        className,
      )}
      sizes={
        isHeader
          ? "(max-width: 640px) 320px, (max-width: 1024px) 480px, 760px"
          : "(max-width: 640px) 360px, 520px"
      }
    />
  );
}
