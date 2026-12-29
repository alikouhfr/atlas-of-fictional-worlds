import { Badge } from "@atlas/ui";
import type { SourcesListProps } from "../_types/components";
import { hostOf, kindLabel, kindTone } from "../_lib/sourceDisplay";

export const SourcesList = ({ sources, emptyText = "No sources recorded for this entry." }: SourcesListProps) => {
  if (sources.length === 0) {
    return <p className="font-ui text-[13px] text-muted">{emptyText}</p>;
  }
  return (
    <ol className="space-y-0">
      {sources.map((source, index) => (
        <li key={source.id} className="grid grid-cols-[26px_minmax(0,1fr)] gap-3 border-b border-rule py-3.5 first:border-t first:border-rule">
          <span className="atlas-meta pt-0.5 text-[10px]">{String(index + 1).padStart(2, "0")}</span>
          <div>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <Badge tone={kindTone(source.kind)} className="text-[9px]">
                {kindLabel(source.kind)}
              </Badge>
              {source.url ? (
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="atlas-link font-ui text-[13.5px] font-medium text-ink"
                >
                  {source.title}
                </a>
              ) : (
                <span className="font-ui text-[13.5px] font-medium text-ink">{source.title}</span>
              )}
            </div>
            <p className="mt-1 font-ui text-[11.5px] text-muted">
              {[source.author, source.year, source.publisher].filter(Boolean).join(" · ")}
              {source.url ? ` · ${hostOf(source.url)}` : ""}
            </p>
            {source.note ? <p className="mt-1.5 font-editorial text-[15px] italic leading-snug text-muted">{source.note}</p> : null}
          </div>
        </li>
      ))}
    </ol>
  );
};
