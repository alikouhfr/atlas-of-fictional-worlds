import type { FieldErrorProps } from "../_types/editor";

export const FieldError = ({ message }: FieldErrorProps) =>
  message ? (
    <p role="alert" className="mt-1 font-ui text-[11.5px] text-signal">
      {message}
    </p>
  ) : null;
