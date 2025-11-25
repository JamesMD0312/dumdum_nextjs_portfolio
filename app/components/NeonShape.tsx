interface NeonShapeProps {
  size?: number;       // width & height
  color?: string;      // neon color
  top?: string;        // CSS top
  left?: string;       // CSS left
  bottom?: string;     // CSS bottom
  right?: string;      // CSS right
  opacity?: number;    // 0-100%
  animation?: string;  // Tailwind animation class
}

export default function NeonShape({
  size = 72,
  color = "#bb00ff",
  top,
  left,
  bottom,
  right,
  opacity = 20,
  animation = "animate-pulse"
}: NeonShapeProps) {
  return (
    <div
      className={`absolute rounded-full blur-3xl ${animation}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        backgroundColor: color,
        opacity: opacity / 100,
        top,
        left,
        bottom,
        right,
      }}
    ></div>
  );
}
