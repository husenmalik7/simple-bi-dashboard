"use client";

import { DndContext, useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { useRef, useState } from "react";

// Utils
function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

// Draggable Widget
function DraggableWidget({
  id,
  x,
  y,
  children,
}: {
  id: string;
  x: number;
  y: number;
  children: React.ReactNode;
}) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({ id });

  return (
    <div
      ref={setNodeRef}
      id={`widget-${id}`}
      {...attributes}
      {...listeners}
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: CSS.Translate.toString(transform),
        cursor: isDragging ? "grabbing" : "grab",
        zIndex: isDragging ? 1000 : 1,
        userSelect: "none",
      }}
    >
      {children}
    </div>
  );
}

// Page
export default function Page() {
  const containerRef = useRef<HTMLDivElement>(null);

  const [widgets, setWidgets] = useState([
    { id: "bar", x: 40, y: 40 },
    { id: "line", x: 360, y: 40 },
  ]);

  return (
    <div className="w-5xl h-screen p-12">
      {/* PLAYGROUND */}
      <DndContext
        onDragEnd={({ active, delta }) => {
          setWidgets((prev) =>
            prev.map((item) => {
              if (item.id !== active.id) return item;

              const container = containerRef.current;
              const widget = document.getElementById(`widget-${item.id}`);

              if (!container || !widget) return item;

              const containerRect = container.getBoundingClientRect();
              const widgetRect = widget.getBoundingClientRect();

              const maxX = containerRect.width - widgetRect.width;
              const maxY = containerRect.height - widgetRect.height;

              return {
                ...item,
                x: clamp(item.x + delta.x, 0, maxX),
                y: clamp(item.y + delta.y, 0, maxY),
              };
            })
          );
        }}
      >
        <div
          ref={containerRef}
          className="
            relative
            w-full
            h-full
            border-2
            border-dashed
            border-gray-400
            rounded-xl
            bg-white
            overflow-hidden
          "
        >
          {widgets.map((w) => (
            <DraggableWidget key={w.id} {...w}>
              {w.id === "bar" && <BarChart />}
              {w.id === "line" && <LineChart />}
            </DraggableWidget>
          ))}
        </div>
      </DndContext>
    </div>
  );
}

// Dummy Charts
function BarChart() {
  return (
    <div className="w-72 h-40 bg-blue-400 rounded-xl shadow-md p-4 text-white font-semibold">
      Bar Chart
    </div>
  );
}

function LineChart() {
  return (
    <div className="w-72 h-40 bg-green-400 rounded-xl shadow-md p-4 text-white font-semibold">
      Line Chart
    </div>
  );
}
