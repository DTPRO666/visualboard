// ===== 畫布 (v4 - 響應式提示文字) =====

import { useRef } from 'react';
import { useCanvasStore } from '../store/canvasStore';
import NodeRenderer from './NodeRenderer';
import ArrowLayer from './ArrowLayer';

export default function Canvas() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const nodes = useCanvasStore((s) => s.nodes);
  const setSelectedNode = useCanvasStore((s) => s.setSelectedNode);
  const connectingFromId = useCanvasStore((s) => s.connectingFromId);
  const cancelConnecting = useCanvasStore((s) => s.cancelConnecting);
  const nodeList = Object.values(nodes);

  return (
    <div
      ref={canvasRef}
      className={`w-full h-full relative overflow-auto ${connectingFromId ? 'cursor-crosshair' : ''}`}
      style={{
        backgroundColor: '#f5f5f0',
        backgroundImage: 'radial-gradient(circle, #d4d4cd 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
      onClick={(e) => {
        if (e.target === canvasRef.current) {
          setSelectedNode(null);
          if (connectingFromId) cancelConnecting();
        }
      }}
    >
      <ArrowLayer />
      {nodeList.map((node) => <NodeRenderer key={node.id} node={node} />)}

      {connectingFromId && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[100000]
                        px-4 py-2 rounded-full bg-indigo-500 text-white text-xs md:text-sm shadow-lg
                        flex items-center gap-2 pointer-events-none">
          <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
          點擊另一個節點完成連線
        </div>
      )}

      {nodeList.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none px-8">
          <div className="text-center">
            <p className="text-gray-400 text-sm md:text-base">
              <span className="hidden md:inline">從左側工具列新增卡片</span>
              <span className="md:hidden">點擊底部 + 按鈕新增卡片</span>
            </p>
            <p className="text-gray-300 text-xs md:text-sm mt-1.5">
              <span className="hidden md:inline">拖曳頂部把手移動 · 點擊內容直接編輯</span>
              <span className="md:hidden">長按頂部拖動卡片 · 點擊內容編輯</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
