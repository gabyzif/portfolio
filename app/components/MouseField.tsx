"use client";

import { useEffect } from "react";

export function MouseField() {
  useEffect(() => {
    const root = document.documentElement;

    function updateCursor(event: PointerEvent) {
      root.style.setProperty("--cursor-x", `${event.clientX}px`);
      root.style.setProperty("--cursor-y", `${event.clientY}px`);
      root.dataset.pointer = "active";
    }

    function clearCursor() {
      delete root.dataset.pointer;
    }

    window.addEventListener("pointermove", updateCursor);
    window.addEventListener("pointerleave", clearCursor);

    return () => {
      window.removeEventListener("pointermove", updateCursor);
      window.removeEventListener("pointerleave", clearCursor);
      clearCursor();
    };
  }, []);

  return <div className="mouse-field" aria-hidden="true" />;
}
