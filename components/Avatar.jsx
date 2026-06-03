"use client";

// A self-contained, state-driven SVG character. No external assets.
// Props:
//   mood: "happy" | "neutral" | "thinking" | "surprised"
//   speaking: boolean  -> animates the mouth while a reply streams in
export default function Avatar({ mood = "neutral", speaking = false }) {
  // Eyebrow + mouth shapes per mood.
  const brow =
    mood === "surprised"
      ? { y: 150, h: 8 }
      : mood === "thinking"
      ? { y: 158, h: 6 }
      : { y: 156, h: 6 };

  const mouthByMood = {
    happy: "M 168 250 Q 200 285 232 250",
    neutral: "M 174 258 Q 200 270 226 258",
    thinking: "M 178 262 Q 200 258 222 262",
    surprised: "M 200 258 m -18 0 a 18 22 0 1 0 36 0 a 18 22 0 1 0 -36 0",
  };
  const mouth = mouthByMood[mood] || mouthByMood.neutral;

  return (
    <div className={`avatar avatar--${mood} ${speaking ? "is-speaking" : ""}`}>
      <svg viewBox="0 0 400 420" width="100%" height="100%" role="img"
           aria-label={`Alex looking ${mood}`}>
        {/* soft backdrop glow */}
        <circle cx="200" cy="210" r="170" className="glow" />

        {/* body / shoulders */}
        <path d="M70 420 Q70 320 200 320 Q330 320 330 420 Z" className="body" />

        {/* neck */}
        <rect x="178" y="270" width="44" height="60" rx="20" className="skin" />

        {/* head */}
        <ellipse cx="200" cy="190" rx="110" ry="120" className="skin head" />

        {/* hair */}
        <path d="M92 168 Q96 70 200 70 Q304 70 308 168 Q300 120 200 116 Q100 120 92 168 Z"
              className="hair" />

        {/* ears */}
        <circle cx="92" cy="200" r="18" className="skin" />
        <circle cx="308" cy="200" r="18" className="skin" />

        {/* eyebrows */}
        <rect x="132" y={brow.y} width="52" height={brow.h} rx="3" className="brow" />
        <rect x="216" y={brow.y} width="52" height={brow.h} rx="3" className="brow" />

        {/* eyes (blink via CSS scaleY) */}
        <g className="eyes">
          <ellipse cx="158" cy="188" rx="16" ry="20" className="eye-white" />
          <ellipse cx="242" cy="188" rx="16" ry="20" className="eye-white" />
          <circle className="pupil" cx="160" cy="190" r="8" />
          <circle className="pupil" cx="244" cy="190" r="8" />
        </g>

        {/* cheeks (show on happy) */}
        <circle cx="138" cy="232" r="16" className="cheek" />
        <circle cx="262" cy="232" r="16" className="cheek" />

        {/* mouth */}
        <path d={mouth} className="mouth" fill={mood === "surprised" ? "var(--mouth-fill)" : "none"} />
      </svg>
    </div>
  );
}
