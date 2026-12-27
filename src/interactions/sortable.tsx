import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  closestCenter,
  useDroppable,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  arrayMove,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { ReactNode, CSSProperties } from "react";
import { Button } from "../index.js";
export type Lane<T> = { id: string; label: string; items: T[] };
function Card({
  id,
  name,
  children,
}: {
  id: string;
  name: string;
  children: ReactNode;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });
  return (
    <div
      ref={setNodeRef}
      className="dk-card"
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        position: "relative",
        zIndex: isDragging ? 1 : undefined,
      }}
    >
      <Button
        style={{ touchAction: "none", cursor: "grab" }}
        ref={setActivatorNodeRef}
        {...attributes}
        {...listeners}
        aria-label={"移动 " + name}
      >
        ⠿
      </Button>
      {children}
    </div>
  );
}
function LaneView({
  id,
  label,
  ids,
  children,
  style,
}: {
  id: string;
  label: string;
  ids: string[];
  children: ReactNode;
  style?: CSSProperties;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: "lane:" + id });
  return (
    <div ref={setNodeRef} className="dk-lane" data-active={isOver}>
      <strong>{label}</strong>
      <SortableContext items={ids} strategy={rectSortingStrategy}>
        <div className="dk-cards" style={style}>
          {children}
        </div>
      </SortableContext>
    </div>
  );
}
export function SortBoard<T>({
  lanes,
  itemKey,
  itemLabel,
  render,
  onChange,
  layout,
  onCancel,
}: {
  lanes: Lane<T>[];
  itemKey: (v: T) => string;
  itemLabel: (v: T) => string;
  render?: (v: T) => ReactNode;
  onChange: (next: Lane<T>[], item: T) => void;
  layout?: CSSProperties;
  onCancel?: () => void;
}) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );
  return (
    <div className="dk-x dk-board">
      <DndContext
        sensors={sensors}
        accessibility={{
          screenReaderInstructions: {
            draggable: "空格拿起，方向键移动，空格放下，Esc 取消。",
          },
          announcements: {
            onDragStart: ({ active }) => "已拿起 " + String(active.id).slice(5),
            onDragOver: ({ over }) =>
              over ? "移至 " + String(over.id).slice(5) : "移出范围",
            onDragEnd: ({ active, over }) => {
              const lane = lanes.find(
                (l) =>
                  "lane:" + l.id === over?.id ||
                  l.items.some((i) => "item:" + itemKey(i) === over?.id),
              );
              return lane
                ? String(active.id).slice(5) +
                    " 放入 " +
                    lane.label +
                    " 第 " +
                    Math.max(
                      1,
                      lane.items.findIndex(
                        (i) => "item:" + itemKey(i) === over?.id,
                      ) + 1,
                    ) +
                    " 位"
                : "已取消";
            },
            onDragCancel: () => "已取消",
          },
        }}
        collisionDetection={(args) => {
          const hits = closestCenter(args);
          const hit = hits[0];
          if (!hit || !String(hit.id).startsWith("lane:")) return hits;
          const lane = lanes.find((l) => "lane:" + l.id === hit.id);
          return lane?.items.length
            ? hits.filter((h) =>
                lane.items.some((i) => "item:" + itemKey(i) === h.id),
              )
            : hits;
        }}
        onDragCancel={onCancel}
        onDragEnd={({ active, over }) => {
          if (!over || active.id === over.id) return;
          const next = lanes.map((l) => ({ ...l, items: [...l.items] })),
            pos = (l: Lane<T>, id: unknown) =>
              l.items.findIndex((i) => "item:" + itemKey(i) === id);
          const a = next.find((l) => pos(l, active.id) >= 0),
            b = next.find(
              (l) => "lane:" + l.id === over.id || pos(l, over.id) >= 0,
            );
          if (!a || !b) return;
          const i = pos(a, active.id),
            j = pos(b, over.id),
            item = a.items[i];
          if (a === b) a.items = arrayMove(a.items, i, j);
          else {
            a.items.splice(i, 1);
            b.items.splice(j < 0 ? b.items.length : j, 0, item);
          }
          onChange(next, item);
        }}
      >
        {lanes.map((l) => (
          <LaneView
            key={l.id}
            id={l.id}
            label={l.label}
            ids={l.items.map((i) => "item:" + itemKey(i))}
            style={layout}
          >
            {l.items.map((i) => (
              <Card
                key={itemKey(i)}
                id={"item:" + itemKey(i)}
                name={itemLabel(i)}
              >
                {render ? render(i) : itemLabel(i)}
              </Card>
            ))}
          </LaneView>
        ))}
      </DndContext>
    </div>
  );
}
