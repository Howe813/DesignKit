import { z } from "zod";
import { useState } from "react";
export function useValidation<T extends z.ZodType>(schema: T) {
  const [errors, set] = useState<Record<string, string>>({});
  function validate(value: unknown) {
    const result = schema.safeParse(value),
      next: Record<string, string> = Object.create(null);
    if (!result.success)
      for (const issue of result.error.issues)
        next[issue.path.join(".") || "_form"] ??= issue.message;
    set(next);
    return result;
  }
  return { errors, validate, reset: () => set({}) };
}
export { z };
