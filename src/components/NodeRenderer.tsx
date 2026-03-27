// ===== 節點分發器 (v3 - 完整 8 種節點) =====

import type { AnyCanvasNode, TextCanvasNode, TodoCanvasNode, ImageCanvasNode,
  LinkCanvasNode, MarkdownCanvasNode, ColorCanvasNode, DividerCanvasNode, BoardCanvasNode
} from '../types/canvas';
import DraggableWrapper from './DraggableWrapper';
import TextNodeCard from './TextNodeCard';
import TodoNodeCard from './TodoNodeCard';
import ImageNodeCard from './ImageNodeCard';
import LinkNodeCard from './LinkNodeCard';
import MarkdownNodeCard from './MarkdownNodeCard';
import ColorNodeCard from './ColorNodeCard';
import DividerNodeCard from './DividerNodeCard';
import BoardNodeCard from './BoardNodeCard';

export default function NodeRenderer({ node }: { node: AnyCanvasNode }) {
  const renderContent = () => {
    switch (node.type) {
      case 'text':     return <TextNodeCard node={node as TextCanvasNode} />;
      case 'todo':     return <TodoNodeCard node={node as TodoCanvasNode} />;
      case 'image':    return <ImageNodeCard node={node as ImageCanvasNode} />;
      case 'link':     return <LinkNodeCard node={node as LinkCanvasNode} />;
      case 'markdown': return <MarkdownNodeCard node={node as MarkdownCanvasNode} />;
      case 'color':    return <ColorNodeCard node={node as ColorCanvasNode} />;
      case 'divider':  return <DividerNodeCard node={node as DividerCanvasNode} />;
      case 'board':    return <BoardNodeCard node={node as BoardCanvasNode} />;
      default:         return <div className="p-3 text-xs text-gray-400">未知</div>;
    }
  };

  return <DraggableWrapper node={node}>{renderContent()}</DraggableWrapper>;
}
