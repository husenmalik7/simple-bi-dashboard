"use client";

import { DndContext, useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { useState } from "react";

function Draggable({ id, x, y, children }: any) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id });

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: CSS.Translate.toString(transform),
        cursor: "grab",
      }}
    >
      {children}
    </div>
  );
}

export default function Page() {
  const [items, setItems] = useState([
    { id: "bar", x: 140, y: 40 },
    { id: "line", x: 360, y: 40 },
  ]);

  return (
    <DndContext
      onDragEnd={({ active, delta }) => {
        setItems((prev) =>
          prev.map((i) =>
            i.id === active.id
              ? { ...i, x: i.x + delta.x, y: i.y + delta.y }
              : i
          )
        );
      }}
    >
      <>
        {items.map((item) => (
          <Draggable key={item.id} {...item}>
            <div className="w-64 h-32 rounded bg-blue-400 flex items-center justify-center">
              {item.id}
            </div>
          </Draggable>
        ))}
      </>
    </DndContext>
  );
}
