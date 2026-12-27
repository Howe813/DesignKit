import Avatar from "boring-avatars";
import { useState, type ComponentProps } from "react";
export function IdentityAvatar({
  src,
  name,
  size = 44,
  label = name,
  ...props
}: ComponentProps<typeof Avatar> & {
  name: string;
  src?: string;
  label?: string;
}) {
  const [bad, set] = useState("");
  return (
    <span
      className="dk-avatar"
      style={{ width: size, height: size }}
      role="img"
      aria-label={label}
    >
      {src && src !== bad ? (
        <img
          alt=""
          src={src}
          onError={() => set(src)}
          style={{ borderRadius: props.square ? 0 : "50%" }}
        />
      ) : (
        <Avatar {...props} name={name} size={size} />
      )}
    </span>
  );
}
