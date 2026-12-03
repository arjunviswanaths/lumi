import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "accent" | "line" | "ghost" | "rec";
};

export function Button({ variant = "line", className, type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-md px-3 text-sm font-medium transition-colors disabled:opacity-50",
        variant === "accent" && "bg-accent text-accent-ink",
        variant === "line" && "border border-line bg-raised text-fg",
        variant === "ghost" && "text-muted",
        variant === "rec" && "bg-rec text-fg",
        className,
      )}
      {...props}
    />
  );
}

export function FieldLabel({ children }: { children: ReactNode }) {
  return <span className="mb-1.5 block text-xs font-medium tracking-widest text-muted uppercase">{children}</span>;
}

export const fieldClass =
  "h-11 w-full rounded-md border border-line bg-raised px-3 text-sm text-fg outline-none";

export function ToggleRow({
  label,
  detail,
  checked,
  onChange,
  disabled,
}: {
  label: string;
  detail?: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <label className={cn("flex items-center justify-between gap-3", disabled && "opacity-50")}>
      <span>
        <span className="block text-sm text-fg">{label}</span>
        {detail ? <span className="block text-xs text-muted">{detail}</span> : null}
      </span>
      <input
        type="checkbox"
        className="size-5 accent-accent"
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange(event.target.checked)}
      />
    </label>
  );
}
