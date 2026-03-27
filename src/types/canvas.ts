// ===== 核心型別定義 (v3 - 完整 8 種節點 + 箭頭連線) =====

export type NodeType = 'text' | 'todo' | 'image' | 'link' | 'markdown' | 'color' | 'divider' | 'board';

// ========== 各類型節點的 Data ==========

export interface TextNodeData {
  content: string;
}

export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface TodoNodeData {
  title: string;
  items: TodoItem[];
}

export interface ImageNodeData {
  url: string;
  caption: string;
}

export interface LinkNodeData {
  url: string;
  title: string;
  description: string;
}

export interface MarkdownNodeData {
  content: string;
  isEditing: boolean;
}

export interface ColorNodeData {
  hex: string;
  label: string;
}

export interface DividerNodeData {
  style: 'solid' | 'dashed' | 'dotted';
}

export interface BoardNodeData {
  title: string;
  description: string;
  childCount: number;
}

// ========== Data 型別映射 ==========

export interface NodeDataMap {
  text: TextNodeData;
  todo: TodoNodeData;
  image: ImageNodeData;
  link: LinkNodeData;
  markdown: MarkdownNodeData;
  color: ColorNodeData;
  divider: DividerNodeData;
  board: BoardNodeData;
}

// ========== 箭頭連線 ==========

export interface ArrowConnection {
  id: string;
  fromNodeId: string;
  toNodeId: string;
  color: string;
}

// ========== 通用節點介面 ==========

export interface CanvasNode<T extends NodeType = NodeType> {
  id: string;
  type: T;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  color: string;
  data: NodeDataMap[T];
}

export type TextCanvasNode = CanvasNode<'text'>;
export type TodoCanvasNode = CanvasNode<'todo'>;
export type ImageCanvasNode = CanvasNode<'image'>;
export type LinkCanvasNode = CanvasNode<'link'>;
export type MarkdownCanvasNode = CanvasNode<'markdown'>;
export type ColorCanvasNode = CanvasNode<'color'>;
export type DividerCanvasNode = CanvasNode<'divider'>;
export type BoardCanvasNode = CanvasNode<'board'>;

export type AnyCanvasNode =
  | CanvasNode<'text'> | CanvasNode<'todo'> | CanvasNode<'image'>
  | CanvasNode<'link'> | CanvasNode<'markdown'> | CanvasNode<'color'>
  | CanvasNode<'divider'> | CanvasNode<'board'>;

// ========== 畫布狀態 ==========

export interface CanvasState {
  nodes: Record<string, AnyCanvasNode>;
  arrows: ArrowConnection[];
  selectedNodeId: string | null;
  connectingFromId: string | null;
  maxZIndex: number;
}
