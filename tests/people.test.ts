import { describe, expect, it } from 'vitest';
import { personLabel } from '@/lib/people';

describe('personLabel', () => {
  it('사용자가 있으면 이름, 이름이 비었으면 "이름 없음"', () => {
    expect(personLabel({ name: '민지' })).toEqual({ text: '민지' });
    expect(personLabel({ name: null }, 'case1')).toEqual({ text: '이름 없음' });
  });

  it('사용자 없이 사건 id 가 있으면 판정이고 공개 기록으로 잇는다', () => {
    expect(personLabel(null, 'case1')).toEqual({ text: '판정(공개 기록)', href: '/moderation-log' });
  });

  it('그 밖의 null 은 "기록 없음" (탈퇴로 단정하지 않는다)', () => {
    expect(personLabel(null)).toEqual({ text: '기록 없음' });
    expect(personLabel(null, null)).toEqual({ text: '기록 없음' });
  });
});
