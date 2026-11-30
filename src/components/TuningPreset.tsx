import type { Note } from "../lib/notes.ts";
import { NoteName } from "./NoteName.tsx";

/** F-07 줄 선택 (E·A·D·G). 기본은 가까운 줄 자동, 누르면 그 줄로 고정, 다시 누르면 자동. */
export function TuningPreset({
  strings,
  current,
  locked,
  tuned,
  onToggle,
  flats = false,
}: {
  strings: Note[];
  /** 지금 목표 줄 (없으면 -1). */
  current: number;
  locked: number | null;
  tuned: ReadonlySet<number>;
  onToggle: (index: number) => void;
  /** 음 이름을 ♭로 적는다 (하프다운). */
  flats?: boolean;
}) {
  return (
    <fieldset class="strings">
      <legend class="sr-only">목표 줄</legend>
      {strings.map((s, i) => {
        const now = i === (locked ?? current);
        const done = tuned.has(i);
        return (
          <button
            type="button"
            key={`${s.name}${s.octave}`}
            class={`str${done && !now ? " done" : ""}`}
            aria-pressed={locked === i}
            data-now={now}
            onClick={() => onToggle(i)}
          >
            <b class="num">
              <NoteName note={s} flats={flats} />
              {s.octave}
            </b>
            <span class="num">{s.freq.toFixed(2)}</span>
            {/* 맞추기 전에도 자리는 잡아 둔다: 버튼 폭이 바뀌어 줄이 넘어가며 화면이 출렁이지 않게 */}
            <span class="ck" aria-hidden={!done} data-on={done}>
              ✓ 맞춤
            </span>
          </button>
        );
      })}
      {/* 두 문구를 겹쳐 두고 하나만 보인다: 긴 쪽 자리를 늘 잡아 둬서 높이가 그대로 */}
      <span class="auto">
        <span aria-hidden={locked !== null} data-on={locked === null}>
          자동으로 가까운 줄을 골라요 · 맞춘 줄은 초록
        </span>
        <span aria-hidden={locked === null} data-on={locked !== null}>
          이 줄만 봐요 · 한 번 더 누르면 자동
        </span>
      </span>
    </fieldset>
  );
}
