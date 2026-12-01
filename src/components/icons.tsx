// The small pictures used across the screens. They follow the lo-fi
// prototype (the trail of prints, the helper, the sticker, the grown-ups lock) and
// are drawn here so they take the app's colours.

import type { DrawingStage, Figure, Point } from "@/lib/types";

const INK = "#23304a";
const BRAND = "#5e51b8";

export interface IconProps {
  className?: string;
}

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export const LockIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...line}>
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);

export const BackIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...line}>
    <path d="M15 5l-7 7 7 7" />
  </svg>
);

export const PlayIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" fill="currentColor" />
  </svg>
);

/** History: a clock with an arrow running backwards. */
export const HistoryIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...line}>
    <path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1" />
    <path d="M3.5 4.5v4.6h4.6" />
    <path d="M12 7.5V12l3 2" />
  </svg>
);

export const DoorIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...line} strokeWidth={2.4}>
    <path d="M6 20V4h8v16" />
    <path d="M14 6l4 1.5v9L14 18" />
    <path d="M3 20h18" />
    <circle cx="11.2" cy="12" r="0.6" fill="currentColor" />
  </svg>
);

/** The helper who speaks to the child: a friendly round face with an antenna. */
export const Helper = ({ className }: IconProps) => (
  <svg viewBox="0 0 72 84" className={className} aria-hidden="true">
    <line x1="36" y1="6" x2="36" y2="18" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    <circle cx="36" cy="6" r="4" fill={BRAND} />
    <circle cx="36" cy="50" r="30" fill="#f2f0fc" stroke={INK} strokeWidth={3} />
    <circle cx="26" cy="45" r="3.5" fill={INK} />
    <circle cx="46" cy="45" r="3.5" fill={INK} />
    <path d="M24 58 Q36 69 48 58" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
  </svg>
);

// The prints on the progress trail. Each is drawn in a 20 x 26 box, toes at
// the top. Animals that leave the same kind of track share a print: all the
// cats leave the same paw, all the birds the same three toes. Sea animals,
// which leave no footprints, leave a trail of bubbles.

/** Dog family (fox, dog): a narrow paw with four toes and small claw marks. */
const DOG_PAW = (
  <>
    <path d="M10 13c3.4 0 6 2.6 6 5.6 0 2.6-2.4 4.4-6 4.4s-6-1.8-6-4.400c0-3 2.6-5.6 6-5.600z" />
    <ellipse cx="3.6" cy="11" rx="2" ry="2.8" transform="rotate(-18 3.6 11)" />
    <ellipse cx="7.6" cy="7.4" rx="2" ry="3" />
    <ellipse cx="12.4" cy="7.4" rx="2" ry="3" />
    <ellipse cx="16.4" cy="11" rx="2" ry="2.8" transform="rotate(18 16.4 11)" />
    <path d="M7.6 2.800v-2M12.4 2.800v-2M2.6 6.800l-.8-1.800M17.4 6.800l.8-1.8" fill="none" strokeLinecap="round" />
  </>
);

/** Cat family (lion, cat, tiger): a big round paw, four toes, no claws showing. */
const CAT_PAW = (
  <>
    <path d="M10 12.500c4 0 7.5 2.7 7.5 6.2 0 2.9-3 4.8-7.5 4.800s-7.5-1.9-7.5-4.800c0-3.5 3.5-6.2 7.5-6.200z" />
    <circle cx="3.2" cy="10" r="2.5" />
    <circle cx="7.6" cy="6" r="2.7" />
    <circle cx="12.4" cy="6" r="2.7" />
    <circle cx="16.8" cy="10" r="2.5" />
  </>
);

/** Bear family (panda, bear, koala): a wide paw with five round toes. */
const BEAR_PAW = (
  <>
    <ellipse cx="10" cy="17.5" rx="7.5" ry="6" />
    <circle cx="2.8" cy="10" r="2" />
    <circle cx="6.2" cy="6.6" r="2.2" />
    <circle cx="10" cy="5.4" r="2.3" />
    <circle cx="13.8" cy="6.6" r="2.2" />
    <circle cx="17.2" cy="10" r="2" />
  </>
);

/** Small animals (mouse, hamster, squirrel, hedgehog): a small pad with four thin spread toes. */
const SMALL_PAW = (
  <>
    <ellipse cx="10" cy="19" rx="3.6" ry="3.2" />
    <path d="M10 16L3.5 10M10 16L7.5 5.5M10 16l2.5-10.5M10 16l6.5-6" fill="none" strokeWidth={1.8} strokeLinecap="round" />
    <circle cx="3.5" cy="10" r="1.7" />
    <circle cx="7.5" cy="5.5" r="1.7" />
    <circle cx="12.5" cy="5.5" r="1.7" />
    <circle cx="16.5" cy="10" r="1.7" />
  </>
);

/** Rabbit: a long back foot with small toes at the front. */
const RABBIT_FOOT = (
  <>
    <ellipse cx="10" cy="16" rx="4.2" ry="8.5" />
    <circle cx="5.6" cy="5.2" r="1.8" />
    <circle cx="8.6" cy="3.2" r="1.8" />
    <circle cx="11.4" cy="3.2" r="1.8" />
    <circle cx="14.4" cy="5.2" r="1.8" />
  </>
);

/** Birds (chicken, bird, owl): three thin toes forward and one back. */
const BIRD_FOOT = (
  <>
    <path d="M10 17L3 5M10 17V2.500M10 17l7-12M10 17v7.5" fill="none" strokeWidth={2.4} strokeLinecap="round" />
    <circle cx="10" cy="17" r="2.4" />
  </>
);

/** Penguin: a webbed foot, wide at the front. */
const WEBBED_FOOT = (
  <path d="M10 24L2.5 8.500Q6.2 5.200 10 7.200Q13.8 5.200 17.5 8.500z" strokeLinejoin="round" />
);

/** Frog: a small heel with three long toes that end in round pads. */
const FROG_FOOT = (
  <>
    <path d="M10 23L3.5 8M10 23V5M10 23l6.5-15" fill="none" strokeWidth={2.6} strokeLinecap="round" />
    <circle cx="3.5" cy="7" r="2.6" />
    <circle cx="10" cy="4" r="2.6" />
    <circle cx="16.5" cy="7" r="2.6" />
    <circle cx="10" cy="22" r="3.2" />
  </>
);

/** Split hooves (cow, pig, giraffe): two halves side by side. */
const SPLIT_HOOF = (
  <>
    <path d="M8.500 24C4 24 2.500 17 3.800 11 4.800 6.500 7.300 3.500 8.500 4z" />
    <path d="M11.500 24c4.500 0 6-7 4.700-13C15.200 6.500 12.700 3.500 11.500 4z" />
  </>
);

/** Horses (unicorn, zebra): a hoof print, shaped like a horseshoe. */
const HORSE_HOOF = <path d="M3.5 23C1 16 3 4.5 10 4.500S19 16 16.5 23h-3.600c1.8-5.5 1-12.5-2.9-12.500S5.3 17.5 7.1 23z" />;

/** Monkey: a hand, with a palm, four long fingers and a thumb. */
const MONKEY_HAND = (
  <>
    <rect x="5" y="12" width="10.5" height="11.5" rx="4" />
    <path d="M6.500 12.500V4M9.300 12V2.500M12 12V2.500M14.500 12.500V4.500M5.500 17.500L1.500 12.5" fill="none" strokeWidth={2.4} strokeLinecap="round" />
  </>
);

/** Sloth: a round pad with three long curved claws. */
const SLOTH_FOOT = (
  <>
    <ellipse cx="10" cy="19" rx="5.5" ry="5" />
    <path d="M6 15Q3.500 9 5.500 2.500M10 14Q9.500 8 10.500 1.500M14 15q2.500-6 .5-12.5" fill="none" strokeWidth={2.2} strokeLinecap="round" />
  </>
);

/** Elephant: a big round pad with small toenails at the front. */
const ELEPHANT_FOOT = (
  <>
    <circle cx="10" cy="16" r="8" />
    <circle cx="4.200" cy="6.200" r="1.700" />
    <circle cx="8" cy="4.200" r="1.700" />
    <circle cx="12" cy="4.200" r="1.700" />
    <circle cx="15.800" cy="6.200" r="1.700" />
  </>
);

/** Turtle: a broad foot with short claws along the front. */
const TURTLE_FOOT = (
  <>
    <path d="M10 8.500c4.4 0 7.5 3.3 7.5 7.500s-3.1 7.5-7.5 7.5-7.5-3.3-7.5-7.5 3.1-7.5 7.5-7.500z" />
    <path
      d="M3.6 8.600L2.4 5.200M7.4 6.200L6.8 2.600M12.6 6.200l.6-3.600M16.4 8.600l1.2-3.4"
      fill="none"
      strokeWidth={2.2}
      strokeLinecap="round"
    />
  </>
);

/** Insects (bee, ladybird, butterfly): six tiny feet, three on each side. */
const INSECT_FEET = (
  <>
    <circle cx="5.5" cy="5" r="2.2" />
    <circle cx="14.5" cy="5" r="2.2" />
    <circle cx="4" cy="13" r="2.2" />
    <circle cx="16" cy="13" r="2.2" />
    <circle cx="5.5" cy="21" r="2.2" />
    <circle cx="14.5" cy="21" r="2.2" />
  </>
);

/** Snail: the wavy trail it leaves behind. */
const SNAIL_TRAIL = (
  <path d="M10 25C3.500 20.500 16.500 15 10 10.500 4.500 6.500 13 3 10 1" fill="none" strokeWidth={3.6} strokeLinecap="round" />
);

/** Crab: pointed leg marks on both sides, from walking sideways. */
const CRAB_TRACK = (
  <path
    d="M3 7l4-2M2.500 12.500l4.500-1.500M2.500 18l4.500-.5M3 23.500l4-1M17 7l-4-2M17.500 12.500l-4.500-1.500M17.500 18l-4.500-.5M17 23.500l-4-1"
    fill="none"
    strokeWidth={2.2}
    strokeLinecap="round"
  />
);

/** Octopus: the round marks of three suckers. */
const SUCKERS = (
  <>
    <circle cx="10" cy="6.5" r="4.5" />
    <circle cx="5" cy="17" r="4" />
    <circle cx="15" cy="18.5" r="3.4" />
  </>
);

/** Animals that swim and have no feet (dolphin, whale, shark): a trail of bubbles. */
const BUBBLES = (
  <>
    <circle cx="10" cy="19.500" r="4.500" fill="none" strokeWidth={2} />
    <circle cx="5.500" cy="9.500" r="3" fill="none" strokeWidth={2} />
    <circle cx="13" cy="4" r="2.200" fill="none" strokeWidth={2} />
  </>
);

/** The print for each picture a child can have (lib/profiles.ts, AVATARS). */
const PRINTS: Record<string, React.ReactNode> = {
  "🦊": DOG_PAW,
  "🐶": DOG_PAW,
  "🦁": CAT_PAW,
  "🐱": CAT_PAW,
  "🐯": CAT_PAW,
  "🐼": BEAR_PAW,
  "🐻": BEAR_PAW,
  "🐨": BEAR_PAW,
  "🐭": SMALL_PAW,
  "🐹": SMALL_PAW,
  "🐿️": SMALL_PAW,
  "🦔": SMALL_PAW,
  "🐰": RABBIT_FOOT,
  "🐔": BIRD_FOOT,
  "🐦": BIRD_FOOT,
  "🦉": BIRD_FOOT,
  "🐧": WEBBED_FOOT,
  "🐸": FROG_FOOT,
  "🐮": SPLIT_HOOF,
  "🐷": SPLIT_HOOF,
  "🦒": SPLIT_HOOF,
  "🦄": HORSE_HOOF,
  "🦓": HORSE_HOOF,
  "🐵": MONKEY_HAND,
  "🦥": SLOTH_FOOT,
  "🐘": ELEPHANT_FOOT,
  "🐢": TURTLE_FOOT,
  "🐝": INSECT_FEET,
  "🐞": INSECT_FEET,
  "🦋": INSECT_FEET,
  "🐌": SNAIL_TRAIL,
  "🦀": CRAB_TRACK,
  "🐙": SUCKERS,
  "🐬": BUBBLES,
  "🐳": BUBBLES,
  "🦈": BUBBLES,
};

/** The print for a picture that has none in PRINTS: a round pad and four toes. */
const PLAIN_PRINT = (
  <>
    <ellipse cx="10" cy="18" rx="6" ry="5.5" />
    <circle cx="3.6" cy="10.5" r="2.3" />
    <circle cx="7.8" cy="6.5" r="2.3" />
    <circle cx="12.2" cy="6.5" r="2.3" />
    <circle cx="16.4" cy="10.5" r="2.3" />
  </>
);

interface StepProps {
  /** The child's picture, which chooses the paw print. */
  avatar: string;
  /** Whether this step has been reached (coloured) or not yet (grey). */
  done: boolean;
}

/**
 * One step of the trail: a left and a right print, toes pointing the way the
 * trail goes, the second a pace ahead of the first.
 */
function Step(props: StepProps) {
  let print = PRINTS[props.avatar];
  if (print === undefined) {
    print = PLAIN_PRINT;
  }
  let colour = "#c9cddb"; // grey: not reached yet
  if (props.done) {
    colour = BRAND;
  }
  // A print is drawn toes-up in a 20 x 26 box. Turned a quarter turn, its toes point right.
  const walking = (x: number, y: number) => `translate(${x + 26} ${y}) rotate(90)`;
  return (
    <svg
      viewBox="0 0 56 44"
      className="h-14 w-[4.5rem]"
      aria-hidden="true"
      fill={colour}
      stroke={colour}
      strokeWidth={1.2}
    >
      <g transform={walking(0, 0)}>{print}</g>
      <g transform={walking(28, 22)}>{print}</g>
    </svg>
  );
}

/**
 * Progress through the lesson as a trail of prints walking across the
 * screen: one pair for each of the three drawing steps. The prints are those
 * of the animal in the child's picture. The step just reached grows for a
 * moment, so the child sees the trail move on.
 */
interface FootprintsProps {
  /** The index of the step the child has reached: -1 while watching, 0 outline, 1 dots, 2 on their own. */
  reached: number;
  labels: string[];
  avatar: string;
}

export function Footprints({ reached, labels, avatar }: FootprintsProps) {
  return (
    <ol className="flex" aria-label="Steps of the lesson">
      {labels.map((label, i) => (
        <li
          key={i === reached ? `${label}-now-${reached}` : label}
          aria-label={label}
          aria-current={i === reached ? "step" : undefined}
          className={i === reached ? "pop" : undefined}
        >
          <Step avatar={avatar} done={i <= reached} />
        </li>
      ))}
    </ol>
  );
}

/** The practice sticker: given at the end of a lesson for practising, whatever the result. */
export const Sticker = ({ className }: IconProps) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
    <circle cx="60" cy="60" r="55" fill="#fdf8e6" stroke={INK} strokeWidth={2.5} strokeDasharray="9 8" />
    <path
      d="M60 22l11.2 23.4 25.6 3.4-18.7 17.8 4.6 25.4L60 79.8 37.3 92l4.6-25.4-18.7-17.8 25.6-3.4z"
      fill="#fbf0c4"
      stroke={INK}
      strokeWidth={2.5}
      strokeLinejoin="round"
    />
    <circle cx="53" cy="56" r="2.6" fill={INK} />
    <circle cx="67" cy="56" r="2.6" fill={INK} />
    <path d="M52 65 Q60 72 68 65" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
  </svg>
);

/** Turns a list of points into SVG path text: "M x y" for the first point, then "L x y" for each next one. */
function d(points: Point[]): string {
  const parts = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
  return parts.join(" ");
}

/** What the child sees at a drawing stage, as a small picture: the dotted outline, the dots, or a blank page. */
interface StageGuideProps {
  figure: Figure;
  stage: DrawingStage;
  className?: string;
}

export function StageGuide({ figure, stage, className }: StageGuideProps) {
  return (
    <svg viewBox="0 0 1000 1000" className={className} aria-hidden="true">
      {stage === "I" && (
        <rect x="150" y="150" width="700" height="700" rx="90" fill="#ffffff" stroke="#e1e4ec" strokeWidth={28} />
      )}
      {stage === "T" &&
        figure.parts.map((part, i) => (
          <path
            key={i}
            d={d(part)}
            fill="none"
            stroke="#8e84d6"
            strokeWidth={36}
            strokeLinecap="round"
            strokeDasharray="4 78"
          />
        ))}
      {stage === "E" && figure.endpoints.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={56} fill="#8e84d6" />)}
    </svg>
  );
}
