import { cn } from "@atlas/ui";
import { toParagraphs } from "@atlas/domain";
import type { ProseProps } from "../_types/components";

export const Prose = ({ body, lede = false, className }: ProseProps) => (
  <div className={cn("atlas-prose", className)}>
    {toParagraphs(body).map((paragraph, index) => (
      <p key={index} className={lede && index === 0 ? "atlas-lede" : undefined}>
        {paragraph}
      </p>
    ))}
  </div>
);
