"use client";

import type { ButtonHTMLAttributes, MouseEvent, ReactElement } from "react";
import { forwardRef, isValidElement, cloneElement } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "dark" | "editorial";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = "primary",
      size = "md",
      loading = false,
      className = "",
      disabled,
      asChild = false,
      onClick,
      ...props
    },
    ref
  ) => {
    const isDisabled = Boolean(loading || disabled);
    const base = "btn";
    const variantClass = `btn-${variant}`;
    const sizeClasses = {
      sm: "px-4 py-2 text-xs",
      md: "px-6 py-3 text-sm",
      lg: "px-8 py-4 text-base",
    };
    const disabledClass = isDisabled ? "opacity-55 cursor-not-allowed" : "";

    const buttonProps = {
      ref,
      className: `${base} ${variantClass} ${sizeClasses[size]} ${disabledClass} ${className}`,
      disabled: isDisabled,
      "aria-busy": loading || undefined,
      onClick,
      ...props,
    };

    // asChild pattern: render the single child element with button props merged in.
    // A disabled/loading asChild (usually a Link) stays non-navigable: clicks are
    // swallowed and aria-disabled exposes the state to assistive tech.
    if (asChild && isValidElement(children) && typeof children.type !== "string") {
      const child = children as ReactElement<Record<string, unknown>>;
      const childOnClick = child.props.onClick as
        | ((event: MouseEvent) => void)
        | undefined;
      return cloneElement(child, {
        ...buttonProps,
        ...child.props,
        className: `${buttonProps.className} ${child.props.className || ""}`,
        "aria-disabled": isDisabled || undefined,
        onClick: (event: MouseEvent) => {
          if (isDisabled) {
            event.preventDefault();
            return;
          }
          onClick?.(event as MouseEvent<HTMLButtonElement>);
          childOnClick?.(event);
        },
      });
    }

    return (
      <button {...buttonProps}>
        {loading && (
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
