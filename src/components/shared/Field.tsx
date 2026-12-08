import { useId } from "react";
import { cn } from "@/lib/utils";

type Common = {
  label: string;
  error?: string;
  icon?: React.ElementType;
  hint?: string;
};

type InputProps = Common & React.InputHTMLAttributes<HTMLInputElement> & { multiline?: false };
type AreaProps = Common & React.TextareaHTMLAttributes<HTMLTextAreaElement> & { multiline: true };

const control =
  "w-full rounded-lg border bg-white/[0.03] text-[0.95rem] text-[#F4F1EA] placeholder:text-white/30 transition focus:bg-white/[0.05] focus:outline-none";

/** Labelled input / textarea with icon, red focus ring and inline error. */
export default function Field(props: InputProps | AreaProps) {
  const id = useId();
  const { label, error, icon: Icon, hint, className, multiline, ...rest } = props;
  const border = error
    ? "border-[var(--blood)] focus:border-[var(--blood)]"
    : "border-white/15 focus:border-[var(--blood)] focus:shadow-[0_0_0_3px_rgba(215,20,31,0.18)]";
  const describedBy = error ? `${id}-err` : hint ? `${id}-hint` : undefined;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-[0.66rem] font-medium uppercase tracking-[0.22em] text-[#F4F1EA]/70">
        {label}
      </label>
      <div className="relative">
        {Icon && !multiline && (
          <Icon aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-white/40" strokeWidth={1.6} />
        )}
        {multiline ? (
          <textarea
            id={id}
            aria-invalid={!!error}
            aria-describedby={describedBy}
            {...(rest as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
            className={cn(control, border, "min-h-28 resize-y px-3.5 py-3")}
          />
        ) : (
          <input
            id={id}
            aria-invalid={!!error}
            aria-describedby={describedBy}
            {...(rest as React.InputHTMLAttributes<HTMLInputElement>)}
            className={cn(control, border, "h-12", Icon ? "pl-10 pr-3.5" : "px-3.5")}
          />
        )}
      </div>
      {error ? (
        <p id={`${id}-err`} className="text-xs text-[#ff5a63]">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-xs text-white/40">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
