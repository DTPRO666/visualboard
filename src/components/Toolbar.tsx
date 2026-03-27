// ===== 工具列 (v4 - 桌面左側 / 手機底部) =====

import { useState } from 'react';
import type { NodeType } from '../types/canvas';
import { useCanvasStore } from '../store/canvasStore';

interface ToolbarProps { onAddNode: (type: NodeType) => void; }

interface Tool { type: NodeType; label: string; color: string; iconColor: string; icon: string; }

const TOOLS: Tool[] = [
  { type: 'text',     label: '文字', color: 'blue',    iconColor: 'text-blue-500',    icon: 'M4 6h16M4 12h16M4 18h7' },
  { type: 'todo',     label: '待辦', color: 'emerald', iconColor: 'text-emerald-500',  icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
  { type: 'image',    label: '圖片', color: 'amber',   iconColor: 'text-amber-500',    icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z' },
  { type: 'link',     label: '連結', color: 'indigo',  iconColor: 'text-indigo-500',   icon: 'M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1' },
  { type: 'markdown', label: '筆記', color: 'purple',  iconColor: 'text-purple-500',   icon: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z' },
  { type: 'color',    label: '顏色', color: 'pink',    iconColor: 'text-pink-500',     icon: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01' },
  { type: 'divider',  label: '分隔', color: 'gray',    iconColor: 'text-gray-400',     icon: 'M4 12h16' },
  { type: 'board',    label: '畫板', color: 'sky',     iconColor: 'text-sky-500',      icon: 'M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z' },
];

const hoverBg: Record<string, string> = {
  blue: 'hover:bg-blue-50', emerald: 'hover:bg-emerald-50', amber: 'hover:bg-amber-50',
  indigo: 'hover:bg-indigo-50', purple: 'hover:bg-purple-50', pink: 'hover:bg-pink-50',
  gray: 'hover:bg-gray-100', sky: 'hover:bg-sky-50',
};
const iconBg: Record<string, string> = {
  blue: 'bg-blue-50', emerald: 'bg-emerald-50', amber: 'bg-amber-50',
  indigo: 'bg-indigo-50', purple: 'bg-purple-50', pink: 'bg-pink-50',
  gray: 'bg-gray-100', sky: 'bg-sky-50',
};

export default function Toolbar({ onAddNode }: ToolbarProps) {
  const connectingFromId = useCanvasStore((s) => s.connectingFromId);
  const cancelConnecting = useCanvasStore((s) => s.cancelConnecting);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleAdd = (type: NodeType) => {
    onAddNode(type);
    setMobileOpen(false); // 手機上新增後自動收合
  };

  return (
    <>
      {/* ===== 桌面版：左側面板 (md 以上顯示) ===== */}
      <div className="hidden md:flex fixed left-3 top-1/2 -translate-y-1/2 z-50
                      flex-col gap-0.5 p-1.5 rounded-xl
                      bg-white/95 backdrop-blur-sm shadow-[0_2px_20px_rgba(0,0,0,0.08)]
                      border border-gray-100">
        {TOOLS.map((tool, i) => (
          <div key={tool.type}>
            {i === 6 && <div className="h-px bg-gray-100 mx-1 my-0.5" />}
            <button
              onClick={() => handleAdd(tool.type)}
              className={`flex flex-col items-center gap-0.5 p-2 rounded-lg transition-colors cursor-pointer w-14 ${hoverBg[tool.color]}`}
              title={tool.label}
            >
              <div className={`w-7 h-7 rounded-md ${iconBg[tool.color]} flex items-center justify-center`}>
                <svg className={`w-3.5 h-3.5 ${tool.iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tool.icon} />
                </svg>
              </div>
              <span className="text-[9px] text-gray-500 font-medium leading-tight">{tool.label}</span>
            </button>
          </div>
        ))}
        {connectingFromId && (
          <div className="mt-1 pt-1 border-t border-gray-100">
            <button className="w-full text-[9px] text-red-400 hover:text-red-600 cursor-pointer py-1 rounded hover:bg-red-50 transition-colors"
              onClick={cancelConnecting}>取消連線</button>
          </div>
        )}
      </div>

      {/* ===== 手機版：底部浮動按鈕 + 展開面板 (md 以下顯示) ===== */}
      <div className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
        {/* 展開的工具面板 */}
        {mobileOpen && (
          <>
            {/* 背景遮罩 */}
            <div className="fixed inset-0 z-40" onClick={() => setMobileOpen(false)} />

            <div className="mobile-toolbar absolute bottom-14 left-1/2 -translate-x-1/2
                            grid grid-cols-4 gap-1 p-2 rounded-2xl
                            bg-white/95 backdrop-blur-sm shadow-[0_4px_24px_rgba(0,0,0,0.12)]
                            border border-gray-100 z-50 min-w-[240px]">
              {TOOLS.map((tool) => (
                <button
                  key={tool.type}
                  onClick={() => handleAdd(tool.type)}
                  className={`flex flex-col items-center gap-1 p-2.5 rounded-xl transition-colors cursor-pointer ${hoverBg[tool.color]} active:scale-95`}
                >
                  <div className={`w-9 h-9 rounded-lg ${iconBg[tool.color]} flex items-center justify-center`}>
                    <svg className={`w-4 h-4 ${tool.iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tool.icon} />
                    </svg>
                  </div>
                  <span className="text-[10px] text-gray-600 font-medium">{tool.label}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {/* 浮動觸發按鈕 */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`relative z-50 w-14 h-14 rounded-full shadow-lg flex items-center justify-center
                     transition-all duration-200 cursor-pointer active:scale-95
                     ${mobileOpen
                       ? 'bg-gray-800 rotate-45'
                       : 'bg-blue-500 hover:bg-blue-600'}`}
        >
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>

      {/* 手機上的連線取消按鈕 */}
      {connectingFromId && (
        <div className="md:hidden fixed top-4 right-4 z-50">
          <button className="px-3 py-1.5 rounded-full bg-red-500 text-white text-xs shadow-lg cursor-pointer active:scale-95"
            onClick={cancelConnecting}>取消連線</button>
        </div>
      )}
    </>
  );
}
