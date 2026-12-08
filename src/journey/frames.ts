import { asset } from "../hooks";

export const FRAME_COUNT = 170;

export function pickSet(): "1920" | "1280" {
  return window.innerWidth > 1700 ? "1920" : "1280";
}

const url = (set: string, i: number) => asset(`media/film/${set}/f_${String(i).padStart(3, "0")}.webp`);

/** Canvas scrubber: frames load in a coarse-to-fine order, the nearest loaded frame is always drawn. */
export class FrameScrubber {
  private imgs: (HTMLImageElement | null)[] = new Array(FRAME_COUNT).fill(null);
  private ctx: CanvasRenderingContext2D | null;
  private want = 0;
  private shown = -1;
  private dead = false;

  constructor(private canvas: HTMLCanvasElement, private set = pickSet(), private onFirst?: () => void) {
    this.ctx = canvas.getContext("2d");
    const order: number[] = [0, FRAME_COUNT - 1];
    for (const step of [32, 16, 8, 4, 2, 1]) for (let i = 0; i < FRAME_COUNT; i += step) if (!order.includes(i)) order.push(i);
    let cursor = 0;
    const next = () => {
      if (this.dead || cursor >= order.length) return;
      const i = order[cursor++];
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        this.imgs[i] = img;
        if (this.canvas.width !== img.naturalWidth) {
          this.canvas.width = img.naturalWidth;
          this.canvas.height = img.naturalHeight;
          this.shown = -1;
        }
        if (cursor === 1) this.onFirst?.();
        this.draw();
        next();
      };
      img.onerror = () => next();
      img.src = url(this.set, i);
    };
    for (let k = 0; k < 4; k++) next();
  }

  setFrame(i: number) {
    this.want = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(i)));
    this.draw();
  }

  private nearest(): number {
    for (let d = 0; d < FRAME_COUNT; d++) {
      if (this.imgs[this.want - d]) return this.want - d;
      if (this.imgs[this.want + d]) return this.want + d;
    }
    return -1;
  }

  private draw() {
    const n = this.nearest();
    if (n < 0 || n === this.shown || !this.ctx) return;
    this.shown = n;
    this.ctx.drawImage(this.imgs[n]!, 0, 0, this.canvas.width, this.canvas.height);
    this.canvas.dataset.frame = String(n);
  }

  destroy() {
    this.dead = true;
  }
}
