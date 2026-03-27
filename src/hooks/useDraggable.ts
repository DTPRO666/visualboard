// ===== 自定義拖曳 Hook (v4 - 觸控支援) =====
// 同時支援 mouse (Pointer Events) 和 touch 拖曳
// 使用 document-level 事件確保跨裝置穩定

import { useRef, useCallback, useEffect } from 'react';

interface UseDraggableOptions {
  onMove?: (x: number, y: number) => void;
  onEnd?: (x: number, y: number) => void;
  onStart?: () => void;
}

export function useDraggable(
  currentX: number,
  currentY: number,
  options: UseDraggableOptions = {}
) {
  const posRef = useRef({ x: currentX, y: currentY });
  const callbacksRef = useRef(options);
  const dragState = useRef({ isDragging: false, offsetX: 0, offsetY: 0 });

  posRef.current = { x: currentX, y: currentY };
  callbacksRef.current = options;

  useEffect(() => {
    // ★ 同時監聽 pointer 和 touch 事件 (覆蓋所有裝置)
    const onMove = (e: PointerEvent | TouchEvent) => {
      if (!dragState.current.isDragging) return;
      e.preventDefault();
      const pos = 'touches' in e ? e.touches[0] : e;
      const x = pos.clientX - dragState.current.offsetX;
      const y = pos.clientY - dragState.current.offsetY;
      callbacksRef.current.onMove?.(x, y);
    };

    const onUp = (e: PointerEvent | TouchEvent) => {
      if (!dragState.current.isDragging) return;
      dragState.current.isDragging = false;
      document.body.style.cursor = '';
      document.body.style.userSelect = '';

      const pos = 'changedTouches' in e ? e.changedTouches[0] : e;
      const x = pos.clientX - dragState.current.offsetX;
      const y = pos.clientY - dragState.current.offsetY;
      callbacksRef.current.onEnd?.(x, y);
    };

    document.addEventListener('pointermove', onMove, { passive: false });
    document.addEventListener('pointerup', onUp);
    document.addEventListener('touchmove', onMove, { passive: false });
    document.addEventListener('touchend', onUp);

    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerup', onUp);
      document.removeEventListener('touchmove', onMove);
      document.removeEventListener('touchend', onUp);
    };
  }, []);

  const startDrag = useCallback((clientX: number, clientY: number) => {
    const { x, y } = posRef.current;
    dragState.current = { isDragging: true, offsetX: clientX - x, offsetY: clientY - y };
    document.body.style.cursor = 'grabbing';
    document.body.style.userSelect = 'none';
    callbacksRef.current.onStart?.();
  }, []);

  const onPointerDown = useCallback((e: React.PointerEvent<HTMLElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    startDrag(e.clientX, e.clientY);
  }, [startDrag]);

  const onTouchStart = useCallback((e: React.TouchEvent<HTMLElement>) => {
    if (e.touches.length !== 1) return; // 只處理單指
    e.preventDefault();
    startDrag(e.touches[0].clientX, e.touches[0].clientY);
  }, [startDrag]);

  return { onPointerDown, onTouchStart };
}
