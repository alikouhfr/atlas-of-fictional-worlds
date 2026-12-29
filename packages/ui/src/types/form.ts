import type { ComponentProps, PropsWithChildren } from "react";

export type InputProps = ComponentProps<"input">;

export type TextareaProps = PropsWithChildren<ComponentProps<"textarea">>;

export type SelectProps = PropsWithChildren<Omit<ComponentProps<"select">, "children">>;

export type LabelProps = PropsWithChildren<ComponentProps<"label">>;

export type CheckboxProps = ComponentProps<"input">;
