import * as React from "react";

const styles = `.rfx-slots{font:14px/1.5 var(--dk-font,system-ui);color:var(--dk-text,#172134);width:100%;max-width:620px;min-width:0;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:14px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;--ink:var(--dk-action,#2555b2);--paper:var(--dk-surface,#fff);--wash:var(--dk-subtle,#eef2f7)}
.rfx-slots *{box-sizing:border-box}
.rfx-slots button,.rfx-slots input,.rfx-slots select{font:inherit;color:inherit;min-height:var(--dk-control,44px);min-width:0;max-width:100%;border:1px solid var(--dk-outline,#768195);border-radius:var(--dk-radius-sm,7px);background:var(--paper);padding:6px 12px}
.rfx-slots button{cursor:pointer;min-width:44px}
.rfx-slots button:enabled:hover:not(.primary):not([aria-pressed=true]){background:var(--dk-hover,#dae6ff)}
.rfx-slots button:disabled{opacity:.55;cursor:not-allowed}
.rfx-slots button[aria-pressed=true],.rfx-slots button.primary{color:var(--dk-on-action,#fff);background:var(--ink)}
.rfx-slots :focus-visible{outline:3px solid var(--dk-focus,#2674ee);outline-offset:2px}
.rfx-slots .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.rfx-slots small{font-size:13px;color:var(--dk-text-secondary,#505c73)}

@media(prefers-reduced-motion:reduce){.rfx-slots *,.rfx-slots *::before,.rfx-slots *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}`;
export function SlotPicker({
  times = ["09:00", "10:00", "11:30", "14:30", "16:00"],
  blocked = ["11:30"],
  onBooking,
}: {
  times?: readonly string[];
  blocked?: readonly string[];
  onBooking?: (slot: string | null) => void;
} = {}) {
  const [date, set] = React.useState("2027-01-05"),
    [slot, pick] = React.useState(""),
    [booked, book] = React.useState("");
  return (
    <section className="rfx-slots">
      <style>{styles}</style>
      <label>
        演示日期　
        <input
          type="date"
          disabled={!!booked}
          value={date}
          onChange={(e) => {
            set(e.target.value);
            pick("");
          }}
        />
      </label>
      <div className="row">
        {times.map((t) => (
          <button
            type="button"
            key={t}
            disabled={!!booked || blocked.includes(t) || !date}
            aria-pressed={slot === t}
            onClick={() => pick(t)}
          >
            {t}
            {blocked.includes(t) ? " 已满" : ""}
          </button>
        ))}
      </div>
      <output>
        {booked
          ? "已预约 " + booked
          : slot
            ? "待确认 " + date + " " + slot
            : "请选择可用时段"}{" "}
        · 仅本地
      </output>
      <div className="row">
        <button
          type="button"
          className="primary"
          disabled={!slot || !!booked}
          onClick={() => {
            const v = date + " " + slot;
            book(v);
            onBooking?.(v);
          }}
        >
          确认预约
        </button>
        <button
          type="button"
          disabled={!slot}
          onClick={() => {
            if (booked) onBooking?.(null);
            book("");
            pick("");
          }}
        >
          {booked ? "取消预约" : "清除选择"}
        </button>
      </div>
    </section>
  );
}
