import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const walk = (d: string): string[] =>
  readdirSync(d).flatMap((f) => {
    const p = join(d, f);
    return statSync(p).isDirectory() ? walk(p) : /\.tsx?$/.test(p) ? [p] : [];
  });

describe('copy guard', () => {
  // GLOSSARY _Avoid_ 와 브랜드 금지어 중 오탐이 없는 것만. 정당한 인용이 필요해지면 단어를 빼지 말고 그 파일만 예외로 둔다.
  it('금지 문구가 src 에 없다 (주석 포함)', () => {
    const banned = /서브 갤러리|레딧|위키피디아|실시간 핫|운영자 추천/;
    const hits = walk('src').flatMap((f) =>
      readFileSync(f, 'utf8')
        .split('\n')
        .map((line, i) => (banned.test(line) ? `${f}:${i + 1}` : ''))
        .filter(Boolean),
    );
    expect(hits).toEqual([]);
  });
});
