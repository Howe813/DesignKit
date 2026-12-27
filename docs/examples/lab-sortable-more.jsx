// npm install react@19 react-dom@19 @dnd-kit/core@6.3.1 @dnd-kit/sortable@10.0.0 @dnd-kit/utilities@3.2.2
import React, { useState } from "react";

import {
  DndContext,
  useDroppable,
  closestCenter,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
function Column({ id, items, Row }) {
  let { setNodeRef, isOver } = useDroppable({ id });
  return (
    <div
      ref={setNodeRef}
      style={{
        flex: 1,
        minHeight: 220,
        background: isOver ? "#d2dffb" : "#f1f4ff",
        padding: 8,
      }}
    >
      {id}
      <SortableContext items={items}>
        {items.map((i) => (
          <Row id={i} key={i} />
        ))}
      </SortableContext>
    </div>
  );
}
function Board({ Row }) {
  let [board, B] = useState({
    待核对: ["摘要", "附件"],
    已完成: ["月报"],
  });
  function drop({ active, over }) {
    if (!over) return;
    let from = Object.keys(board).find((k) =>
        board[k].includes(active.id),
      ),
      to = Object.keys(board).find(
        (k) => k === over.id || board[k].includes(over.id),
      );
    if (!from || !to) return;
    let i = board[to].indexOf(over.id);
    if (from === to)
      return B({
        ...board,
        [from]: arrayMove(
          board[from],
          board[from].indexOf(active.id),
          i < 0 ? board[from].length - 1 : i,
        ),
      });
    let next = [...board[to]];
    next.splice(i < 0 ? next.length : i, 0, active.id);
    B({
      ...board,
      [from]: board[from].filter((x) => x !== active.id),
      [to]: next,
    });
  }
  return (
    <section style={{ display: "flex", gap: 8 }}>
      <DndContext collisionDetection={closestCenter} onDragEnd={drop}>
        {Object.entries(board).map(([id, items]) => (
          <Column key={id} {...{ id, items, Row }} />
        ))}
      </DndContext>
    </section>
  );
}
function Row({ id }) {
  let { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id });
  return (
    <button
      {...attributes}
      {...listeners}
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        touchAction: "none",
        display: "block",
        width: "100%",
        marginBottom: 8,
        textAlign: "left",
      }}
    >
      ⠿　{id}
    </button>
  );
}

export default function Preview() {
  return (
    <>
      <style>{`@scope (.sample-stage) {
  :scope {
    margin: 0;
    color: #202435;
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
  button,
  input {
    font: inherit;
    min-height: 44px;
    padding: 8px 14px;
    background: white;
    color: #233376;
    border: 1px solid #929db7;
    border-radius: 8px;
  }
  button:hover {
    background: #eff3ff;
  }
  button:active {
    background: #d3dcfc;
  }
  section,
  table,
  [cmdk-root] {
    width: min(380px, 100%);
    border-collapse: collapse;
  }
  small {
    color: #58657d;
  }
  .active {
    outline: 2px solid blue;
  }
  .drop {
    cursor: pointer;
    text-align: center;
    border: 2px dashed #8496da;
    padding: 44px 0;
    background: #f6f8ff;
  }
}
`}</style>
      <div className="sample-stage">
        <Board Row={Row} />
      </div>
    </>
  );
}
