// ===== 圖片卡片 =====
import { useRef } from 'react';
import type { ImageCanvasNode } from '../types/canvas';
import { useCanvasStore } from '../store/canvasStore';

export default function ImageNodeCard({ node }: { node: ImageCanvasNode }) {
  const updateNodeData = useCanvasStore((s) => s.updateNodeData);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => updateNodeData(node.id, { url: ev.target?.result as string });
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex flex-col">
      {node.data.url ? (
        <img src={node.data.url} alt={node.data.caption} className="w-full object-cover max-h-[200px]" />
      ) : (
        <button
          className="flex flex-col items-center justify-center gap-2 py-8 text-gray-300
                     hover:text-gray-400 hover:bg-gray-50 transition-colors cursor-pointer"
          onClick={() => inputRef.current?.click()}
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="text-xs">點擊上傳圖片</span>
        </button>
      )}
      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
      <div className="px-3 py-2">
        <input
          className="w-full text-[12px] text-gray-500 bg-transparent border-none outline-none placeholder:text-gray-300"
          placeholder="圖片說明..."
          value={node.data.caption}
          onChange={(e) => updateNodeData(node.id, { caption: e.target.value })}
        />
      </div>
    </div>
  );
}
