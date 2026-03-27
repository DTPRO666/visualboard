// ===== 箭頭連線 SVG 層 =====
// 在所有節點上方渲染一個全畫面 SVG，繪製箭頭連線

import { useCanvasStore } from '../store/canvasStore';

export default function ArrowLayer() {
  const nodes = useCanvasStore((s) => s.nodes);
  const arrows = useCanvasStore((s) => s.arrows);
  const deleteArrow = useCanvasStore((s) => s.deleteArrow);

  if (arrows.length === 0) return null;

  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 99999 }}>
      <defs>
        <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="#6b7280" />
        </marker>
      </defs>

      {arrows.map((arrow) => {
        const from = nodes[arrow.fromNodeId];
        const to = nodes[arrow.toNodeId];
        if (!from || !to) return null;

        // 計算節點中心點
        const x1 = from.x + from.width / 2;
        const y1 = from.y + (from.height ?? 60) / 2;
        const x2 = to.x + to.width / 2;
        const y2 = to.y + (to.height ?? 60) / 2;

        return (
          <g key={arrow.id}>
            {/* 可見的線 */}
            <line
              x1={x1} y1={y1} x2={x2} y2={y2}
              stroke={arrow.color}
              strokeWidth={1.5}
              markerEnd="url(#arrowhead)"
            />
            {/* 透明粗線用於點擊刪除 */}
            <line
              x1={x1} y1={y1} x2={x2} y2={y2}
              stroke="transparent"
              strokeWidth={12}
              className="pointer-events-auto cursor-pointer"
              onClick={() => deleteArrow(arrow.id)}
            >
              <title>點擊刪除連線</title>
            </line>
          </g>
        );
      })}
    </svg>
  );
}
