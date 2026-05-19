"use client";

import { useState, useRef, useCallback, useEffect } from "react";

const THRESHOLD = 90;
const DAMPING = 0.35;
const DURATION = 550;
const SETTLE_MS = 160;
const SLIDE = 60;

interface AnimState {
  target: number;
  dir: 1 | -1;
  phase: "start" | "animate";
}

export function usePageFlip(pageIds: string[]) {
  const [current, setCurrent] = useState(0);
  const [anim, setAnim] = useState<AnimState | null>(null);
  const [overscroll, setOverscroll] = useState(0);
  const [totalProgress, setTotalProgress] = useState(0);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const scrollEls = useRef<Map<string, HTMLElement>>(new Map());
  const currentRef = useRef(0);
  const lockRef = useRef(false);
  const accumRef = useRef(0);
  const settleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchY = useRef(0);
  const touchOn = useRef(false);

  currentRef.current = current;

  const bindScrollEl = useCallback(
    (id: string, el: HTMLElement | null) => {
      if (el) scrollEls.current.set(id, el);
      else scrollEls.current.delete(id);
    },
    []
  );

  const goTo = useCallback(
    (index: number) => {
      if (lockRef.current) return;
      if (index < 0 || index >= pageIds.length || index === currentRef.current) return;

      const dir: 1 | -1 = index > currentRef.current ? 1 : -1;
      lockRef.current = true;
      accumRef.current = 0;
      setOverscroll(0);

      setAnim({ target: index, dir, phase: "start" });

      const id = pageIds[index];
      if (id) window.history.pushState(null, "", `#${id}`);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAnim({ target: index, dir, phase: "animate" });

          setTimeout(() => {
            setCurrent(index);
            setAnim(null);
            lockRef.current = false;
          }, DURATION);
        });
      });
    },
    [pageIds]
  );

  const settle = useCallback(() => {
    const a = accumRef.current;
    if (Math.abs(a) >= THRESHOLD) {
      if (a > 0 && currentRef.current < pageIds.length - 1) {
        goTo(currentRef.current + 1);
      } else if (a < 0 && currentRef.current > 0) {
        goTo(currentRef.current - 1);
      } else {
        accumRef.current = 0;
        setOverscroll(0);
      }
    } else {
      accumRef.current = 0;
      setOverscroll(0);
    }
  }, [goTo, pageIds]);

  const applyBanding = useCallback(
    (dy: number, visual: boolean) => {
      accumRef.current += dy;
      accumRef.current = Math.max(
        -THRESHOLD * 2.5,
        Math.min(THRESHOLD * 2.5, accumRef.current)
      );
      if (visual) setOverscroll(accumRef.current);

      if (settleTimer.current) clearTimeout(settleTimer.current);
      settleTimer.current = setTimeout(() => settle(), SETTLE_MS);
    },
    [settle]
  );

  const onWheel = useCallback(
    (e: WheelEvent) => {
      if (lockRef.current) {
        e.preventDefault();
        return;
      }

      const id = pageIds[currentRef.current];
      const el = scrollEls.current.get(id);
      if (!el) return;

      const { scrollTop, scrollHeight, clientHeight } = el;
      const atTop = scrollTop <= 1;
      const atBottom = scrollTop + clientHeight >= scrollHeight - 2;
      const up = e.deltaY < 0;
      const down = e.deltaY > 0;

      if ((atTop && up) || (atBottom && down)) {
        e.preventDefault();
        applyBanding(e.deltaY, false);
      } else if (accumRef.current !== 0) {
        accumRef.current = 0;
        setOverscroll(0);
      }
    },
    [pageIds, applyBanding]
  );

  const onTouchStart = useCallback((e: TouchEvent) => {
    if (lockRef.current) return;
    touchY.current = e.touches[0].clientY;
    touchOn.current = true;
  }, []);

  const onTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!touchOn.current || lockRef.current) return;

      const id = pageIds[currentRef.current];
      const el = scrollEls.current.get(id);
      if (!el) return;

      const dy = touchY.current - e.touches[0].clientY;
      touchY.current = e.touches[0].clientY;

      const { scrollTop, scrollHeight, clientHeight } = el;
      const atTop = scrollTop <= 1;
      const atBottom = scrollTop + clientHeight >= scrollHeight - 2;

      if ((atTop && dy < 0) || (atBottom && dy > 0)) {
        e.preventDefault();
        applyBanding(dy, true);
      }
    },
    [pageIds, applyBanding]
  );

  const onTouchEnd = useCallback(() => {
    touchOn.current = false;
    if (settleTimer.current) clearTimeout(settleTimer.current);
    settle();
  }, [settle]);

  useEffect(() => {
    const c = containerRef.current;
    if (!c) return;

    c.addEventListener("wheel", onWheel, { passive: false });
    c.addEventListener("touchstart", onTouchStart, { passive: true });
    c.addEventListener("touchmove", onTouchMove, { passive: false });
    c.addEventListener("touchend", onTouchEnd);

    const hash = window.location.hash.slice(1);
    const idx = pageIds.indexOf(hash);
    if (idx > 0 && idx < pageIds.length) setCurrent(idx);
    else if (!hash)
      window.history.replaceState(null, "", `#${pageIds[0] || ""}`);

    return () => {
      c.removeEventListener("wheel", onWheel);
      c.removeEventListener("touchstart", onTouchStart);
      c.removeEventListener("touchmove", onTouchMove);
      c.removeEventListener("touchend", onTouchEnd);
    };
  }, [onWheel, onTouchStart, onTouchMove, onTouchEnd, pageIds]);

  useEffect(() => {
    const onHash = () => {
      const hash = window.location.hash.slice(1);
      const idx = pageIds.indexOf(hash);
      if (idx >= 0 && idx !== currentRef.current) goTo(idx);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [goTo, pageIds]);

  // Track scroll within the active page → total progress across all pages
  useEffect(() => {
    const id = pageIds[current];
    const el = scrollEls.current.get(id);
    if (!el) {
      // Page not mounted yet — assume not scrolled
      setTotalProgress(current / Math.max(1, pageIds.length));
      return;
    }

    const onScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = el;
      const max = scrollHeight - clientHeight;
      const pageFraction = max > 0 ? Math.min(1, scrollTop / max) : 1;
      const total = (current + pageFraction) / pageIds.length;
      setTotalProgress(total);
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // initial

    return () => el.removeEventListener("scroll", onScroll);
  }, [current, pageIds]);

  const getPageStyle = useCallback(
    (index: number): React.CSSProperties => {
      const isCurrent = index === current;
      const flipping = anim !== null;
      const bandY = -overscroll * DAMPING;

      let translateY: number;
      let opacity: number;
      let transitionStr: string;

      if (!flipping) {
        if (isCurrent) {
          translateY = bandY;
          opacity = 1;
        } else {
          translateY = index < current ? -SLIDE : SLIDE;
          opacity = 0;
        }
        transitionStr = "none";
      } else if (anim.phase === "start") {
        if (index === current) {
          translateY = 0;
          opacity = 1;
        } else {
          translateY = anim.dir * SLIDE;
          opacity = 0;
        }
        transitionStr = "none";
      } else {
        if (index === current) {
          translateY = -anim.dir * SLIDE;
          opacity = 0;
        } else if (index === anim.target) {
          translateY = 0;
          opacity = 1;
        } else {
          translateY = anim.dir * SLIDE;
          opacity = 0;
        }
        transitionStr = `transform ${DURATION}ms ease-in-out, opacity ${DURATION}ms ease-in-out`;
      }

      const active =
        (!flipping && isCurrent) ||
        (flipping && (index === current || index === anim!.target));

      return {
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        transform: `translateY(${translateY}px)`,
        opacity,
        transition: transitionStr,
        overflowY: active ? "auto" : "hidden",
        pointerEvents: active ? "auto" : "none",
        willChange: flipping ? "transform, opacity" : "auto",
      } as React.CSSProperties;
    },
    [current, anim, overscroll]
  );

  return {
    containerRef,
    bindScrollEl,
    current,
    pageCount: pageIds.length,
    goTo,
    isFlipping: anim !== null,
    getPageStyle,
    pageIds,
    totalProgress,
  } as const;
}
