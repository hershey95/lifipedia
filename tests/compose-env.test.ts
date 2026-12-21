import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

// src 가 읽는 런타임 환경변수가 docker-compose.yml 의 app.environment 에 모두 전달되는지 본다.
// 한계: `process.env['X']`·구조분해(`const { X } = process.env`)는 잡지 못한다. .env*.example 은 보지 않는다.
const root = join(__dirname, '..');

function srcFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    if (e.isDirectory()) return srcFiles(p);
    return /\.tsx?$/.test(e.name) ? [p] : [];
  });
}

function usedKeys(): string[] {
  const keys = new Set<string>();
  for (const f of srcFiles(join(root, 'src'))) {
    for (const m of readFileSync(f, 'utf8').matchAll(/process\.env\.([A-Z][A-Z0-9_]*)/g)) keys.add(m[1]);
  }
  // NODE_ENV 는 이미지가, NEXT_PUBLIC_* 는 빌드가 정한다.
  return [...keys].filter((k) => k !== 'NODE_ENV' && !k.startsWith('NEXT_PUBLIC_')).sort();
}

/** `  app:` 서비스의 `environment:` 블록 텍스트(다음 키가 나오면 끝). */
function appEnvironment(compose: string): string {
  const app = compose.split(/^ {2}app:\n/m)[1] ?? '';
  const block = app.split(/^ {4}environment:\n/m)[1] ?? '';
  return block.split(/^ {4}\S/m)[0];
}

describe('docker-compose app.environment', () => {
  it('src 의 process.env 키가 모두 app.environment 에 있다', () => {
    const env = appEnvironment(readFileSync(join(root, 'docker-compose.yml'), 'utf8'));
    const missing = usedKeys().filter((k) => !new RegExp(`^\\s+${k}:`, 'm').test(env));
    expect(missing).toEqual([]);
  });

  it('app.environment 구간을 실제로 찾는다(파서가 비어 통과하지 않는다)', () => {
    const env = appEnvironment(readFileSync(join(root, 'docker-compose.yml'), 'utf8'));
    expect(env).toContain('DATABASE_URL:');
    expect(env).not.toContain('volumes:');
  });
});
