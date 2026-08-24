/**
 * 国画白描风镇纸图标（压纸用的文房器物）。
 * variant: 0 竹节镇纸 | 1 卧兽镇纸 | 2 云头镇纸
 */
const INK = "#2B2B33";
const WASH = "#F0E9D8";

function Bamboo() {
  return (
    <g stroke={INK} strokeWidth="2.6" strokeLinecap="round" fill="none">
      {/* 竹节长条 */}
      <path d="M14 30 Q60 22 106 30" />
      <path d="M14 30 Q60 38 106 30" />
      <path d="M38 27.5 L38 33" />
      <path d="M72 25.8 L72 34.2" />
      {/* 竹叶 */}
      <path d="M96 26 Q102 14 112 12 Q106 22 100 27" fill={WASH} />
      <path d="M100 28 Q110 22 118 24 Q110 30 102 30" fill={WASH} />
    </g>
  );
}

function Beast() {
  return (
    <g stroke={INK} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {/* 卧兽身 */}
      <path d="M18 32 Q20 18 40 15 Q64 11 84 16 Q102 20 104 30 Q104 34 98 34 L26 34 Q18 34 18 32 Z" fill={WASH} />
      {/* 头 */}
      <path d="M84 16 Q86 8 94 8 Q100 8 101 14" />
      <circle cx="95" cy="13" r="1" fill={INK} stroke="none" />
      {/* 卷尾 */}
      <path d="M18 30 Q8 28 10 20 Q12 14 18 16" />
      {/* 足 */}
      <path d="M34 34 L34 30 M58 34 L58 29 M88 34 L88 30" />
    </g>
  );
}

function Cloud() {
  return (
    <g stroke={INK} strokeWidth="2.6" strokeLinecap="round" fill="none">
      {/* 底座长条 */}
      <path d="M14 33 Q60 27 106 33" />
      <path d="M14 33 Q60 39 106 33" />
      {/* 如意云头 */}
      <path
        d="M60 26 Q44 24 46 15 Q48 7 58 10 Q60 3 70 5 Q79 7 76 15 Q84 17 80 24 Q74 30 60 26 Z"
        fill={WASH}
      />
      <path d="M58 18 Q62 13 68 16 Q72 19 68 23" />
    </g>
  );
}

const VARIANTS = [Bamboo, Beast, Cloud];

export default function PaperweightIcon({ variant = 0, className = "" }) {
  const Drawing = VARIANTS[Math.abs(variant) % VARIANTS.length];
  return (
    <svg
      viewBox="0 0 120 44"
      className={className}
      aria-hidden="true"
      style={{ filter: "drop-shadow(1px 2px 0 rgba(34,30,60,0.12))" }}
    >
      {/* 淡淡墨影 */}
      <ellipse cx="60" cy="37" rx="48" ry="3.5" fill={INK} opacity="0.08" />
      <Drawing />
    </svg>
  );
}
