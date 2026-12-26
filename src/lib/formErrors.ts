import type { ZodError } from "zod";
export function formErrors(error: ZodError): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0]);
    if (!errors[key]) errors[key] = issue.message;
  }
  return errors;
}
export function focusFirstError(
  errors: Record<string, string>,
  prefix: string,
) {
  requestAnimationFrame(() =>
    document.getElementById(`${prefix}-${Object.keys(errors)[0]}`)?.focus(),
  );
}
