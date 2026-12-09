import type { CSSProperties, ReactNode } from "react";

type MediaFrameProps = {
  ratio: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  label?: string;
  tone?: string;
};

/**
 * Production media shell: locks aspect-ratio so photos/video never distort layout.
 * Drop an <img> / <video> with object-cover as children when assets are ready.
 */
export function MediaFrame({
  ratio,
  className = "",
  style,
  children,
  label,
  tone,
}: MediaFrameProps) {
  return (
    <figure
      className={`media-fill relative m-0 w-full overflow-hidden ${className}`}
      style={{ aspectRatio: ratio, ...style }}
    >
      <div
        className="absolute inset-0"
        style={tone ? { background: tone } : undefined}
        aria-hidden={!children}
      >
        {children}
      </div>
      {label ? (
        <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-3 md:p-4">
          <span className="text-[0.65rem] uppercase tracking-[0.2em] text-white/45 md:text-[0.7rem]">
            {label}
          </span>
        </figcaption>
      ) : null}
    </figure>
  );
}
