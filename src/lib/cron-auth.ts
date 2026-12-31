import { createHash, timingSafeEqual } from 'node:crypto';

// api.ts 는 클라이언트 컴포넌트(ItemForm → sources.ts)로도 번들되어 node:crypto 를 둘 수 없다. 서버 전용인 이 파일에 둔다.

/** 배치(cron) 엔드포인트 보호 */
export function authorizeCron(request: Request): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const header = request.headers.get('authorization');
  if (!header) return false;
  // SHA-256 으로 고정 길이로 만든 뒤 비교해 비밀의 길이도 타이밍으로 새지 않게 한다.
  const digest = (s: string) => createHash('sha256').update(s).digest();
  return timingSafeEqual(digest(header), digest(`Bearer ${secret}`));
}
