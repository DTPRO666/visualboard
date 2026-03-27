// ===== 文字節點元件 (Milanote 風格) =====
// ★ 直接點擊即可輸入（不需要雙擊切換模式）
// 拖曳由外層 DraggableWrapper 的把手區域處理，這裡純粹是內容

import type { TextCanvasNode } from '../types/canvas';
import { useCanvasStore } from '../store/canvasStore';

interface TextNodeCardProps {
  node: TextCanvasNode;
}

export default function TextNodeCard({ node }: TextNodeCardProps) {
  const updateNodeData = useCanvasStore((s) => s.updateNodeData);

  return (
    <div className="px-3 py-2.5">
      <textarea
        className="w-full resize-none border-none outline-none bg-transparent
                   text-[13px] text-gray-800 leading-relaxed placeholder:text-gray-300
                   min-h-[80px]"
        value={node.data.content}
        placeholder="輸入文字..."
        onChange={(e) => updateNodeData(node.id, { content: e.target.value })}
        rows={4}
      />
    </div>
  );
}
