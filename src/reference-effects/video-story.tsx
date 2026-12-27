import * as React from "react";
export type StoryTrack = { src: string; posters?: readonly string[] };
export type VideoStoryProps = {
  wide?: StoryTrack;
  portrait?: StoryTrack;
  chapters?: readonly string[];
  onChapter?: (index: number) => void;
  label?: string;
};
const sample = (name: string) => ({
  src: "media/" + name + ".mp4",
  posters: [0, 1, 2].map((i) => "media/" + name + i + ".jpg"),
});
const example = sample("wide"),
  phone = sample("portrait");
const labels = ["初始", "食甚", "复明"];
const css = `
.rfx-video-story{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--dk-space-3,12px);max-width:760px;margin:auto;color:var(--dk-text,#14192b);font:var(--dk-size-16,1rem)/1.5 var(--dk-font,system-ui);overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.rfx-video-story .vs-controls,.rfx-video-story .vs-info{display:flex;align-items:center;flex-wrap:wrap;gap:var(--dk-space-2,8px)}
.rfx-video-story .vs-info{justify-content:space-between;font-size:var(--dk-size-14,.875rem);color:var(--dk-text-secondary,#505c73)}
.rfx-video-story button{border:1px solid var(--dk-outline,#78839a);background:var(--dk-surface,white);color:inherit;min-height:var(--dk-control,44px);min-width:44px;max-width:100%;font:inherit;cursor:pointer;padding:4px 16px;border-radius:var(--dk-radius-sm,6px)}
.rfx-video-story button[aria-pressed=true]{background:var(--dk-action,#354dd7);color:var(--dk-on-action,white)}
.rfx-video-story button:hover{background:var(--dk-hover,#2639b3);color:var(--dk-on-action,white)}
.rfx-video-story button:active{background:var(--dk-pressed,#1f3089)}
.rfx-video-story :focus-visible{outline:3px solid var(--dk-focus,#354dd7);outline-offset:3px}
.rfx-video-story .vs-box{overflow:auto;aspect-ratio:16/9;width:100%;max-height:62vh;border-radius:var(--dk-radius,10px);background:#091126;scrollbar-width:thin;scrollbar-color:#9eabc8 #091126;overflow-anchor:none;scroll-behavior:auto}
.rfx-video-story[data-track=portrait] .vs-box{aspect-ratio:9/16}
.rfx-video-story .vs-frame{position:sticky;top:0;height:100%;display:grid;place-items:center;color:white}
.rfx-video-story .vs-frame>*{grid-area:1/1}
.rfx-video-story .vs-frame img,.rfx-video-story .vs-frame video{position:absolute;width:100%;height:100%;object-fit:contain;pointer-events:none}
.rfx-video-story .vs-frame span{position:relative;background:#091126;padding:4px 8px}
.rfx-video-story progress{width:100%;height:10px;accent-color:var(--dk-action,#354dd7)}
`;
function Film({
  src,
  progress,
  failed,
}: {
  src: string;
  progress: number;
  failed: () => void;
}) {
  const ref = React.useRef<HTMLVideoElement>(null);
  const target = React.useRef(progress);
  const [ready, setReady] = React.useState(false);
  const seek = React.useCallback(() => {
    const v = ref.current;
    if (!v || v.seeking || v.readyState < 1) return;
    if (!Number.isFinite(v.duration) || v.duration <= 0) {
      failed();
      return;
    }
    const t = Math.min(
      target.current * v.duration,
      Math.max(0, v.duration - 0.001),
    );
    try {
      if (Math.abs(v.currentTime - t) > 0.0005) v.currentTime = t;
    } catch {
      failed();
    }
  }, [failed]);
  React.useLayoutEffect(() => {
    target.current = progress;
    seek();
  }, [progress, seek]);
  React.useLayoutEffect(() => {
    const v = ref.current!;
    v.src = src;
    const timeout = setTimeout(() => {
      if (v.readyState < 2) failed();
    }, 12000);
    return () => {
      clearTimeout(timeout);
      v.pause();
      v.removeAttribute("src");
      v.load();
    };
  }, [src, failed]);
  return (
    <>
      <video
        muted
        playsInline
        preload="auto"
        ref={ref}
        onError={failed}
        onLoadedMetadata={seek}
        onLoadedData={() => {
          setReady(true);
          seek();
        }}
        onSeeked={seek}
        aria-hidden="true"
      />
      {!ready && <span>正在载入视频…</span>}
    </>
  );
}
export function VideoStory({
  wide = example,
  portrait = wide === example ? phone : undefined,
  chapters = labels,
  onChapter,
  label = "日食示意",
}: VideoStoryProps = {}) {
  const list = chapters.length >= 2 ? chapters : labels;
  const root = React.useRef<HTMLElement>(null),
    box = React.useRef<HTMLDivElement>(null);
  const [small, setSmall] = React.useState<boolean>(),
    [reduce, setReduce] = React.useState(true);
  const [p, setP] = React.useState(0),
    [broken, setBroken] = React.useState(""),
    [badImage, setBadImage] = React.useState("");
  const mobile = small && !!portrait,
    track = mobile ? portrait : wide;
  const i = Math.round(p * (list.length - 1)),
    last = React.useRef(0);
  const position = p * (list.length - 1),
    start = Math.floor(position);
  const image = track.posters?.[i],
    error = !track.src || broken === track.src;
  const caption =
    reduce || error || Math.abs(position - i) < 0.002
      ? list[i]
      : list[start] + " → " + list[start + 1];

  const fail = React.useCallback(() => setBroken(track.src), [track.src]);
  React.useLayoutEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    function update() {
      setReduce(mq.matches);
    }
    update();
    mq.addEventListener("change", update);
    const obs = new ResizeObserver(([entry]) =>
      setSmall(entry.contentRect.width <= 600),
    );
    obs.observe(root.current!);
    return () => {
      obs.disconnect();
      mq.removeEventListener("change", update);
    };
  }, []);
  React.useEffect(() => {
    if (i !== last.current) {
      last.current = i;
      onChapter?.(i);
    }
  }, [i, onChapter]);
  function jump(index: number) {
    const b = box.current!;
    b.scrollTop =
      (b.scrollHeight - b.clientHeight) *
      Math.max(0, Math.min(1, index / (list.length - 1)));
  }
  return (
    <section
      ref={root}
      className="rfx-video-story"
      aria-label={label}
      data-track={mobile ? "portrait" : "wide"}
    >
      <style>{css}</style>
      <div className="vs-controls">
        {list.map((s, k) => (
          <button
            key={k}
            type="button"
            aria-pressed={i === k}
            onClick={() => jump(k)}
          >
            {s}
          </button>
        ))}
      </div>
      <div
        className="vs-box"
        ref={box}
        tabIndex={0}
        role="region"
        aria-label={label + "，滚动浏览，左右键切章，Home 和 End 到首尾"}
        onKeyDown={(e) => {
          if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
          const dest = (
            {
              Home: 0,
              End: list.length - 1,
              ArrowLeft: i - 1,
              ArrowRight: i + 1,
            } as Record<string, number>
          )[e.key];
          if (typeof dest === "number") {
            e.preventDefault();
            jump(dest);
          }
        }}
        onScroll={(e) => {
          const b = e.currentTarget;
          setP(
            Math.min(
              1,
              Math.max(
                0,
                b.scrollTop / Math.max(1, b.scrollHeight - b.clientHeight),
              ),
            ),
          );
        }}
      >
        <div className="vs-frame">
          {small !== undefined &&
            (!reduce && !error ? (
              <Film
                key={track.src}
                src={track.src}
                progress={p}
                failed={fail}
              />
            ) : image && image !== badImage ? (
              <img
                alt={list[i]}
                src={image}
                onError={() => setBadImage(image)}
              />
            ) : (
              <span>{list[i]}</span>
            ))}
        </div>
        <div style={{ height: Math.max(1200, 600 * (list.length - 1)) }} />
      </div>
      <progress value={p} max={1} aria-label="滚动进度" />
      <div className="vs-info">
        <span>
          {mobile ? "竖轨" : "横轨"} · {caption} · {Math.round(p * 100)}%
        </span>
        <span role="status">
          {reduce
            ? "减动 · 静态分镜"
            : error
              ? "视频不可用 · 静态分镜"
              : "滚动画面或用 ← → 切章"}
        </span>
        {error && !reduce && track.src && (
          <button type="button" onClick={() => setBroken("")}>
            重试
          </button>
        )}
      </div>
    </section>
  );
}

