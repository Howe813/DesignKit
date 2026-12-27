import NumberFlow from "@number-flow/react";
import type { HTMLAttributes } from "react";
export type AmountProps = HTMLAttributes<HTMLElement> & {
  value: number;
  locales?: Intl.LocalesArgument;
  format?: Omit<Intl.NumberFormatOptions, "notation"> & {
    notation?: "standard" | "compact";
  };
  prefix?: string;
  suffix?: string;
  animated?: boolean;
  trend?: number | ((previous: number, next: number) => number);
  transformTiming?: EffectTiming;
  spinTiming?: EffectTiming;
  opacityTiming?: EffectTiming;
  onAnimationsStart?: (event: CustomEvent<undefined>) => void;
  onAnimationsFinish?: (event: CustomEvent<undefined>) => void;
};
export function Amount({
  className = "",
  locales = "zh-CN",
  ...props
}: AmountProps) {
  return (
    <NumberFlow
      {...props}
      className={"dk-amount " + className}
      locales={locales}
      respectMotionPreference
    />
  );
}
