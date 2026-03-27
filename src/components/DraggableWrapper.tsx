// ===== 通用拖曳包裝 (v4 - 觸控友好 + 響應式) =====

import { useCallback, type ReactNode } from 'react';
import type { AnyCanvasNode } from '../types/canvas';
import { useCanvasStore } from '../store/canvasStore';
import { useDraggable } from '../hooks/useDraggable';

interface Props { node: AnyCanvasNode; children: ReactNode; }

export default function DraggableWrapper({ node, children }: Props) {
  const updateNodePosition = useCanvasStore((s) => s.updateNodePosition);
  const bringToFront = useCanvasStore((s) => s.bringToFront);
  const setSelectedNode = useCanvasStore((s) => s.setSelectedNode);
  const deleteNode = useCanvasStore((s) => s.deleteNode);
  const startConnecting = useCanvasStore((s) => s.startConnecting);
  const finishConnecting = useCanvasStore((s) => s.finishConnecting);
  const connectingFromId = useCanvasStore((s) => s.connectingFromId);
  const selectedNodeId = useCanvasStore((s) => s.selectedNodeId);
  const isSelected = selectedNodeId === node.id;
  const isConnecting = connectingFromId !== null;

  const onDragStart = useCallback(() => { bringToFront(node.id); setSelectedNode(node.id); }, [bringToFront, setSelectedNode, node.id]);
  const onDragMove = useCallback((x: number, y: number) => updateNodePosition(node.id, x, y), [updateNodePosition, node.id]);
  const onDragEnd = useCallback((x: number, y: number) => {
    updateNodePosition(node.id, x, y);
    console.log(`📌 [${node.type}] → X:${Math.round(x)}, Y:${Math.round(y)}`);
  }, [updateNodePosition, node.id, node.type]);

  const { onPointerDown, onTouchStart } = useDraggable(node.x, node.y, {
    onStart: onDragStart, onMove: onDragMove, onEnd: onDragEnd,
  });

  const isDivider = node.type === 'divider';

  return (
    <div className="absolute group" style={{ left: node.x, top: node.y, width: node.width, zIndex: node.zIndex }}>
      <div
        className={isDivider ? '' : `
          rounded-lg bg-white overflow-hidden transition-shadow duration-150
          ${isSelected ? 'shadow-[0_2px_12px_rgba(0,0,0,0.15)]' : 'shadow-[0_1px_4px_rgba(0,0,0,0.08)] hover:shadow-[0_2px_8px_rgba(0,0,0,0.12)]'}
        `}
        style={isDivider ? {} : {
          outline: isSelected ? `2px solid ${node.color}` : '1px solid #e8e8e8',
          outlineOffset: isSelected ? '-1px' : '0',
        }}
        onMouseDown={() => { if (isConnecting) { finishConnecting(node.id); return; } bringToFront(node.id); setSelectedNode(node.id); }}
      >
        {/* ===== 拖曳把手 (加大觸控目標到 36px) ===== */}
        {!isDivider && (
          <div
            className="h-9 md:h-6 flex items-center px-2.5 shrink-0 select-none touch-none"
            style={{ cursor: 'grab', borderBottom: '1px solid #f0f0f0' }}
            onPointerDown={onPointerDown}
            onTouchStart={onTouchStart}
          >
            <div className="flex gap-[3px] opacity-25">
              {[...Array(6)].map((_, i) => <div key={i} className="w-[3px] h-[3px] rounded-full bg-gray-500" />)}
            </div>
            <div className="w-[6px] h-[6px] rounded-full ml-auto" style={{ background: node.color }} />
          </div>
        )}

        {isDivider && (
          <div
            className="absolute -left-4 top-1/2 -translate-y-1/2 w-4 h-8 flex items-center justify-center
                       opacity-0 group-hover:opacity-40 md:group-hover:opacity-40 transition-opacity cursor-grab touch-none select-none"
            onPointerDown={onPointerDown}
            onTouchStart={onTouchStart}
          >
            <div className="flex flex-col gap-[2px]">
              {[...Array(3)].map((_, i) => <div key={i} className="w-[3px] h-[3px] rounded-full bg-gray-500" />)}
            </div>
          </div>
        )}

        {children}
      </div>

      {/* ===== 操作按鈕 (手機上常駐顯示 selected 的) ===== */}
      <div className={`absolute -top-2.5 -right-2.5 flex gap-1 transition-opacity
        ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}
      `} style={{ zIndex: 1 }}>
        {!isDivider && (
          <button className="w-6 h-6 md:w-5 md:h-5 rounded-full bg-white shadow-md border border-gray-200 flex items-center justify-center cursor-pointer hover:bg-indigo-50 transition-colors"
            title="連線" onClick={(e) => { e.stopPropagation(); startConnecting(node.id); }}>
            <svg className="w-3 h-3 md:w-2.5 md:h-2.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101" />
            </svg>
          </button>
        )}
        <button className="w-6 h-6 md:w-5 md:h-5 rounded-full bg-white shadow-md border border-gray-200 flex items-center justify-center cursor-pointer hover:bg-red-50 transition-colors"
          title="刪除" onClick={(e) => { e.stopPropagation(); deleteNode(node.id); }}>
          <svg className="w-3 h-3 md:w-2.5 md:h-2.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}
