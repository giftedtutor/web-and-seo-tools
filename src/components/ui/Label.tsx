import { cn } from "@/lib/utils";

export function Label({
  className,
  htmlFor,
  children,
  required,
}: {
  className?: string;
  htmlFor?: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn(
        "mb-1.5 block text-sm font-medium text-slate-700",
        className
      )}
    >
      {children}
      {required && <span className="ml-0.5 text-indigo-600">*</span>}
    </label>
  );
}
