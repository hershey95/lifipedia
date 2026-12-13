'use client';

import { useState, useRef } from 'react';
import { WikiMarkdown } from './WikiMarkdown'; // 저장 뒤 화면과 같은 마크다운 규칙. 미리보기는 resolve 없이 [[…]] 를 검색 링크로 그린다(빨간 링크 판정 없음)

type MarkdownEditorProps = {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  required?: boolean;
  rows?: number;
  maxLength?: number;
};

/** 구매 판단형 구조(CONTENT_RESEARCH_GUIDELINE §4, 2026-12-10). 한눈에 결론은 "추천 이유" 칸에 쓴다. */
const WIKI_TEMPLATE = `## 이 제품을 고르는 이유
- 같은 소분류에서 이 제품을 고를 이유를 씁니다. 사양 숫자에는 체감 의미를 붙입니다.

## 사기 전 꼭 걸리는 점
- 단점, 추가 비용, AS·해외구매

## 대안
- [[문서 이름]]: 무엇을 얻고 무엇을 잃는지

## 상세 사양
| 항목 | 값 | 출처 |
|---|---|---|
| 무게 |  |  |

## 출처
- 
`;

export function MarkdownEditor({
  label,
  value,
  onChange,
  placeholder = '마크다운 서식을 지원합니다. [[문서 이름]]을 써서 다른 문서로 연결해 보세요.',
  required = false,
  rows = 8,
  maxLength = 20000,
}: MarkdownEditorProps) {
  const [activeTab, setActiveTab] = useState<'WRITE' | 'PREVIEW'>('WRITE');
  const [showWikiModal, setShowWikiModal] = useState(false);
  const [wikiSearchInput, setWikiSearchInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // 커서 위치에 마크다운 텍스트 삽입
  const insertText = (before: string, after: string = '', defaultText: string = '') => {
    const textarea = textareaRef.current;
    if (!textarea) {
      onChange(value + before + defaultText + after);
      return;
    }

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selected = value.substring(start, end) || defaultText;
    const replacement = before + selected + after;

    const newValue = value.substring(0, start) + replacement + value.substring(end);
    onChange(newValue);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + before.length, start + before.length + selected.length);
    }, 10);
  };

  return (
    <div className="space-y-2 select-none">
      {/* 라벨 & 탭 스위처 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <label className="text-sm font-semibold text-fg flex items-center gap-1.5">
          <span>{label}</span>
          {required && <span className="text-danger-fg" aria-hidden>*</span>}
        </label>

        {/* 탭 토글 & 템플릿 버튼 */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onChange(value ? value + '\n\n' + WIKI_TEMPLATE : WIKI_TEMPLATE)}
            className="btn-ghost px-2.5 py-1 text-xs"
          >
            문서 틀 넣기
          </button>

          <div className="flex items-center gap-1 bg-bg-inset p-1 rounded-lg border border-border" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'WRITE'}
              onClick={() => setActiveTab('WRITE')}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                activeTab === 'WRITE' ? 'bg-surface text-fg' : 'text-fg-subtle hover:text-fg'
              }`}
            >
              작성
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'PREVIEW'}
              onClick={() => setActiveTab('PREVIEW')}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                activeTab === 'PREVIEW' ? 'bg-surface text-fg' : 'text-fg-subtle hover:text-fg'
              }`}
            >
              미리보기
            </button>
          </div>
        </div>
      </div>

      {/* 툴바 (작성 탭에서만) */}
      {activeTab === 'WRITE' && (
        <div className="flex flex-wrap items-center gap-1 p-2 rounded-lg bg-bg-subtle border border-border text-xs">
          <button
            type="button"
            title="굵게"
            onClick={() => insertText('**', '**', '굵은 텍스트')}
            className="px-2.5 py-1 rounded bg-bg-subtle hover:bg-surface-raised text-fg font-bold"
          >
            B
          </button>
          <button
            type="button"
            title="기울임"
            onClick={() => insertText('*', '*', '기울임 텍스트')}
            className="px-2.5 py-1 rounded bg-bg-subtle hover:bg-surface-raised text-fg italic font-serif"
          >
            I
          </button>
          <button
            type="button"
            title="제목"
            onClick={() => insertText('### ', '', '소제목')}
            className="px-2.5 py-1 rounded bg-bg-subtle hover:bg-surface-raised text-fg font-semibold"
          >
            H3
          </button>
          <span className="w-px h-4 bg-border mx-1" />

          <button
            type="button"
            title="다른 문서로 링크"
            onClick={() => setShowWikiModal(true)}
            className="px-2.5 py-1 rounded bg-bg-subtle hover:bg-surface-raised text-fg"
          >
            문서 링크
          </button>

          <button
            type="button"
            title="목록"
            onClick={() => insertText('- ', '', '목록 항목')}
            className="px-2.5 py-1 rounded bg-bg-subtle hover:bg-surface-raised text-fg"
          >
            목록
          </button>
          <button
            type="button"
            title="표(Table)"
            onClick={() => insertText('\n| 항목 | 스펙 |\n|---|---|\n| 사양 | ', ' |\n', '내용')}
            className="px-2.5 py-1 rounded bg-bg-subtle hover:bg-surface-raised text-fg"
          >
            표
          </button>
          <button
            type="button"
            title="인용구"
            onClick={() => insertText('> ', '', '인용 내용')}
            className="px-2.5 py-1 rounded bg-bg-subtle hover:bg-surface-raised text-fg"
          >
            인용
          </button>
        </div>
      )}

      {/* 작성 뷰 vs 실시간 미리보기 뷰 */}
      {activeTab === 'WRITE' ? (
        <div className="relative">
          <textarea
            ref={textareaRef}
            rows={rows}
            maxLength={maxLength}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="field min-h-48 font-mono text-sm leading-relaxed"
          />
          <div className="mt-1 flex justify-end text-[11px] text-fg-subtle">
            <span>{value.length.toLocaleString()} / {maxLength.toLocaleString()}자</span>
          </div>
        </div>
      ) : (
        <div className="card min-h-48 space-y-2 overflow-y-auto">
          <div className="prose-wiki">
            {value ? (
              <WikiMarkdown source={value} ids={false} />
            ) : (
              <p className="text-fg-subtle">작성한 내용이 여기에 보입니다.</p>
            )}
          </div>
        </div>
      )}

      {/* [[WikiLink]] 도우미 모달 */}
      {showWikiModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-fg/40 p-4">
          <div className="card w-full max-w-md p-6 space-y-4 shadow-lg" role="dialog" aria-modal="true">
            <h4 className="text-base font-semibold text-fg">문서 링크 넣기</h4>
            <p className="text-xs text-fg-muted">
              연결할 갤러리나 문서 이름을 입력하세요.
            </p>
            <input
              type="text"
              placeholder="예: 캠핑·차박 갤러리"
              value={wikiSearchInput}
              onChange={(e) => setWikiSearchInput(e.target.value)}
              className="field"
              autoFocus
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowWikiModal(false)}
                className="btn-ghost text-xs"
              >
                취소
              </button>
              <button
                type="button"
                onClick={() => {
                  if (wikiSearchInput.trim()) {
                    insertText(`[[${wikiSearchInput.trim()}]]`, '');
                  }
                  setWikiSearchInput('');
                  setShowWikiModal(false);
                }}
                className="btn-primary text-xs"
              >
                삽입하기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
