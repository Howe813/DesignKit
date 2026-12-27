import { useState } from "react";
import { Button } from "@howeg/designkit";
import { DatePicker } from "@howeg/designkit/interactions/calendar";
import "@howeg/designkit/styles.css";
export default function Example() {
  const [mode, set] = useState("单日"),
    [value, show] = useState("");
  const [day, setDay] = useState<Date>(),
    [range, setRange] = useState<{ from: Date | undefined; to?: Date }>(),
    [days, setDays] = useState<Date[]>();
  const props = {
    disabled: { dayOfWeek: [0] },
    defaultMonth: new Date(2026, 11),
  };
  const date = (v?: Date) => v?.toLocaleDateString() ?? "…";
  return (
    <div>
      <div className="dk-tools">
        {["单日", "区间", "多选"].map((m) => (
          <Button
            key={m}
            aria-pressed={mode === m}
            onClick={() => {
              set(m);
              show("");
              setDay(undefined);
              setRange(undefined);
              setDays(undefined);
            }}
          >
            {m}
          </Button>
        ))}
      </div>
      {mode === "单日" ? (
        <DatePicker
          {...props}
          mode="single"
          selected={day}
          onSelect={(v) => {
            setDay(v);
            show(date(v));
          }}
        />
      ) : mode === "区间" ? (
        <DatePicker
          {...props}
          mode="range"
          selected={range}
          excludeDisabled
          onSelect={(v) => {
            setRange(v);
            show(date(v?.from) + " 至 " + date(v?.to));
          }}
        />
      ) : (
        <DatePicker
          {...props}
          mode="multiple"
          selected={days}
          onSelect={(v) => {
            setDays(v);
            show(v?.map(date).join("、") ?? "");
          }}
        />
      )}
      <output>{value}</output>
    </div>
  );
}
