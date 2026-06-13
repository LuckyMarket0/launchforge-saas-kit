import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/config";

export function Logo({
  className,
  showText = true,
  href = "/",
}: {
  className?: string;
  showText?: boolean;
  href?: string;
}) {
  return (
    <Link href={href} className={cn("flex items-center gap-2 font-semibold text-white", className)}>
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-violet-700 text-sm font-bold shadow-lg shadow-violet-600/30">
        LF
      </span>
      {showText && <span>{siteConfig.name}</span>}
    </Link>
  );
}
