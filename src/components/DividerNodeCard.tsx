// ===== 分隔線 =====
import type { DividerCanvasNode } from '../types/canvas';
import { useCanvasStore } from '../store/canvasStore';

const STYLES: Array<'solid' | 'dashed' | 'dotted'> = ['solid', 'dashed', 'dotted'];

export default function DividerNodeCard({ node }: { node: DividerCanvasNode }) {
  const updateNodeData = useCanvasStore((s) => s.updateNodeData);

  return (
    <div className="flex items-center gap-2 px-2 py-1 h-full">
      <hr
        className="flex-1 border-gray-300"
        style={{ borderStyle: node.data.style, borderWidth: '1px 0 0 0' }}
      />
      <button
        className="text-[9px] text-gray-400 hover:text-gray-600 cursor-pointer shrink-0
                   px-1 py-0.5 rounded hover:bg-gray-100 transition-colors"
        onClick={() => {
          const idx = STYLES.indexOf(node.data.style);
          updateNodeData(node.id, { style: STYLES[(idx + 1) % STYLES.length] });
        }}
      >
        {node.data.style}
      </button>
    </div>
  );
}
