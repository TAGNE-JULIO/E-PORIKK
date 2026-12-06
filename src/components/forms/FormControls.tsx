"use client";

import {
  cloneElement,
  isValidElement,
  useId,
  useState,
  type InputHTMLAttributes,
  type ReactElement,
  type ReactNode,
  type SelectHTMLAttributes,
} from "react";
import { cn } from "@/lib/cn";

export const fieldClass =
  "w-full border-b-2 border-ink/35 bg-transparent px-1 py-2.5 text-lg text-ink outline-none transition-colors placeholder:text-ink-soft/70 focus:border-gi focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gi/40 appearance-none";

type FieldProps = {
  label: string;
  hint?: string;
  /** Texte entre parenthèses dans le label (ex. téléphone) */
  labelAside?: string;
  children: ReactNode;
  className?: string;
  fullWidth?: boolean;
};

export function Field({ label, hint, labelAside, children, className, fullWidth }: FieldProps) {
  const inputId = useId();
  const control = isValidElement(children)
    ? cloneElement(children as ReactElement<{ id?: string }>, { id: inputId })
    : children;

  return (
    <p className={cn("flex flex-col gap-1.5", fullWidth && "sm:col-span-2", className)}>
      <label htmlFor={inputId} className="font-display text-base font-semibold leading-snug text-ink">
        {label}
        {labelAside ? <span className="ml-1.5 font-body text-sm font-normal text-ink-soft">({labelAside})</span> : null}
      </label>
      {control}
      {hint ? <span className="sr-only">{hint}</span> : null}
    </p>
  );
}

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={fieldClass} {...props} />;
}

export function SelectInput(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={fieldClass} {...props} />;
}

export function PasswordInput({
  label,
  hint,
  showLabel,
  hideLabel,
  labelClassName,
  toggleClassName,
  ...inputProps
}: InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: string;
  showLabel: string;
  hideLabel: string;
  labelClassName?: string;
  toggleClassName?: string;
}) {
  const [visible, setVisible] = useState(false);
  const id = useId();

  return (
    <div className="flex flex-col gap-1.5 sm:col-span-2">
      <div className="flex items-end justify-between gap-2">
        <label htmlFor={id} className={cn("font-display text-base font-semibold leading-snug text-ink", labelClassName)}>
          {label}
        </label>
        <button
          type="button"
          className={cn("link-accent text-sm font-medium", toggleClassName)}
          aria-pressed={visible}
          onClick={() => setVisible((v) => !v)}
        >
          {visible ? hideLabel : showLabel}
        </button>
      </div>
      <input id={id} type={visible ? "text" : "password"} className={fieldClass} {...inputProps} />
      {hint ? <span className="mt-1 block text-sm text-ink-soft">{hint}</span> : null}
    </div>
  );
}

export function PrimaryButton({
  children,
  loading,
  className,
  variant = "orange",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean;
  variant?: "orange" | "gi";
}) {
  const base =
    variant === "gi"
      ? "font-display inline-block bg-gi px-6 py-3.5 text-lg text-ink shadow-[0_9px_0_-2px_rgba(20,27,38,0.45)] transition-transform hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-riso disabled:pointer-events-none disabled:opacity-60 motion-reduce:transition-none"
      : "btn-primary focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-riso motion-reduce:transition-none";

  return (
    <button type="submit" disabled={loading || props.disabled} className={cn(base, className)} {...props}>
      {loading ? "…" : children}
    </button>
  );
}
