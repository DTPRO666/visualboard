// ===== 畫板卡片 =====
import type { BoardCanvasNode } from '../types/canvas';
import { useCanvasStore } from '../store/canvasStore';

export default function BoardNodeCard({ node }: { node: BoardCanvasNode }) {
  const updateNodeData = useCanvasStore((s) => s.updateNodeData);

  return (
    <div className="px-3 py-3 flex flex-col gap-2">
      {/* 圖示 + 標題 */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-md bg-sky-50 flex items-center justify-center shrink-0">
          <svg className="w-4 h-4 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
          </svg>
        </div>
        <input
          className="flex-1 text-[13px] font-semibold text-gray-800 bg-transparent
                     border-none outline-none placeholder:text-gray-300 min-w-0"
          value={node.data.title}
          placeholder="畫板名稱..."
          onChange={(e) => updateNodeData(node.id, { title: e.target.value })}
        />
      </div>
      {/* 說明 */}
      <input
        className="text-[12px] text-gray-400 bg-transparent border-none outline-none
                   placeholder:text-gray-300"
        value={node.data.description}
        placeholder="說明..."
        onChange={(e) => updateNodeData(node.id, { description: e.target.value })}
      />
      {/* 底部提示 */}
      <div className="flex items-center gap-1 text-[10px] text-gray-300 pt-1 border-t border-gray-50">
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        雙擊進入畫板
      </div>
    </div>
  );
}
