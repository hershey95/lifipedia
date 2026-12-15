import { describe, expect, it } from 'vitest';
import { applyFollow } from '@/lib/follow-state';

describe('applyFollow', () => {
  it('팔로우하면 수가 1 늘고 following 이 켜진다', () => {
    expect(applyFollow({ following: false, count: 4 })).toEqual({ following: true, count: 5 });
  });

  it('팔로우를 취소하면 수가 1 준다', () => {
    expect(applyFollow({ following: true, count: 5 })).toEqual({ following: false, count: 4 });
  });

  it('수는 0 아래로 내려가지 않는다', () => {
    expect(applyFollow({ following: true, count: 0 })).toEqual({ following: false, count: 0 });
  });
});
