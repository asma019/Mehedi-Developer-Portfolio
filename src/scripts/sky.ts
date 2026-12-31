// Starts the animated cloud sky on a <canvas data-sky>. The real renderer runs
// in a module worker on an OffscreenCanvas; when that is not available (or
// WebGL is missing) the static CSS gradient behind the canvas is the fallback.

function canOffscreen(canvas: HTMLCanvasElement): boolean {
  try {
    return (
      typeof OffscreenCanvas !== "undefined" &&
      typeof (canvas as HTMLCanvasElement & { transferControlToOffscreen?: unknown })
        .transferControlToOffscreen === "function" &&
      !!new OffscreenCanvas(1, 1).getContext("webgl")
    );
  } catch {
    return false;
  }
}

export function startSky(canvas: HTMLCanvasElement): void {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!canOffscreen(canvas)) return;

  const small = matchMedia("(max-width: 760px)").matches;
  const maxWidth = small ? 360 : 760;
  const fps = small ? 15 : 24;
  let worker: Worker;

  try {
    worker = new Worker(new URL("./sky.worker.ts", import.meta.url), { type: "module" });
  } catch {
    return;
  }

  let off: OffscreenCanvas;
  try {
    off = canvas.transferControlToOffscreen();
  } catch {
    return;
  }

  const post = (msg: unknown, transfer: Transferable[] = []) =>
    worker.postMessage(msg, transfer);

  post({ canvas: off, framesPerSecond: fps }, [off]);

  // Fade the canvas in once the worker has painted its first frame.
  worker.addEventListener("message", () => canvas.classList.add("on"), { once: true });

  const resize = () => {
    const scale = Math.min(1, maxWidth / Math.max(1, canvas.clientWidth));
    post({
      width: Math.max(2, Math.round(canvas.clientWidth * scale)),
      height: Math.max(2, Math.round(canvas.clientHeight * scale)),
    });
  };
  new ResizeObserver(resize).observe(canvas);
  resize();

  // Only animate while the hero is on screen.
  new IntersectionObserver(
    (entries) => post({ play: entries[entries.length - 1]!.isIntersecting }),
    { threshold: 0.01 },
  ).observe(canvas);
}
