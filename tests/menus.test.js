import { describe, expect, it } from 'vitest';
import { Menus } from '../src/ui/menus.js';

// 커스텀 음악 화면 HTML에서 ÷2/×2 버튼만 뽑는다
const bpmButtons = (bpm) => {
  const analysis = { bpm, confidence: 0.9, offset: 0.1, duration: 120, tempoStable: true, unstableFrom: -1 };
  const html = Menus.prototype.render_custom.call({ app: {} }, { analysis, name: 'song.mp3', rooms: 5 });
  const tags = html.match(/<button data-act="bpm-mul"[^>]*>/g);
  const pick = (k) => tags.find((t) => t.includes(`data-k="${k}"`));
  return { half: pick(0.5), double: pick(2), html };
};

describe('커스텀 음악 BPM ÷2/×2 버튼', () => {
  it('결과가 범위 안이면 둘 다 켜져 있다', () => {
    const b = bpmButtons(120);
    expect(b.half).not.toContain('disabled');
    expect(b.double).not.toContain('disabled');
    expect(b.html).not.toContain('버튼은 꺼져 있습니다');
  });

  it('×2가 260 BPM을 넘으면 ×2만 꺼지고 이유를 알린다', () => {
    const b = bpmButtons(140);
    expect(b.half).not.toContain('disabled');
    expect(b.double).toContain('disabled');
    expect(b.html).toContain('50~260 사이에서만');
  });

  it('÷2가 50 BPM 아래면 ÷2만 꺼진다', () => {
    const b = bpmButtons(90);
    expect(b.half).toContain('disabled');
    expect(b.double).not.toContain('disabled');
  });
});
