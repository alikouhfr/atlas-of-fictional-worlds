import type { PropsWithChildren } from "react";

export type ConfirmButtonProps = PropsWithChildren<{
  message: string;
  className?: string;
}>;

export type NoticesProps = {
  error?: string;
  saved?: string;
  restored?: boolean;
};
