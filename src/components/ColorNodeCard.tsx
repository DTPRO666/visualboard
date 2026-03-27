// ===== 顏色標籤 =====
import type { ColorCanvasNode } from '../types/canvas';
import { useCanvasStore } from '../store/canvasStore';

const PALETTE = ['#ef4444','#f97316','#f59e0b','#22c55e','#10b981','#3b82f6','#6366f1','#8b5cf6','#ec4899','#6b7280','#1e293b','#ffffff'];

export default function ColorNodeCard({ node }: { node: ColorCanvasNode }) {
  const updateNodeData = useCanvasStore((s) => s.updateNodeData);
  const updateNodeColor = useCanvasStore((s) => s.updateNodeColor);

  return (
    <div className="flex flex-col items-center gap-2 p-3">
      {/* 主色塊 */}
      <div
        className="w-full aspect-square rounded-md border border-gray-200"
        style={{ background: node.data.hex }}
      />
      {/* 色碼 */}
      <input
        className="text-[11px] text-center text-gray-500 bg-transparent border-none outline-none w-full
                   font-mono uppercase tracking-wider"
        value={node.data.hex}
        onChange={(e) => {
          updateNodeData(node.id, { hex: e.target.value });
          updateNodeColor(node.id, e.target.value);
        }}
      />
      {/* 快速選色 */}
      <div className="flex flex-wrap gap-1 justify-center">
        {PALETTE.map((c) => (
          <button
            key={c}
            className="w-4 h-4 rounded-full border border-gray-200 cursor-pointer
                       hover:scale-125 transition-transform"
            style={{ background: c }}
            onClick={() => {
              updateNodeData(node.id, { hex: c, label: c });
              updateNodeColor(node.id, c);
            }}
          />
        ))}
      </div>
    </div>
  );
}
