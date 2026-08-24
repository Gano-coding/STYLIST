import { useReducedMotion } from "framer-motion";

/**
 * 嘟嘟落下动画：从上方弹落、回弹一次后定格在微倾角度。
 * 自动尊重 prefers-reduced-motion（降级为直接渲染）。
 *
 * 用法：
 *   const drop = usePandaDrop();
 *   <motion.img initial={drop.initial} animate={drop.animate} transition={drop.transition} />
 *
 * @param {object}  options
 * @param {number}  options.delay      落下前的等待秒数（配合字标入场）
 * @param {number}  options.offset     起始下落距离（px）
 * @param {number}  options.restRotate 定格时的倾斜角度
 */
export function usePandaDrop({ delay = 0.55, offset = 56, restRotate = -8 } = {}) {
  const reduceMotion = useReducedMotion();

  return {
    reduceMotion,
    initial: reduceMotion
      ? false
      : { y: -offset, opacity: 0, rotate: restRotate - 16 },
    animate: { y: 0, opacity: 1, rotate: restRotate },
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 14,
      delay: reduceMotion ? 0 : delay,
    },
  };
}

/**
 * 逐字母错峰入场（与落下动画搭配的字标动画，呼应 Riso 套版对齐）。
 *
 * 用法：
 *   const stagger = useLetterStagger();
 *   {"Stylist".split("").map((ch, i) => (
 *     <motion.span initial={stagger.getInitial(i)} animate={stagger.animate} transition={stagger.getTransition(i)}>{ch}</motion.span>
 *   ))}
 *
 * @param {object} options
 * @param {number} options.stagger 每个字母之间的延迟秒数
 */
export function useLetterStagger({ stagger = 0.08 } = {}) {
  const reduceMotion = useReducedMotion();

  return {
    reduceMotion,
    getInitial: (i) =>
      reduceMotion ? false : { y: 18, opacity: 0, rotate: i % 2 === 0 ? -3 : 3 },
    animate: { y: 0, opacity: 1, rotate: 0 },
    getTransition: (i) => ({
      type: "spring",
      stiffness: 320,
      damping: 22,
      delay: reduceMotion ? 0 : stagger * i,
    }),
  };
}
