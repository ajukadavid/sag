import Image from "next/image";

type LogoProps = {
  className?: string;
  markClassName?: string;
  showWordmark?: boolean;
  priority?: boolean;
};

export function Logo({
  className = "",
  markClassName = "h-10 w-auto",
  showWordmark = true,
  priority = false,
}: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-gutter-sm ${className}`.trim()}>
      <Image
        src="/images/logo-mark.png"
        alt={showWordmark ? "" : "SunnyAxis Global"}
        width={133}
        height={123}
        priority={priority}
        className={markClassName}
      />
      {showWordmark ? (
        <span className="flex flex-col">
          <span className="font-headline text-title-lg text-light-on-surface leading-none">
            SunnyAxis Global
          </span>
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Lagos • Hangzhou
          </span>
        </span>
      ) : null}
    </span>
  );
}
