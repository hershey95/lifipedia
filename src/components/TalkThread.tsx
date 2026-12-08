'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useSession, signIn } from 'next-auth/react';
import { BoardVoteButtons } from '@/components/BoardVoteButtons';
import { BLINDED_PLACEHOLDER } from '@/lib/comments';

export type TalkComment = {
  id: string;
  parentId: string | null;
  body: string;
  createdAt: string;
  authorId: string | null;
  authorName: string;
  /** 서버에서 KST 로 만든 날짜 문구 */
  createdAtLabel: string;
  upCount: number;
  downCount: number;
  myVote: 'UP' | 'DOWN' | null;
  own: boolean;
  isConcept: boolean;
  isRemoved: boolean;
  /** 블라인드(판정 중). 볼 수 없는 사람에게는 body 가 빈 문자열로 온다 */
  blinded: boolean;
};

export function TalkThread({ itemId, comments }: { itemId: string; comments: TalkComment[] }) {
  const [replyTo, setReplyTo] = useState<string | null>(null);

  const byParent = new Map<string | null, TalkComment[]>();
  for (const comment of comments) {
    const list = byParent.get(comment.parentId) ?? [];
    list.push(comment);
    byParent.set(comment.parentId, list);
  }

  function renderLevel(parentId: string | null, depth: number): React.ReactNode {
    const list = byParent.get(parentId) ?? [];
    if (list.length === 0) return null;

    return (
      <ul className={depth === 0 ? 'flex flex-col gap-3' : 'mt-3 flex flex-col gap-3 border-l border-border pl-4'}>
        {list.map((comment) => (
          <li key={comment.id} id={`c-${comment.id}`} className={depth === 0 ? 'card' : ''}>
            <p className="text-xs text-fg-subtle">
              {comment.authorId ? (
                <Link href={`/u/${comment.authorId}`}>{comment.authorName}</Link>
              ) : (
                comment.authorName
              )}{' '}
              · <time dateTime={comment.createdAt}>{comment.createdAtLabel}</time>
              {comment.isConcept ? <span className="chip ml-2 bg-accent-soft text-accent-fg">개념글</span> : null}
            </p>
            {comment.blinded ? <p className="mt-1 text-xs text-fg-muted">{BLINDED_PLACEHOLDER}</p> : null}
            {comment.body ? <p className="mt-1 whitespace-pre-wrap text-sm leading-6">{comment.body}</p> : null}
            {comment.isRemoved || comment.blinded ? null : (
              <div className="mt-2">
                <BoardVoteButtons
                  endpoint={`/api/talk/${comment.id}/vote`}
                  initialUp={comment.upCount}
                  initialDown={comment.downCount}
                  initialMyVote={comment.myVote}
                  own={comment.own}
                />
              </div>
            )}

            {depth < 3 && !comment.blinded ? (
              <button
                type="button"
                className="mt-1 text-xs text-accent-fg"
                onClick={() => setReplyTo(replyTo === comment.id ? null : comment.id)}
              >
                {replyTo === comment.id ? '취소' : '답글'}
              </button>
            ) : null}

            {replyTo === comment.id ? (
              <div className="mt-2">
                <CommentForm itemId={itemId} parentId={comment.id} onDone={() => setReplyTo(null)} />
              </div>
            ) : null}

            {renderLevel(comment.id, depth + 1)}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <CommentForm itemId={itemId} parentId={null} />
      {comments.length === 0 ? (
        <p className="card text-sm text-fg-muted">아직 토론이 없습니다. 첫 의견을 남겨 주세요.</p>
      ) : (
        renderLevel(null, 0)
      )}
    </div>
  );
}

function CommentForm({ itemId, parentId, onDone }: { itemId: string; parentId: string | null; onDone?: () => void }) {
  const { status } = useSession();
  const router = useRouter();
  const [body, setBody] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  return (
    <form
      className="flex flex-col gap-2"
      onSubmit={async (event) => {
        event.preventDefault();
        if (status !== 'authenticated') {
          void signIn();
          return;
        }
        setBusy(true);
        setError(null);

        const response = await fetch(`/api/items/${itemId}/talk`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ bodyText: body, parentId: parentId ?? undefined }),
        });
        setBusy(false);

        if (!response.ok) {
          const data = await response.json();
          setError(data.block?.join(' ') ?? data.error ?? '등록에 실패했습니다.');
          return;
        }
        setBody('');
        onDone?.();
        router.refresh();
      }}
    >
      <textarea
        className="field min-h-20"
        value={body}
        onChange={(event) => setBody(event.target.value)}
        placeholder={parentId ? '답글을 입력하세요' : '의견을 남겨 주세요'}
        required
        maxLength={5000}
      />
      {error ? <p className="text-sm text-danger-fg">{error}</p> : null}
      <button type="submit" className="btn-primary self-start" disabled={busy}>
        {busy ? '등록 중…' : '등록'}
      </button>
    </form>
  );
}
