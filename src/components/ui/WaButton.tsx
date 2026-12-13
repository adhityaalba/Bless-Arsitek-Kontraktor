import { waLink } from "@/lib/whatsapp";
import { WhatsApp } from "./icons";

type Props = {
  message: string;
  children: React.ReactNode;
  size?: "md" | "sm";
  className?: string;
};

/** CTA WhatsApp. Bila nomor tidak valid, tombol tampil nonaktif alih-alih menuju tautan rusak. */
export function WaButton({ message, children, size = "md", className = "" }: Props) {
  const href = waLink(message);
  const cls = `btn${size === "sm" ? " btn--sm" : ""} ${className}`.trim();
  if (!href) {
    return (
      <span className={cls} aria-disabled="true">
        <WhatsApp className="btn__icon" />
        {children}
      </span>
    );
  }
  return (
    <a className={cls} href={href} target="_blank" rel="noopener noreferrer">
      <WhatsApp className="btn__icon" />
      {children}
    </a>
  );
}
