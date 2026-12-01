import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { ArrowLeftRight } from "lucide-react";

const size = 64;
const row = 32;
const channels = ["R", "G", "B"] as const;

export default function PixelLens() {
  const image = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [pixels, setPixels] = useState<Uint8ClampedArray | null>(null);
  const [unavailable, setUnavailable] = useState(false);
  const [split, setSplit] = useState(46);

  useEffect(() => {
    const photo = image.current;
    const surface = canvas.current;
    if (!photo || !surface) return;
    const fail = () => setUnavailable(true);
    const sample = () => {
      const context = surface.getContext("2d");
      if (!context || !photo.naturalWidth) { fail(); return; }
      try {
        context.drawImage(photo, 0, 0, size, size);
        setPixels(context.getImageData(0, 0, size, size).data);
      } catch {
        fail();
      }
    };
    if (photo.complete) sample();
    else {
      photo.addEventListener("load", sample);
      photo.addEventListener("error", fail);
    }
    return () => {
      photo.removeEventListener("load", sample);
      photo.removeEventListener("error", fail);
    };
  }, []);

  const column = Math.min(size - 1, Math.floor(split * size / 100));
  const offset = (row * size + column) * 4;
  const values = channels.map((_, index) => pixels ? (pixels[offset + index] / 255).toFixed(2) : "—");
  const description = "Column " + column + ", row " + row + ". Normalized red, green and blue: " + values.join(", ");
  return (
    <div className="pixel-lens">
      <div className="lens-stage" style={{ "--split": split + "%" } as CSSProperties}>
        <img ref={image} src="/chelsea.png" width="451" height="300" fetchPriority="high"
          alt="Close-up of a tabby cat used to demonstrate image preprocessing" />
        <canvas ref={canvas} width={size} height={size} aria-hidden="true" hidden={!pixels} />
        {pixels && <>
          <div className="lens-tags" aria-hidden="true">
            <span className={split < 28 ? "invisible" : undefined}>Photograph</span>
            <span className={split > 68 ? "invisible" : undefined}>64 × 64 input</span>
          </div>
          <div className="lens-divider" aria-hidden="true"><span><ArrowLeftRight size={19} /></span></div>
          <input className="lens-range" type="range" min="0" max="100" value={split}
            aria-label="Compare the photograph with the 64 by 64 input" aria-describedby="lens-help"
            aria-valuetext={split + "% photograph. " + description}
            onChange={(event) => setSplit(Number(event.target.value))} />
        </>}
      </div>
      <div className="lens-readout">
        <div><span className="readout-label">Normalized RGB</span><span className="pixel-coordinate">Pixel ({column}, {row})</span></div>
        <dl aria-label="Normalized pixel values">{channels.map((channel, index) =>
          <div key={channel}><dt>{channel}</dt><dd>{values[index]}</dd></div>)}</dl>
      </div>
      <p className="lens-help" id="lens-help">{unavailable
        ? "The interactive image is unavailable. Each 64 × 64 RGB image supplies 12,288 values."
        : "Drag the divider or use the arrow keys to sample a pixel. Each channel is scaled from 0 to 1."}</p>
    </div>
  );
}
