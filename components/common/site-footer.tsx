import * as React from "react";

import { SnowEdge } from "@/components/common/christmas";
import { SummonSanta } from "@/components/common/santa-flyby";
import { cn } from "@/lib/utils";

export function SiteFooter({ className }: React.HTMLAttributes<HTMLElement>) {
  const year = new Date().getFullYear();

  return (
    <footer className={cn("xmas-night xmas-footer print:hidden", className)}>
      <SnowEdge />
      <div className="page-shell flex flex-wrap justify-between gap-2 border-t border-border py-8 text-sm text-muted-foreground">
        <span>© {year} Houy Sengleang</span>
        <span className="xmas-hide">Phnom Penh, Cambodia</span>
        <span className="xmas-only">
          Merry Christmas from Phnom Penh · <SummonSanta />
        </span>
      </div>
    </footer>
  );
}
