type ReadFrame = () => (() => void) | undefined;

const effects = new Set<ReadFrame>();
let frame = 0;

function update() {
  frame = 0;
  // Finish measuring every section before changing styles in any section.
  const writes = Array.from(effects, (read) => read());
  writes.forEach((write) => write?.());
}

export function scheduleHomeScrollFrame() {
  if (!frame) frame = requestAnimationFrame(update);
}

export function subscribeHomeScrollFrame(read: ReadFrame) {
  if (effects.size === 0) {
    window.addEventListener("scroll", scheduleHomeScrollFrame, { passive: true });
    window.addEventListener("resize", scheduleHomeScrollFrame);
  }
  effects.add(read);
  scheduleHomeScrollFrame();

  return () => {
    effects.delete(read);
    if (effects.size) return;
    window.removeEventListener("scroll", scheduleHomeScrollFrame);
    window.removeEventListener("resize", scheduleHomeScrollFrame);
    cancelAnimationFrame(frame);
    frame = 0;
  };
}

export function setScrollProgress(element: HTMLElement, property: string, value: number, unit = "") {
  const next = `${value}${unit}`;
  if (element.style.getPropertyValue(property) !== next) {
    element.style.setProperty(property, next);
  }
}
