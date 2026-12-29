import { Notice } from "@atlas/ui";
import type { NoticesProps } from "../_types/components";

export const Notices = ({ error, saved, restored }: NoticesProps) => (
  <>
    {error ? (
      <Notice tone="error" className="mb-5">
        {error}
      </Notice>
    ) : null}
    {saved || restored ? (
      <Notice className="mb-5">{restored ? "The entry has been restored from the selected revision." : saved}</Notice>
    ) : null}
  </>
);
