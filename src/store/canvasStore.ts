// ===== Zustand Store (v4 - localStorage 持久化) =====

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { nanoid } from 'nanoid';
import type { CanvasState, AnyCanvasNode, NodeType, NodeDataMap, ArrowConnection } from '../types/canvas';

// ---------- 預設尺寸 (手機上自動縮小) ----------
const isMobile = () => typeof window !== 'undefined' && window.innerWidth < 768;

const DEFAULT_SIZES: Record<NodeType, { width: number; height: number }> = {
  text:     { width: 240, height: 140 },
  todo:     { width: 240, height: 200 },
  image:    { width: 240, height: 180 },
  link:     { width: 240, height: 100 },
  markdown: { width: 280, height: 200 },
  color:    { width: 100, height: 100 },
  divider:  { width: 300, height: 20 },
  board:    { width: 200, height: 120 },
};

const getMobileSize = (type: NodeType) => {
  const base = DEFAULT_SIZES[type];
  if (!isMobile()) return base;
  // 手機上卡片最大寬度不超過螢幕 80%
  const maxW = Math.floor(window.innerWidth * 0.8);
  return { width: Math.min(base.width, maxW), height: base.height };
};

const DEFAULT_COLORS: Record<NodeType, string> = {
  text: '#3b82f6', todo: '#10b981', image: '#f59e0b', link: '#6366f1',
  markdown: '#8b5cf6', color: '#ec4899', divider: '#9ca3af', board: '#0ea5e9',
};

const getDefaultData = (type: NodeType): NodeDataMap[NodeType] => {
  const map: { [K in NodeType]: () => NodeDataMap[K] } = {
    text:     () => ({ content: '' }),
    todo:     () => ({ title: '待辦清單', items: [{ id: nanoid(8), text: '第一個待辦', completed: false }] }),
    image:    () => ({ url: '', caption: '' }),
    link:     () => ({ url: '', title: '新連結', description: '' }),
    markdown: () => ({ content: '# 標題\n\n在這裡寫 **Markdown**...', isEditing: true }),
    color:    () => ({ hex: '#3b82f6', label: 'Blue' }),
    divider:  () => ({ style: 'solid' as const }),
    board:    () => ({ title: '新畫板', description: '', childCount: 0 }),
  };
  return map[type]();
};

interface CanvasActions {
  addNode: (type: NodeType, canvasWidth: number, canvasHeight: number) => void;
  updateNodePosition: (id: string, x: number, y: number) => void;
  updateNodeData: (id: string, dataUpdate: Partial<NodeDataMap[NodeType]>) => void;
  updateNodeColor: (id: string, color: string) => void;
  bringToFront: (id: string) => void;
  setSelectedNode: (id: string | null) => void;
  deleteNode: (id: string) => void;
  startConnecting: (fromId: string) => void;
  finishConnecting: (toId: string) => void;
  cancelConnecting: () => void;
  deleteArrow: (arrowId: string) => void;
}

export const useCanvasStore = create<CanvasState & CanvasActions>()(
  persist(
    (set, get) => ({
      nodes: {},
      arrows: [],
      selectedNodeId: null,
      connectingFromId: null,
      maxZIndex: 0,

      addNode: (type, canvasWidth, canvasHeight) => {
        const id = nanoid();
        const size = getMobileSize(type);
        const ox = Math.round((Math.random() - 0.5) * 60);
        const oy = Math.round((Math.random() - 0.5) * 60);
        const x = Math.max(10, (canvasWidth - size.width) / 2 + ox);
        const y = Math.max(10, (canvasHeight - size.height) / 2 + oy);

        set((s) => {
          const z = s.maxZIndex + 1;
          const node = { id, type, x, y, ...size, zIndex: z, color: DEFAULT_COLORS[type], data: getDefaultData(type) } as AnyCanvasNode;
          return { nodes: { ...s.nodes, [id]: node }, maxZIndex: z, selectedNodeId: id };
        });
      },

      updateNodePosition: (id, x, y) => set((s) => {
        const n = s.nodes[id]; if (!n) return s;
        return { nodes: { ...s.nodes, [id]: { ...n, x, y } } };
      }),

      updateNodeData: (id, d) => set((s) => {
        const n = s.nodes[id]; if (!n) return s;
        return { nodes: { ...s.nodes, [id]: { ...n, data: { ...n.data, ...d } } as AnyCanvasNode } };
      }),

      updateNodeColor: (id, color) => set((s) => {
        const n = s.nodes[id]; if (!n) return s;
        return { nodes: { ...s.nodes, [id]: { ...n, color } } };
      }),

      bringToFront: (id) => set((s) => {
        const n = s.nodes[id]; if (!n) return s;
        const z = s.maxZIndex + 1;
        return { nodes: { ...s.nodes, [id]: { ...n, zIndex: z } }, maxZIndex: z };
      }),

      setSelectedNode: (id) => set({ selectedNodeId: id }),

      deleteNode: (id) => set((s) => {
        const { [id]: _, ...rest } = s.nodes;
        return {
          nodes: rest,
          arrows: s.arrows.filter((a) => a.fromNodeId !== id && a.toNodeId !== id),
          selectedNodeId: s.selectedNodeId === id ? null : s.selectedNodeId,
        };
      }),

      startConnecting: (fromId) => set({ connectingFromId: fromId }),
      finishConnecting: (toId) => {
        const fromId = get().connectingFromId;
        if (!fromId || fromId === toId) { set({ connectingFromId: null }); return; }
        const exists = get().arrows.some((a) => a.fromNodeId === fromId && a.toNodeId === toId);
        if (exists) { set({ connectingFromId: null }); return; }
        const arrow: ArrowConnection = { id: nanoid(), fromNodeId: fromId, toNodeId: toId, color: '#6b7280' };
        set((s) => ({ arrows: [...s.arrows, arrow], connectingFromId: null }));
      },
      cancelConnecting: () => set({ connectingFromId: null }),
      deleteArrow: (arrowId) => set((s) => ({ arrows: s.arrows.filter((a) => a.id !== arrowId) })),
    }),
    {
      name: 'visualboard-canvas', // localStorage key
      // 不持久化瞬態 UI 狀態
      partialize: (state) => ({
        nodes: state.nodes,
        arrows: state.arrows,
        maxZIndex: state.maxZIndex,
      }),
    }
  )
);
