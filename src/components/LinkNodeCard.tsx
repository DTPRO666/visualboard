// ===== 連結卡片 =====
import type { LinkCanvasNode } from '../types/canvas';
import { useCanvasStore } from '../store/canvasStore';

export default function LinkNodeCard({ node }: { node: LinkCanvasNode }) {
  const updateNodeData = useCanvasStore((s) => s.updateNodeData);

  const getDomain = (url: string) => {
    try { return new URL(url).hostname.replace('www.', ''); } catch { return ''; }
  };

  return (
    <div className="px-3 py-2.5 flex flex-col gap-2">
      {/* URL 輸入 */}
      <input
        className="w-full text-[12px] text-gray-500 bg-gray-50 rounded px-2 py-1.5
                   border border-gray-100 outline-none placeholder:text-gray-300
                   focus:border-indigo-200 transition-colors"
        placeholder="貼上網址..."
        value={node.data.url}
        onChange={(e) => {
          const url = e.target.value;
          const domain = getDomain(url);
          updateNodeData(node.id, { url, title: domain || node.data.title });
        }}
      />

      {/* 預覽 */}
      {node.data.url && (
        <a
          href={node.data.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 p-2 rounded bg-gray-50 hover:bg-indigo-50
                     transition-colors no-underline group"
        >
          <div className="w-8 h-8 rounded bg-indigo-100 flex items-center justify-center shrink-0">
            <svg className="w-4 h-4 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[12px] font-medium text-gray-700 truncate group-hover:text-indigo-600">
              {node.data.title || '未知網站'}
            </p>
            <p className="text-[11px] text-gray-400 truncate">{getDomain(node.data.url)}</p>
          </div>
        </a>
      )}
    </div>
  );
}
