import { Award, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

export type BadgeType = "superhost" | "popular" | "verified";

interface PropertyBadgeProps {
  type: BadgeType;
  className?: string;
}

export function PropertyBadge({ type, className }: PropertyBadgeProps) {
  const badgeConfig = {
    superhost: {
      icon: Award,
      label: "Superhost",
      color: "text-[#222222]"
    },
    popular: {
      icon: TrendingUp,
      label: "Popular",
      color: "text-[#FF385C]"
    },
    verified: {
      icon: Award,
      label: "Verified",
      color: "text-[#222222]"
    }
  };

  const config = badgeConfig[type];
  const Icon = config.icon;

  return (
    <div className={cn(
      "inline-flex items-center gap-1.5 px-2.5 py-1",
      "bg-[#F7F6F4] rounded-full",
      "border border-[#222222]/10",
      className
    )}>
      <Icon className={cn("w-3.5 h-3.5", config.color)} />
      <span className="text-xs font-medium text-[#222222]">
        {config.label}
      </span>
    </div>
  );
}
