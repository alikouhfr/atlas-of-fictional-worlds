import type { NoticeProps } from "../types/notice";
import { cn } from "../lib/cn";

export const Notice = ({ tone = "success", children, className }: NoticeProps) => (
  <p
    role={tone === "error" ? "alert" : "status"}
    className={cn("atlas-notice", tone === "error" && "is-error", tone === "info" && "is-info", className)}
  >
    <span>{children}</span>
  </p>
);
