import { useState } from "react";
import { Button } from "@howeg/designkit";
import { useValidation, z } from "@howeg/designkit/interactions/zod";
import "@howeg/designkit/styles.css";
export default function Example() {
  const [email, set] = useState(""),
    [ok, mark] = useState(false);
  const { validate, errors, reset } = useValidation(
    z.object({ email: z.email("请检查邮箱格式") }),
  );
  return (
    <form
      className="dk-tools"
      onSubmit={(e) => {
        e.preventDefault();
        mark(validate({ email }).success);
      }}
    >
      <input
        className="dk-input"
        aria-label="示例邮箱"
        placeholder="示例邮箱"
        aria-invalid={!!errors.email}
        value={email}
        onChange={(e) => {
          set(e.target.value);
          mark(false);
          reset();
        }}
      />
      <Button type="submit">检查</Button>
      <output>{errors.email || (ok ? "格式正确" : "")}</output>
    </form>
  );
}
