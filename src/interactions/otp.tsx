import { OTPInput, REGEXP_ONLY_DIGITS, type OTPInputProps } from "input-otp";
export function VerificationCode({
  label,
  maxLength = 6,
  ...props
}: Omit<OTPInputProps, "render" | "children" | "maxLength"> & {
  label: string;
  maxLength?: number;
}) {
  return (
    <OTPInput
      aria-label={label}
      pattern={REGEXP_ONLY_DIGITS}
      inputMode="numeric"
      pasteTransformer={(text) => text.replace(/[\s-]/g, "")}
      containerClassName="dk-codebox"
      {...props}
      maxLength={maxLength}
      render={({ slots }) => (
        <>
          {slots.map((s, i) => (
            <span key={i} aria-hidden data-active={s.isActive}>
              {s.char}
            </span>
          ))}
        </>
      )}
    />
  );
}
