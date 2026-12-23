import Image from "next/image";
import type { CSSProperties } from "react";

/*
 * The armor, one transparent layer per plate, back to front. All layers share
 * the portrait's 960×1280 canvas, so stacking them lines everything up.
 * `from` is where a plate flies in from, `at` is when it lands (ms).
 * Source drawing: design/armor.svg
 */
const PLATES = [
  { name: "fins", from: "translateY(-45%)", at: 760 },
  { name: "torso-left", from: "translateX(-60%)", at: 0 },
  { name: "torso-right", from: "translateX(60%)", at: 0 },
  { name: "shoulder-left", from: "translate(-55%, -12%) rotate(-14deg)", at: 180 },
  { name: "shoulder-right", from: "translate(55%, -12%) rotate(14deg)", at: 180 },
  { name: "collar", from: "translateY(35%)", at: 340 },
  { name: "helmet-left", from: "translateX(-50%)", at: 480 },
  { name: "helmet-right", from: "translateX(50%)", at: 480 },
  { name: "jaw", from: "translateY(8%)", at: 640 },
  { name: "visor", from: "translateY(-50%)", at: 860 },
];

export default function Armor({ assembling }: { assembling: boolean }) {
  return (
    <>
      {PLATES.map((p) => (
        <Layer
          key={p.name}
          name={p.name}
          className={assembling ? "armor-plate" : ""}
          style={{ "--from": p.from, animationDelay: `${p.at}ms` } as CSSProperties}
        />
      ))}
      <Layer name="glow" className={assembling ? "armor-ignite" : ""} />
    </>
  );
}

function Layer({
  name,
  className,
  style,
}: {
  name: string;
  className: string;
  style?: CSSProperties;
}) {
  return (
    <Image
      src={`/armor/${name}.webp`}
      alt=""
      fill
      loading="eager"
      sizes="(min-width: 1024px) 69vh, 45vh"
      className={className}
      style={style}
    />
  );
}
