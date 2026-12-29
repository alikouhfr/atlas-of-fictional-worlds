import type { PropsWithChildren } from "react";

export type NoticeTone = "success" | "error" | "info";

export type NoticeProps = PropsWithChildren<{
  tone?: NoticeTone;
  className?: string;
}>;
