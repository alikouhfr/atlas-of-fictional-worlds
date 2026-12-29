import type { ButtonProps } from "../types/button";
import { buttonVariants } from "../lib/buttonVariants";
import { cn } from "../lib/cn";

export const Button = ({ className, variant, size, type = "button", ...props }: ButtonProps) => (
  <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />
);
