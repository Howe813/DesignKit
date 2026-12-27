// npm install react@19 react-dom@19 ./howeg-designkit-1.4.0.tgz
import React from "react";

import { CommentThread } from "@howeg/designkit/visuals/comment-thread-clean";
const people = ["林青", "乔安", "陈辰"].map((name, i) => ({
  name,
  id: String(i),
  role: name,
  src:
    "data:image/svg+xml," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="' +
        ["#507fac", "#b66952", "#658275"][i] +
        '"/><text x="20" y="43" font-size="32" fill="white">' +
        name[0] +
        "</text></svg>",
    ),
}));
function Example() {
  const props = {
    messages: [
      {
        id: "a",
        author: people[0],
        createdAt: Date.now(),
        text: "请核对三月份的记录。",
      },
    ],
    currentUser: people[1],
  };
  return (
    <>
      <CommentThread {...props} />
    </>
  );
}

export default function Preview() {
  return (
    <>
      <style>{`@scope (.sample-stage) {
  :scope {
    margin: 0;
    color: var(--dk-text, inherit);
    font:
      16px "Segoe UI",
      system-ui,
      sans-serif;
  }
  :scope {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: safe center;
    position: relative;
    min-height: 320px;
    box-sizing: border-box;
    padding: 20px;
    gap: 12px;
  }
  :scope > * {
    max-width: 100%;
  }
  button {
    cursor: pointer;
  }
  * {
    box-sizing: border-box;
  }
}
`}</style>
      <div className="sample-stage">
        <Example />
      </div>
    </>
  );
}
