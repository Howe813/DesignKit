import { useState } from "react";
import { Button } from "@howeg/designkit";
import { IdentityAvatar } from "@howeg/designkit/interactions/avatars";
import "@howeg/designkit/styles.css";
export default function Example() {
  const [name, set] = useState("Rain");
  return (
    <>
      <IdentityAvatar name={name} size={64} variant="beam" />
      <output>{name}</output>
      <Button onClick={() => set(name === "Rain" ? "Cloud" : "Rain")}>
        切换用户
      </Button>
    </>
  );
}
