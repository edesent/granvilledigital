import Image from "next/image";

type GranvilleLogoProps = {
  compact?: boolean;
  surface?: "dark" | "light";
};

export default function GranvilleLogo({ compact = false, surface = "dark" }: GranvilleLogoProps) {
  const source = compact
    ? "/images/branding/granville-mark.png"
    : surface === "dark"
      ? "/images/branding/granville-wordmark-white.png"
      : "/images/branding/granville-wordmark-navy.png";

  return (
    <span
      className={`brand-lockup ${compact ? "brand-lockup-compact" : ""}`}
      aria-label="Granville Digital Network"
      role="img"
    >
      <Image
        className="brand-logo-image"
        src={source}
        alt=""
        width={compact ? 857 : 1529}
        height={compact ? 433 : 257}
        sizes={compact ? "76px" : "(max-width: 680px) 205px, 250px"}
      />
    </span>
  );
}
