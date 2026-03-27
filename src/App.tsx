// ===== 應用根元件 (Milanote 風格) =====

import { useRef, useCallback } from 'react';
import Toolbar from './components/Toolbar';
import Canvas from './components/Canvas';
import { useCanvasStore } from './store/canvasStore';
import type { NodeType } from './types/canvas';

function App() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const addNode = useCanvasStore((s) => s.addNode);

  const handleAddNode = useCallback(
    (type: NodeType) => {
      const el = canvasRef.current;
      if (!el) return;
      const { width, height } = el.getBoundingClientRect();
      addNode(type, width, height);
    },
    [addNode]
  );

  return (
    <div className="w-screen h-screen bg-gray-100">
      {/* 左側工具列 */}
      <Toolbar onAddNode={handleAddNode} />

      {/* 全螢幕畫布 */}
      <div ref={canvasRef} className="w-full h-full">
        <Canvas />
      </div>
    </div>
  );
}

export default App;
