import type { ComponentProps, PropsWithChildren } from "react";
import type { VariantProps } from "class-variance-authority";
import type { buttonVariants } from "../lib/buttonVariants";

export type ButtonProps = PropsWithChildren<ComponentProps<"button"> & VariantProps<typeof buttonVariants>>;
