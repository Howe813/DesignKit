import { Gallery } from "@howeg/designkit/interactions/carousel";
import "@howeg/designkit/styles.css";
export default function Example() {
  return (
    <Gallery
      label="每月成交"
      slides={["一月 · 168 件", "二月 · 204 件", "三月 · 320 件"].map((v) => (
        <div
          key={v}
          style={{
            padding: "var(--dk-space-8)",
            background: "var(--dk-selected)",
            marginBottom: "var(--dk-space-3)",
          }}
        >
          {v}
        </div>
      ))}
    />
  );
}
