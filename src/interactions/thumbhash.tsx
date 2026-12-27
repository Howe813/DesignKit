import {
  thumbHashToDataURL,
  thumbHashToApproximateAspectRatio,
  rgbaToThumbHash,
} from "thumbhash";
import { useMemo, useState, type ComponentProps } from "react";
export function encodePreview(
  width: number,
  height: number,
  rgba: Uint8Array | Uint8ClampedArray,
) {
  if (
    width < 1 ||
    height < 1 ||
    width > 100 ||
    height > 100 ||
    rgba.length !== 4 * width * height
  )
    throw new RangeError("需要 1–100 像素 RGBA 图像");
  return rgbaToThumbHash(width, height, rgba);
}
export function PreviewImage(
  props: ComponentProps<"img"> & {
    hash: Uint8Array;
    alt: string;
    src: string;
    placeholderOnly?: boolean;
  },
) {
  return <ImageState key={props.src} {...props} />;
}
function ImageState({
  placeholderOnly,
  hash,
  src,
  alt,
  style,
  onLoad,
  onError,
  ...props
}: ComponentProps<"img"> & {
  hash: Uint8Array;
  alt: string;
  src: string;
  placeholderOnly?: boolean;
}) {
  const preview = useMemo(() => thumbHashToDataURL(hash), [hash]),
    [loaded, set] = useState(""),
    [error, fail] = useState("");
  return (
    <span
      className="dk-preview"
      style={{
        aspectRatio:
          style?.aspectRatio ?? thumbHashToApproximateAspectRatio(hash),
        backgroundImage:
          !placeholderOnly && (loaded === src || error === src)
            ? undefined
            : "url(" + preview + ")",
      }}
    >
      {!placeholderOnly && (
        <img
          key={src}
          {...props}
          alt={alt}
          src={src}
          style={{ ...style, opacity: loaded === src || error === src ? 1 : 0 }}
          onLoad={(e) => {
            set(src);
            fail("");
            onLoad?.(e);
          }}
          onError={(e) => {
            fail(src);
            onError?.(e);
          }}
        />
      )}
    </span>
  );
}
