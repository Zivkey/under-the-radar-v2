import Image from "next/image";

/**
 * Rendered chrome UTR on black, cropped so the letters stand on the footer line.
 * The black backdrop is blended away against the dark footer (lighten), so no
 * edge shows.
 */
export function ChromeMark() {
  return (
    <div className="mix-blend-lighten">
      <Image
        src="/images/utr-chrome-glossy.webp"
        alt=""
        width={1725}
        height={718}
        sizes="(min-width: 768px) 55vw, 95vw"
        className="block h-auto w-full"
      />
    </div>
  );
}
