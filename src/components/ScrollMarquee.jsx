/**
 * 无缝循环自动滚动播放条：将 items 渲染两遍首尾相接，
 * 用 CSS 动画平移 -50% 实现无缝循环；hover 时暂停，方便查看/点击。
 */
export default function ScrollMarquee({ items, renderItem, keyField = "id", speed = 30, className = "" }) {
  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <div className={`marquee-viewport ${className}`}>
      <div className="marquee-track" style={{ animationDuration: `${speed}s` }}>
        {items.map((item, i) => (
          <div className="flex-shrink-0" key={`a-${item[keyField] ?? i}`}>
            {renderItem(item)}
          </div>
        ))}
        {items.map((item, i) => (
          <div className="flex-shrink-0" aria-hidden="true" key={`b-${item[keyField] ?? i}`}>
            {renderItem(item)}
          </div>
        ))}
      </div>
    </div>
  );
}
