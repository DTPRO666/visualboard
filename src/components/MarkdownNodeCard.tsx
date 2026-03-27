// ===== Markdown 筆記 =====
import Markdown from 'react-markdown';
import type { MarkdownCanvasNode } from '../types/canvas';
import { useCanvasStore } from '../store/canvasStore';

export default function MarkdownNodeCard({ node }: { node: MarkdownCanvasNode }) {
  const updateNodeData = useCanvasStore((s) => s.updateNodeData);
  const { isEditing, content } = node.data;

  return (
    <div className="flex flex-col h-full">
      {/* 切換按鈕 */}
      <div className="flex items-center justify-between px-3 pt-2 pb-1">
        <span className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">Markdown</span>
        <button
          className="text-[10px] px-2 py-0.5 rounded bg-gray-100 text-gray-500
                     hover:bg-purple-100 hover:text-purple-600 transition-colors cursor-pointer"
          onClick={() => updateNodeData(node.id, { isEditing: !isEditing })}
        >
          {isEditing ? '預覽' : '編輯'}
        </button>
      </div>

      {/* 內容 */}
      <div className="flex-1 px-3 pb-2.5 overflow-auto">
        {isEditing ? (
          <textarea
            className="w-full h-full min-h-[100px] resize-none border-none outline-none bg-transparent
                       text-[12px] text-gray-700 font-mono leading-relaxed placeholder:text-gray-300"
            value={content}
            placeholder="寫 Markdown..."
            onChange={(e) => updateNodeData(node.id, { content: e.target.value })}
          />
        ) : (
          <div className="prose prose-sm max-w-none text-[13px] leading-relaxed
                          [&_h1]:text-base [&_h1]:font-bold [&_h1]:mb-2
                          [&_h2]:text-sm [&_h2]:font-semibold [&_h2]:mb-1.5
                          [&_h3]:text-[13px] [&_h3]:font-semibold
                          [&_p]:mb-1.5 [&_p]:text-gray-700
                          [&_strong]:text-gray-800
                          [&_code]:text-[11px] [&_code]:bg-purple-50 [&_code]:px-1 [&_code]:rounded
                          [&_ul]:pl-4 [&_ul]:mb-1.5 [&_ol]:pl-4 [&_ol]:mb-1.5
                          [&_li]:text-gray-700 [&_li]:mb-0.5
                          [&_blockquote]:border-l-2 [&_blockquote]:border-purple-300 [&_blockquote]:pl-3 [&_blockquote]:text-gray-500">
            <Markdown>{content || '*空白筆記*'}</Markdown>
          </div>
        )}
      </div>
    </div>
  );
}
