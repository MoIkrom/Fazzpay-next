import React, { useEffect, useRef, useState } from "react";
import Button from "../ui/Button";
import styles from "./PhotoEditor.module.css";

// Side of the saved square in pixels, the same as the backend stores
const SIZE = 512;
const ARROWS = { ArrowLeft: [-0.05, 0], ArrowRight: [0.05, 0], ArrowUp: [0, -0.05], ArrowDown: [0, 0.05] };

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const middle = (points) => points.reduce((sum, { x, y }) => ({ x: sum.x + x / points.length, y: sum.y + y / points.length }), { x: 0, y: 0 });
const spread = ([a, b]) => (b ? Math.hypot(a.x - b.x, a.y - b.y) || 1 : 1);

// Starts with the whole photo in the square. It can be zoomed and moved, and what you see is exactly what gets saved.
// `photo` comes from readPhoto().
function PhotoEditor({ photo, saving, onSave, onCancel }) {
  const { width, height } = photo;
  const longest = Math.max(width, height);
  const maxZoom = (3 * longest) / Math.min(width, height);

  const canvas = useRef(null);
  // Mouse button or fingers that are down on the photo
  const pointers = useRef(new Map());
  // x and y: which point of the photo is in the middle of the square, from 0 to 1
  const [view, setView] = useState({ zoom: 1, x: 0.5, y: 0.5 });

  // `right` and `down` are parts of the square: 1 moves the photo by the whole square
  const adjust = (zoomBy, right = 0, down = 0) =>
    setView((old) => {
      const zoom = clamp(old.zoom * zoomBy, 1, maxZoom);
      // Stops at the edges of the photo, and centers a side that is shorter than the square
      const place = (position, side, move) => {
        const length = (side / longest) * zoom;
        const edge = Math.min(0.5, 0.5 / length);
        return clamp(position - move / length, edge, 1 - edge);
      };
      return { zoom, x: place(old.x, width, right), y: place(old.y, height, down) };
    });

  useEffect(() => {
    const scale = (SIZE / longest) * view.zoom;
    const context = canvas.current.getContext("2d");
    context.clearRect(0, 0, SIZE, SIZE);
    context.imageSmoothingQuality = "high";
    context.drawImage(photo, SIZE / 2 - view.x * width * scale, SIZE / 2 - view.y * height * scale, width * scale, height * scale);
  }, [photo, width, height, longest, view]);

  const press = (event) => {
    // Not for the right mouse button, which opens a menu
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
  };

  // One finger moves the photo, two also zoom it
  const drag = (event) => {
    const down = pointers.current;
    if (!down.has(event.pointerId)) return;
    const before = [...down.values()];
    down.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const now = [...down.values()];
    const side = event.currentTarget.clientWidth;
    adjust(spread(now) / spread(before), (middle(now).x - middle(before).x) / side, (middle(now).y - middle(before).y) / side);
  };

  const release = (event) => pointers.current.delete(event.pointerId);

  const pressKey = (event) => {
    if (!ARROWS[event.key]) return;
    event.preventDefault();
    adjust(1, ...ARROWS[event.key]);
  };

  // Browsers that can't make a WebP make a PNG instead. The backend accepts both.
  const save = () => canvas.current.toBlob(onSave, "image/webp", 0.92);

  return (
    <div className={styles.editor}>
      <canvas
        ref={canvas}
        width={SIZE}
        height={SIZE}
        className={styles.square}
        role="img"
        aria-label="Your new photo. The arrow keys move it."
        tabIndex={0}
        onPointerDown={press}
        onPointerMove={drag}
        onPointerUp={release}
        onPointerCancel={release}
        onKeyDown={pressKey}
      />
      <p className={styles.hint}>Zoom in to fill the square, then drag the photo to move it.</p>
      <label className={styles.zoom}>
        Zoom
        <input type="range" min={1} max={maxZoom} step={0.05} value={view.zoom} onChange={(event) => adjust(event.target.value / view.zoom)} />
      </label>
      <div className={styles.actions}>
        <Button loading={saving} onClick={save}>
          Save Profile
        </Button>
        <Button variant="soft" disabled={saving} onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </div>
  );
}

export default PhotoEditor;
