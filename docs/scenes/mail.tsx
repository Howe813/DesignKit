import React, { useState, useEffect } from "react";

import { Button, Field, Toast, Tooltip } from "@howeg/designkit";
import "@howeg/designkit/styles.css";
type Note = { text: string; undo?: () => void };
const Context = React.createContext((note: Note) => {});
function View() {
  const [email, input] = useState(""),
    [blur, touch] = useState(false);
  const notify = React.useContext(Context);
  return (
    <section>
      <h2>邮件订阅</h2>
      <Field
        type="email"
        label="接收地址"
        value={email}
        onBlur={() => touch(true)}
        onChange={(e) => input(e.target.value)}
        error={
          blur && !/^\S+@\S+\.\S+$/.test(email) ? "请填写完整邮箱地址" : ""
        }
      />
      <Button
        variant="primary"
        disabled={!/^\S+@\S+\.\S+$/.test(email)}
        onClick={() => {
          input("");
          touch(false);
          notify({
            text: "示例已完成，不会发信",
            undo: () => input(email),
          });
        }}
      >
        保存
      </Button>
      <Tooltip label="此示例不会发送邮件。">隐私说明</Tooltip>
    </section>
  );
}
export default function Example() {
  const [note, set] = useState<Note>();
  return (
    <Context.Provider value={set}>
      <View />
      {note && (
        <Toast key={note.text} undo={note.undo} dismiss={() => set(undefined)}>
          {note.text}
        </Toast>
      )}
    </Context.Provider>
  );
}
