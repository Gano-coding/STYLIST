/**
 * 中国传统纹样线描图标（十二章纹风格：星辰 / 山 / 火焰 / 回纹 / 粉米 / 缠枝）。
 * 用于黄历「宜穿色」——以颜色本身作描线色，白描于纸面。
 */

const baseProps = {
  fill: "none",
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

function Svg({ color, size, children, ...rest }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      {...baseProps}
      stroke={color}
      strokeWidth={2.2}
      {...rest}
    >
      {children}
    </svg>
  );
}

/** 星辰：三星连珠 */
function StarPattern({ color, size }) {
  return (
    <Svg color={color} size={size}>
      <path d="M24 14 L12 36 M24 14 L36 36" />
      <circle cx="24" cy="12" r="5" />
      <circle cx="12" cy="38" r="5" />
      <circle cx="36" cy="38" r="5" />
    </Svg>
  );
}

/** 山纹：群山起伏 */
function MountainPattern({ color, size }) {
  return (
    <Svg color={color} size={size}>
      <path d="M5 40 L15 18 L21 29 L29 10 L43 40 Z" />
      <path d="M29 10 L33 22 M15 18 L18 28" strokeWidth={1.6} />
      <path d="M21 29 L25 40" strokeWidth={1.6} />
    </Svg>
  );
}

/** 火焰纹 */
function FlamePattern({ color, size }) {
  return (
    <Svg color={color} size={size}>
      <path d="M24 6 C21 13 14 17 14 26 C14 34 19 40 24 40 C29 40 34 34 34 26 C34 20 30 16 29 11 C27 14 26 16 24 18 C25 13 25 9 24 6 Z" />
      <path d="M24 24 C22 27 20 29 20 32 C20 35 22 37 24 37 C26 37 28 35 28 32 C28 29 26 27 24 24 Z" strokeWidth={1.6} />
    </Svg>
  );
}

/** 回纹（雷纹）：方折回旋 */
function LeiwenPattern({ color, size }) {
  return (
    <Svg color={color} size={size}>
      <path d="M8 8 H40 V40 H16 V16 H32 V32 H22 V22 H28 V28 H25" />
    </Svg>
  );
}

/** 粉米纹：谷粒聚散 */
function GrainPattern({ color, size }) {
  return (
    <Svg color={color} size={size}>
      {[
        [24, 10, 0], [14, 17, -30], [34, 17, 30], [10, 27, -60], [38, 27, 60],
        [14, 37, -80], [34, 37, 80], [24, 22, 15], [18, 30, -15], [30, 30, 45], [24, 38, 0],
      ].map(([cx, cy, r], i) => (
        <ellipse key={i} cx={cx} cy={cy} rx="2.2" ry="3.4" transform={`rotate(${r} ${cx} ${cy})`} strokeWidth={1.6} />
      ))}
    </Svg>
  );
}

/** 缠枝纹：枝蔓卷叶 */
function VinePattern({ color, size }) {
  return (
    <Svg color={color} size={size}>
      <path d="M24 42 C12 36 10 24 18 16 C26 8 38 12 38 22 C38 29 32 32 27 29 C23 27 24 21 28 20" />
      <path d="M18 16 C14 12 10 12 7 14 M24 42 C28 40 34 41 37 44" strokeWidth={1.6} />
      <path d="M31 12 C34 9 39 9 41 11" strokeWidth={1.6} />
    </Svg>
  );
}

const PATTERNS = [StarPattern, MountainPattern, FlamePattern, LeiwenPattern, GrainPattern, VinePattern];

/**
 * @param {string} color 描线色（宜穿色的色值）
 * @param {number} index 纹样序号（建议传入 当日日数 + 颜色下标，逐日轮换）
 * @param {number} size  尺寸（px）
 */
export default function ColorPatternIcon({ color, index = 0, size = 40 }) {
  const Pattern = PATTERNS[((index % PATTERNS.length) + PATTERNS.length) % PATTERNS.length];
  return <Pattern color={color} size={size} />;
}
