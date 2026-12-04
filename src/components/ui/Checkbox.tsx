"use client";

import type { InputHTMLAttributes, ForwardedRef } from "react";
import { forwardRef } from "react";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  error?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, error, className = "", id, ...props }, ref) => {
    const checkboxId = id || label.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className={`flex items-start gap-3 ${className}`}>
        <input
          ref={ref}
          type="checkbox"
          id={checkboxId}
          className="mt-1 h-4 w-4 rounded border-muted-grey text-champagne focus:ring-2 focus:ring-champagne focus:ring-offset-2 focus:ring-offset-warm-ivory"
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${checkboxId}-error` : undefined}
          {...props}
        />
        <label htmlFor={checkboxId} className="label cursor-pointer mb-0">
          {label}
        </label>
        {error && (
          <p id={`${checkboxId}-error`} className="error-message mt-1 ml-7" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";