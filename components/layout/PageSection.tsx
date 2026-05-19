"use client";

import { useEffect, useRef } from "react";

interface Props {
  pageId: string;
  style: React.CSSProperties;
  onMount: (id: string, el: HTMLDivElement | null) => void;
  children: React.ReactNode;
}

export default function PageSection({
  pageId,
  style,
  onMount,
  children,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    onMount(pageId, ref.current);
    return () => onMount(pageId, null);
  }, [pageId, onMount]);

  return (
    <div ref={ref} style={style}>
      {children}
    </div>
  );
}
