// ===== 待辦事項節點元件 (Milanote 風格) =====
// 簡潔的 task list，支援打勾、新增、編輯、刪除
// 所有互動元素 (input, checkbox, button) 可直接點擊，不受拖曳影響

import { useState, useRef, useCallback } from 'react';
import { nanoid } from 'nanoid';
import type { TodoCanvasNode, TodoItem } from '../types/canvas';
import { useCanvasStore } from '../store/canvasStore';

interface TodoNodeCardProps {
  node: TodoCanvasNode;
}

export default function TodoNodeCard({ node }: TodoNodeCardProps) {
  const updateNodeData = useCanvasStore((s) => s.updateNodeData);

  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [newItemText, setNewItemText] = useState('');
  const newItemRef = useRef<HTMLInputElement>(null);

  // ----- 操作 -----
  const toggleItem = useCallback((itemId: string) => {
    const items = node.data.items.map((i) =>
      i.id === itemId ? { ...i, completed: !i.completed } : i
    );
    updateNodeData(node.id, { items });
  }, [node.data.items, node.id, updateNodeData]);

  const addItem = useCallback(() => {
    const text = newItemText.trim();
    if (!text) return;
    const newItem: TodoItem = { id: nanoid(8), text, completed: false };
    updateNodeData(node.id, { items: [...node.data.items, newItem] });
    setNewItemText('');
    setTimeout(() => newItemRef.current?.focus(), 0);
  }, [newItemText, node.data.items, node.id, updateNodeData]);

  const updateItemText = useCallback((itemId: string, text: string) => {
    const items = node.data.items.map((i) =>
      i.id === itemId ? { ...i, text } : i
    );
    updateNodeData(node.id, { items });
  }, [node.data.items, node.id, updateNodeData]);

  const deleteItem = useCallback((itemId: string) => {
    const items = node.data.items.filter((i) => i.id !== itemId);
    updateNodeData(node.id, { items });
  }, [node.data.items, node.id, updateNodeData]);

  const done = node.data.items.filter((i) => i.completed).length;
  const total = node.data.items.length;

  return (
    <div className="flex flex-col">
      {/* ----- 標題 ----- */}
      <div className="px-3 pt-2.5 pb-1 flex items-center justify-between">
        <span className="text-[13px] font-semibold text-gray-800">
          {node.data.title}
        </span>
        {total > 0 && (
          <span className="text-[11px] text-gray-400 tabular-nums">
            {done}/{total}
          </span>
        )}
      </div>

      {/* ----- 項目列表 ----- */}
      <div className="px-1.5">
        {node.data.items.map((item) => (
          <div
            key={item.id}
            className="group flex items-center gap-2 px-1.5 py-[5px] rounded hover:bg-gray-50"
          >
            {/* Checkbox */}
            <button
              className="shrink-0 cursor-pointer"
              onClick={() => toggleItem(item.id)}
            >
              <div className={`w-[15px] h-[15px] rounded-[3px] border flex items-center justify-center transition-colors
                ${item.completed
                  ? 'bg-emerald-500 border-emerald-500'
                  : 'border-gray-300 hover:border-emerald-400'}`}
              >
                {item.completed && (
                  <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
            </button>

            {/* 文字 */}
            {editingItemId === item.id ? (
              <input
                autoFocus
                className="flex-1 text-[13px] bg-transparent border-none outline-none text-gray-700 min-w-0"
                value={item.text}
                onChange={(e) => updateItemText(item.id, e.target.value)}
                onBlur={() => setEditingItemId(null)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === 'Escape') setEditingItemId(null);
                }}
              />
            ) : (
              <span
                className={`flex-1 text-[13px] select-none break-words leading-snug cursor-text
                  ${item.completed ? 'text-gray-400 line-through' : 'text-gray-700'}`}
                onDoubleClick={() => setEditingItemId(item.id)}
              >
                {item.text}
              </span>
            )}

            {/* 刪除 */}
            <button
              className="shrink-0 opacity-0 group-hover:opacity-100
                         text-gray-300 hover:text-red-400 cursor-pointer"
              onClick={() => deleteItem(item.id)}
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        ))}
      </div>

      {/* ----- 新增項目 ----- */}
      <div className="px-3 py-2 border-t border-gray-100 mt-1">
        <div className="flex items-center gap-2">
          <svg className="w-3 h-3 text-gray-300 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          <input
            ref={newItemRef}
            className="flex-1 text-[13px] text-gray-500 bg-transparent border-none outline-none
                       placeholder:text-gray-300 min-w-0"
            placeholder="新增待辦..."
            value={newItemText}
            onChange={(e) => setNewItemText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') { e.preventDefault(); addItem(); }
            }}
          />
        </div>
      </div>
    </div>
  );
}
