import { cn } from "@/lib/utils";
import { AREA_COLOR_VARS, AREA_ICONS, AREA_LABELS } from "@/lib/areas";
import type { Area } from "@/app/generated/prisma/enums";

export function AreaDot({ area, className }: { area: Area; className?: string }) {
  return (
    <span
      className={cn("inline-block size-2.5 shrink-0 rounded-full", className)}
      style={{ backgroundColor: AREA_COLOR_VARS[area] }}
    />
  );
}

export function AreaBadge({ area, className }: { area: Area; className?: string }) {
  const Icon = AREA_ICONS[area];
  const color = AREA_COLOR_VARS[area];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        className
      )}
      style={{ backgroundColor: `color-mix(in oklch, ${color} 16%, transparent)`, color }}
    >
      <Icon className="size-3.5" />
      {AREA_LABELS[area]}
    </span>
  );
}
