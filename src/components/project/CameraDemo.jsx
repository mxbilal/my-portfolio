import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion } from "framer-motion";

// The same proportions as a video exported from the app.
const CIRCLE = 0.152;
const INSET = 0.014;
const CORNER_NAMES = {
  "top-left": "top left",
  "top-right": "top right",
  "bottom-left": "bottom left",
  "bottom-right": "bottom right",
};

const placeOf = (corner, { width, height }) => {
  const size = width * CIRCLE;
  const inset = width * INSET;
  return {
    x: corner.endsWith("left") ? inset : width - size - inset,
    y: corner.startsWith("top") ? inset : height - size - inset,
  };
};

/** Manzar's camera circle, live on the page: drag it, let go, and it settles in a corner. */
const CameraDemo = ({ image, alt }) => {
  const frame = useRef(null);
  const [box, setBox] = useState(null);
  const [corner, setCorner] = useState("bottom-right");
  const reducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const settle = (next, instant) => {
    if (!frame.current) return;
    const { width, height } = frame.current.getBoundingClientRect();
    const target = placeOf(next, { width, height });
    const transition = instant || reducedMotion ? { duration: 0 } : { duration: 0.25, ease: "easeOut" };
    animate(x, target.x, transition);
    animate(y, target.y, transition);
  };

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setBox({ width, height });
    });
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!box) return;
    const target = placeOf(corner, box);
    x.set(target.x);
    y.set(target.y);
    // Only a new size places it at once; a new corner is animated by `settle`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [box]);

  const choose = (next) => {
    setCorner(next);
    settle(next);
  };

  const onDragEnd = () => {
    const size = box.width * CIRCLE;
    const vertical = y.get() + size / 2 < box.height / 2 ? "top" : "bottom";
    const horizontal = x.get() + size / 2 < box.width / 2 ? "left" : "right";
    choose(`${vertical}-${horizontal}`);
  };

  const onKeyDown = (e) => {
    const [vertical, horizontal] = corner.split("-");
    const next = {
      ArrowUp: `top-${horizontal}`,
      ArrowDown: `bottom-${horizontal}`,
      ArrowLeft: `${vertical}-left`,
      ArrowRight: `${vertical}-right`,
    }[e.key];
    if (!next) return;
    e.preventDefault();
    choose(next);
  };

  return (
    <figure className="m-0">
      <div ref={frame} className="relative overflow-hidden rounded-lg aspect-[1598/1080] bg-[#141416]">
        <img src={image} alt={alt} className="absolute inset-0 w-full h-full object-cover" draggable="false" />
        <motion.button
          type="button"
          drag
          dragConstraints={frame}
          dragElastic={0}
          dragMomentum={false}
          onDragEnd={onDragEnd}
          onKeyDown={onKeyDown}
          style={{ x, y, width: `${CIRCLE * 100}%`, visibility: box ? "visible" : "hidden" }}
          className="absolute top-0 left-0 aspect-square rounded-full cursor-grab active:cursor-grabbing touch-none shadow-[0_8px_24px_rgba(0,0,0,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          aria-label={`Camera circle, ${CORNER_NAMES[corner]}. Drag it, or use the arrow keys.`}
        >
          <svg viewBox="0 0 64 64" className="block w-full h-full" aria-hidden="true">
            <circle cx="32" cy="32" r="32" fill="#fff6e5" />
            <clipPath id="camera-demo">
              <circle cx="32" cy="32" r="30" />
            </clipPath>
            <g clipPath="url(#camera-demo)">
              <rect width="64" height="64" fill="#f5a83b" />
              <circle cx="32" cy="26" r="10" fill="#1b1e25" />
              <path d="M12 64c0-14 9-22 20-22s20 8 20 22Z" fill="#1b1e25" />
            </g>
          </svg>
        </motion.button>
      </div>
      <figcaption className="mt-4 text-center text-secondaryText font-fontParagraph text-base">
        Try it: drag the circle to another corner
      </figcaption>
    </figure>
  );
};

export default CameraDemo;
