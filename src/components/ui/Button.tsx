"use client";

import type { ButtonHTMLAttributes, ForwardedRef, ElementType, ReactElement } from "react";
import { forwardRef, isValidElement, cloneElement } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "dark";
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
      ...props
    },
    ref
  ) => {
    const base = "btn";
    const variantClass = `btn-${variant}`;
    const sizeClasses = {
      sm: "px-4 py-2 text-xs",
      md: "px-6 py-3 text-sm",
      lg: "px-8 py-4 text-base",
    };
    const disabledClass = loading || disabled ? "opacity-50 pointer-events-none" : "";

    const buttonProps = {
      ref,
      className: `${base} ${variantClass} ${sizeClasses[size]} ${disabledClass} ${className}`,
      disabled: loading || disabled,
      ...props,
    };

    // asChild pattern: render the single child element with button props merged in
    if (asChild && isValidElement(children) && typeof children.type !== "string") {
      const child = children as ReactElement<any>;
      return cloneElement(child, {
        ...buttonProps,
        ...child.props,
        className: `${buttonProps.className} ${child.props.className || ""}`,
      } as any);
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