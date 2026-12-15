'use client';

import { useRouter } from 'next/navigation';
import { useOptimistic, useState, useTransition } from 'react';
import { useSession, signIn } from 'next-auth/react';
import { applyFollow, type FollowState } from '@/lib/follow-state';

type Props = {
  themeSlug: string;
  initialFollowing: boolean;
  initialCount: number;
  threshold: number;
  status: 'PROPOSED' | 'ACTIVE' | 'DORMANT';
};

export function FollowButton({ themeSlug, initialFollowing, initialCount, threshold, status }: Props) {
  const session = useSession();
  const router = useRouter();
  const [busy, startTransition] = useTransition();
  const [state, setState] = useState<FollowState>({ following: initialFollowing, count: initialCount });
  // 요청 중에만 낙관 값을 보여 주고, 실패하면 transition 이 끝나며 state 로 되돌아간다.
  const [shown, setShown] = useOptimistic(state);
  const [promoted, setPromoted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function toggle() {
    if (session.status !== 'authenticated') {
      void signIn();
      return;
    }
    if (busy) return;
    setError(null);
    startTransition(async () => {
      setShown(applyFollow(state));
      try {
        const response = await fetch(`/api/themes/${encodeURIComponent(themeSlug)}/follow`, { method: 'POST' });
        if (!response.ok) {
          setError('팔로우에 실패했습니다.');
          return;
        }
        const data = await response.json();
        // await 뒤의 갱신은 다시 transition 으로 감싸야 낙관 값과 함께 교체된다.
        startTransition(() => {
          setState({ following: data.following, count: data.theme.followerCount });
          if (data.justPromoted) setPromoted(true);
          router.refresh();
        });
      } catch {
        setError('네트워크 오류로 팔로우에 실패했습니다.');
      }
    });
  }

  const { following, count } = shown;
  const remaining = Math.max(0, threshold - count);

  return (
    <div className="flex flex-col gap-1">
      <button type="button" className={following ? 'btn-ghost' : 'btn-primary'} onClick={toggle} disabled={busy}>
        {following ? '팔로우 중' : '팔로우'} · {count.toLocaleString('ko-KR')}
      </button>
      {error ? <p role="alert" className="text-xs text-danger-fg">{error}</p> : null}
      {status === 'PROPOSED' ? (
        <p className="text-xs text-fg-muted">
          {promoted ? '정식으로 승격되었습니다!' : `정식 승격까지 ${remaining}명 남았습니다.`}
        </p>
      ) : null}
    </div>
  );
}
