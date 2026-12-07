'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function CaseResolveForm({ caseId, choices }: { caseId: string; choices: { value: string; label: string }[] }) {
  const router = useRouter();
  const [outcome, setOutcome] = useState('');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <form
      className="flex flex-col gap-2"
      onSubmit={async (event) => {
        event.preventDefault();
        setBusy(true);
        setError(null);
        const res = await fetch(`/api/admin/cases/${caseId}/resolve`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ outcome, note }),
        }).catch(() => null);
        setBusy(false);
        if (res?.ok) router.refresh();
        else setError((await res?.json().catch(() => null))?.error ?? '저장하지 못했습니다. 다시 시도해 주세요.');
      }}
    >
      <fieldset className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
        <legend className="sr-only">판정 결과</legend>
        {choices.map((c) => (
          <label key={c.value} className="flex items-center gap-1">
            <input type="radio" name={`outcome-${caseId}`} value={c.value} required checked={outcome === c.value} onChange={() => setOutcome(c.value)} />
            {c.label}
          </label>
        ))}
      </fieldset>
      <label className="flex flex-col gap-1 text-sm">
        사유 (공개 기록에 그대로 실립니다. 개인정보를 적지 마세요)
        <textarea className="field min-h-16" required maxLength={500} value={note} onChange={(e) => setNote(e.target.value)} />
      </label>
      {error ? <p role="alert" className="text-sm text-danger-fg">{error}</p> : null}
      <button type="submit" className="btn-primary self-start" disabled={busy}>판정하기</button>
    </form>
  );
}
