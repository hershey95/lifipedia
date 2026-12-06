'use client';

import { useState } from 'react';
import Link from 'next/link';
import { slugify } from '@/lib/slug';

type WikiLinkProps = {
  text: string;
};

type HoverState = {
  name: string;
  x: number;
  y: number;
} | null;

export function WikiTextRenderer({ text }: WikiLinkProps) {
  const [hoverState, setHoverState] = useState<HoverState>(null);

  // [[링크이름]] 패턴 정규식
  const parts = text.split(/(\[\[.*?\]\])/g);

  return (
    <span className="relative inline">
      {parts.map((part, i) => {
        if (part.startsWith('[[') && part.endsWith(']]')) {
          const targetName = part.slice(2, -2).trim();
          const targetSlug = slugify(targetName);

          return (
            <span
              key={i}
              className="relative inline"
              onMouseEnter={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setHoverState({
                  name: targetName,
                  x: rect.left,
                  y: rect.bottom + 8,
                });
              }}
              onMouseLeave={() => setHoverState(null)}
            >
              <Link href={`/theme/${targetSlug}`} className="underline underline-offset-4 decoration-1">
                {targetName}
              </Link>
            </span>
          );
        }
        return <span key={i}>{part}</span>;
      })}

      {/* 링크 미리보기 */}
      {hoverState && (
        <div
          style={{ left: hoverState.x, top: hoverState.y }}
          className="fixed z-50 w-64 rounded-lg border border-border bg-surface p-3 shadow-md text-fg text-xs space-y-1 pointer-events-none"
        >
          <p className="font-semibold text-sm text-fg">{hoverState.name}</p>
          <p className="text-fg-muted">누르면 이 갤러리로 이동합니다.</p>
        </div>
      )}
    </span>
  );
}
