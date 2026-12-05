import { cn } from "@/lib/utils";

type BaseProps = {
  label: string;
  name: string;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
};

export function TextField({
  label,
  name,
  hint,
  error,
  required,
  className,
  type = "text",
  defaultValue,
  placeholder,
  maxLength,
}: BaseProps & {
  type?: string;
  defaultValue?: string | number;
  placeholder?: string;
  maxLength?: number;
}) {
  return (
    <div className={cn("min-w-0", className)}>
      <label htmlFor={`field-${name}`} className="label mb-1.5 block">
        {label}
        {required ? <span className="ml-1 text-oxblood">*</span> : null}
      </label>
      <input
        id={`field-${name}`}
        name={name}
        type={type}
        required={required}
        defaultValue={defaultValue}
        placeholder={placeholder}
        maxLength={maxLength}
        className="field-boxed"
        aria-invalid={Boolean(error)}
      />
      {hint && !error ? (
        <p className="mt-1.5 font-body text-xs leading-snug text-cocoa">{hint}</p>
      ) : null}
      {error ? (
        <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-oxblood">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function TextAreaField({
  label,
  name,
  hint,
  error,
  required,
  className,
  defaultValue,
  placeholder,
  rows = 5,
  maxLength,
}: BaseProps & {
  defaultValue?: string;
  placeholder?: string;
  rows?: number;
  maxLength?: number;
}) {
  return (
    <div className={cn("min-w-0", className)}>
      <label htmlFor={`field-${name}`} className="label mb-1.5 block">
        {label}
        {required ? <span className="ml-1 text-oxblood">*</span> : null}
      </label>
      <textarea
        id={`field-${name}`}
        name={name}
        rows={rows}
        required={required}
        defaultValue={defaultValue}
        placeholder={placeholder}
        maxLength={maxLength}
        className="field-boxed resize-y"
        aria-invalid={Boolean(error)}
      />
      {hint && !error ? (
        <p className="mt-1.5 font-body text-xs leading-snug text-cocoa">{hint}</p>
      ) : null}
      {error ? (
        <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-oxblood">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function SelectField({
  label,
  name,
  options,
  defaultValue,
  hint,
  error,
  required,
  className,
}: BaseProps & {
  options: string[];
  defaultValue?: string;
}) {
  return (
    <div className={cn("min-w-0", className)}>
      <label htmlFor={`field-${name}`} className="label mb-1.5 block">
        {label}
        {required ? <span className="ml-1 text-oxblood">*</span> : null}
      </label>
      <select
        id={`field-${name}`}
        name={name}
        defaultValue={defaultValue}
        required={required}
        className="field-boxed"
        aria-invalid={Boolean(error)}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {hint && !error ? (
        <p className="mt-1.5 font-body text-xs leading-snug text-cocoa">{hint}</p>
      ) : null}
      {error ? (
        <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-oxblood">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function CheckboxField({
  label,
  name,
  description,
  defaultChecked,
}: {
  label: string;
  name: string;
  description?: string;
  defaultChecked?: boolean;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 border border-ink/20 bg-paper-light p-3">
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        className="mt-0.5 size-4 accent-[#7b2d2a]"
      />
      <span>
        <span className="block font-mono text-[10px] uppercase tracking-[0.12em]">
          {label}
        </span>
        {description ? (
          <span className="mt-0.5 block font-body text-xs leading-snug text-cocoa">
            {description}
          </span>
        ) : null}
      </span>
    </label>
  );
}
