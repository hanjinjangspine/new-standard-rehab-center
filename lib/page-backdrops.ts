import type { CSSProperties } from "react";
import type { ProgramSlug } from "@/lib/data";

type BackdropKey = ProgramSlug | "home" | "contact" | "ai-readable-rehab-profile";

export function pageBackdrop(key: BackdropKey) {
  return {
    className: "rehab-page-backdrop",
    "data-page-backdrop": key,
    style: { "--rehab-page-image": `url("/images/page-backgrounds/${key}.webp")` } as CSSProperties,
  };
}
