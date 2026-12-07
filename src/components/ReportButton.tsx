'use client';

import { useState } from 'react';
import { useSession, signIn } from 'next-auth/react';

const REASONS = [
  { value: 'SPAM', label: '스팸' },
  { value: 'ADVERTISING', label: '광고/홍보' },
  { value: 'VOTE_MANIPULATION', label: '투표 조작 의심' },
  { value: 'ABUSIVE', label: '욕설/비방' },
  { value: 'COPYRIGHT', label: '저작권 침해' },
  { value: 'AI_GENERATED', label: 'AI 생성 의심' },
  { value: 'OTHER', label: '기타' },
] as const;

type Props = { targetType: 'ITEM' | 'COMMENT' | 'THEME' | 'POST' | 'POST_COMMENT'; targetId: string };

export function ReportButton({ targetType, targetId }: Props) {
  const { status } = useSession();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<string>(REASONS[0].value);
  const [detail, setDetail] = useState('');
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (done) return <span className="text-xs text-fg-subtle">신고 접수됨</span>;

  if (!open) {
    return (
      <button
        type="button"
        className="btn-ghost text-fg-subtle"
        onClick={() => (status === 'authenticated' ? setOpen(true) : void signIn())}
      >
        신고
      </button>
    );
  }

  return (
    <form
      className="card absolute z-20 mt-2 flex w-72 flex-col gap-2"
      onSubmit={async (event) => {
        event.preventDefault();
        setError(null);
        const res = await fetch('/api/reports', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ targetType, targetId, reason, detail: detail || undefined }),
        }).catch(() => null);
        // 신고 권한 정지(403)·한도(429)를 "접수됨"으로 보여 주지 않는다.
        if (!res?.ok) {
          setError((await res?.json().catch(() => null))?.error ?? '신고하지 못했습니다. 다시 시도해 주세요.');
          return;
        }
        setOpen(false);
        setDone(true);
      }}
    >
      <p className="text-sm font-semibold">신고 사유</p>
      <select className="field" value={reason} onChange={(event) => setReason(event.target.value)}>
        {REASONS.map((r) => (
          <option key={r.value} value={r.value}>{r.label}</option>
        ))}
      </select>
      <textarea
        className="field min-h-16"
        placeholder="자세한 내용 (선택)"
        value={detail}
        onChange={(event) => setDetail(event.target.value)}
        maxLength={2000}
      />
      {error ? <p role="alert" className="text-xs text-danger-fg">{error}</p> : null}
      <p className="text-xs text-fg-subtle">
        운영자는 규칙 위반 여부만 판단하며, 콘텐츠의 옳고 그름이나 순위에는 개입하지 않습니다.
      </p>
      <div className="flex gap-2">
        <button type="submit" className="btn-primary">신고</button>
        <button type="button" className="btn-ghost" onClick={() => setOpen(false)}>취소</button>
      </div>
    </form>
  );
}
