import { ClickPoint } from "@/lib/research-data";

type HeatmapProps = {
  points: ClickPoint[];
};

function pointColor(intensity: number) {
  if (intensity > 0.82) {
    return "bg-coral";
  }

  if (intensity > 0.58) {
    return "bg-amber-400";
  }

  return "bg-accent";
}

export function Heatmap({ points }: HeatmapProps) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-line bg-white">
      <div className="absolute inset-0 bg-[linear-gradient(#eef2f7_1px,transparent_1px),linear-gradient(90deg,#eef2f7_1px,transparent_1px)] bg-[size:48px_48px]" />
      <div className="absolute left-[8%] top-[12%] h-[72%] w-[56%] rounded-md border border-line bg-canvas shadow-soft" />
      <div className="absolute right-[9%] top-[12%] h-[72%] w-[22%] rounded-md border border-line bg-white" />
      <div className="absolute left-[12%] top-[18%] h-3 w-36 rounded-full bg-slate-300" />
      <div className="absolute left-[12%] top-[26%] h-20 w-[46%] rounded-md bg-white" />
      <div className="absolute right-[12%] top-[20%] h-3 w-20 rounded-full bg-slate-300" />
      <div className="absolute right-[12%] top-[30%] h-28 w-[16%] rounded-md bg-canvas" />

      {points.map((point) => (
        <span
          aria-label={`Click density ${Math.round(point.intensity * 100)} percent`}
          className={`absolute h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full ${pointColor(
            point.intensity,
          )} opacity-70 blur-sm`}
          key={point.id}
          style={{
            left: `${point.x}%`,
            top: `${point.y}%`,
            transform: `translate(-50%, -50%) scale(${0.7 + point.intensity})`,
          }}
        />
      ))}
    </div>
  );
}

